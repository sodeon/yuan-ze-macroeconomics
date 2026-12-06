import gsap from 'gsap';
import {
  THEME,
  createBrandDots,
  createStageSvg,
  prepareDrawPath,
} from './components.js';

export const IMG_BASE = './images';
export const VIDEO_BASE = './videos';

/**
 * Reusable click-to-play Cinema Video Modal helper.
 * Opens a clean 16:9 theater overlay on click, plays immediately, and pauses/closes on Esc, backdrop click, or slide leave.
 */
export function bindClickVideoModal(board, { triggerSelector, src, poster = '', title = '' } = {}) {
  const trigger = board.querySelector(triggerSelector);
  if (!trigger) return { close: () => {} };

  let modal = null;
  let videoEl = null;

  function ensureModal() {
    if (modal) return modal;
    modal = document.createElement('div');
    modal.className = 'sb-video-modal';
    modal.dataset.interactive = 'true';
    modal.innerHTML = `
      <div class="sb-video-dialog" data-interactive="true">
        <div class="sb-video-head">
          <div class="sb-video-title">🎬 ${title}</div>
          <button type="button" class="sb-video-close" data-interactive="true">✕ 關閉影片 (Esc)</button>
        </div>
        <video class="sb-video-el" src="${src}" ${poster ? `poster="${poster}"` : ''} controls playsinline preload="metadata" data-interactive="true"></video>
      </div>
    `;
    videoEl = modal.querySelector('video');
    const closeBtn = modal.querySelector('.sb-video-close');

    modal.addEventListener('click', (e) => {
      e.stopPropagation();
      if (e.target === modal) close();
    });
    modal.querySelector('.sb-video-dialog').addEventListener('click', (e) => e.stopPropagation());
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      close();
    });
    document.body.appendChild(modal);
    return modal;
  }

  function open() {
    ensureModal();
    modal.classList.add('is-open');
    try {
      videoEl.currentTime = 0;
    } catch {}
    videoEl.muted = false;
    const p = videoEl.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {});
    }
  }

  function close() {
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    if (videoEl) {
      videoEl.pause();
    }
  }

  trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    open();
  });

  window.addEventListener(
    'keydown',
    (e) => {
      if (!modal || !modal.classList.contains('is-open')) return;
      if (e.code === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        close();
      } else if (e.code === 'Space') {
        e.preventDefault();
        e.stopPropagation();
        if (videoEl.paused) videoEl.play().catch(() => {});
        else videoEl.pause();
      }
    },
    { capture: true },
  );

  return { open, close };
}

/**
 * Shared stock/trend SVG line chart helper (with data-draw="1" so GSAP draws the path natively!)
 * Supports optional annual revenue bars (`d.rev` + `d.revLabel`, `maxRev`, `revLegend`, `stockLegend`)
 * rendered behind the stock line for instant Price-vs-Revenue visual comparison.
 */
export function renderStockSvg(
  points,
  {
    maxVal,
    maxRev = 0,
    color = THEME.blue,
    fillRgba = 'rgba(30,100,216,0.12)',
    revColor = '#1B8A5A',
    revFill = 'rgba(27,138,90,0.20)',
    revStroke = 'rgba(27,138,90,0.55)',
    stockLegend = '股價（美元）',
    revLegend = '年營收（美元）',
    highlightIdx = points.length - 1,
    height = 176,
    drawStep = '1',
  } = {},
) {
  const hasRev = points.some((d) => typeof d.rev === 'number' && d.rev > 0);
  const w = 680;
  const h = hasRev ? Math.max(height, 286) : height;
  const pL = 68;
  const pR = w - 68;
  const pT = hasRev ? 56 : 38;
  const pB = hasRev ? h - 62 : h - 34;
  const toX = (i) => pL + ((pR - pL) * i) / Math.max(1, points.length - 1);
  const toY = (v) => pB - (v / (maxVal || 1)) * (pB - pT);
  const effectiveMaxRev = maxRev || Math.max(...points.map((d) => d.rev || 0), 1) * 1.15;
  const toRevH = (rv) => ((rv / effectiveMaxRev) * (pB - pT) * 0.78);

  const areaPts =
    `${toX(0)},${pB} ` +
    points.map((d, i) => `${toX(i).toFixed(1)},${toY(d.v).toFixed(1)}`).join(' ') +
    ` ${toX(points.length - 1)},${pB}`;
  const lineD = points
    .map((d, i) => `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toY(d.v).toFixed(1)}`)
    .join(' ');

  const legendSvg = hasRev
    ? `
      <g>
        <line x1="${pL - 12}" y1="18" x2="${pL + 18}" y2="18" stroke="${color}" stroke-width="5" stroke-linecap="round" />
        <circle cx="${pL + 3}" cy="18" r="5" fill="${color}" stroke="#FFFFFF" stroke-width="2" />
        <text x="${pL + 26}" y="24" font-size="17" font-weight="800" fill="${color}">${stockLegend}</text>

        <rect x="${pL + 190}" y="9" width="22" height="17" rx="4" fill="${revFill}" stroke="${revStroke}" stroke-width="2" />
        <text x="${pL + 220}" y="24" font-size="17" font-weight="800" fill="${revColor}">${revLegend}</text>
      </g>
    `
    : '';

  const revBars = hasRev
    ? points
        .map((d, i) => {
          const cx = toX(i);
          const bh = Math.max(6, toRevH(d.rev || 0));
          const by = pB - bh;
          const bw = 64;
          return `
            <rect x="${(cx - bw / 2).toFixed(1)}" y="${by.toFixed(1)}" width="${bw}" height="${bh.toFixed(1)}" rx="8" fill="${revFill}" stroke="${revStroke}" stroke-width="2" />
          `;
        })
        .join('')
    : '';

  const dots = points
    .map((d, i) => {
      const cx = toX(i);
      const cy = toY(d.v);
      const hl = i === highlightIdx;
      const revText = hasRev && d.revLabel
        ? `<text x="${cx.toFixed(1)}" y="${pB + 50}" text-anchor="middle" font-size="17.5" font-weight="900" fill="${revColor}">${d.revLabel}</text>`
        : '';
      return `
        <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${hl ? 8.5 : 6.5}" fill="${color}" stroke="#FFFFFF" stroke-width="3" />
        <text x="${i === points.length - 1 ? cx - 6 : cx}" y="${(cy - 14).toFixed(1)}" text-anchor="middle" font-size="${hl ? 21 : 19}" font-weight="${hl ? 900 : 700}" fill="${hl ? color : '#1A1A1A'}" paint-order="stroke" stroke="#FFFFFF" stroke-width="6" stroke-linejoin="round">${d.l}</text>
        <text x="${cx.toFixed(1)}" y="${pB + 26}" text-anchor="middle" font-size="18" font-weight="${hl ? 800 : 600}" fill="${hl ? '#1A1A1A' : '#66635C'}">${d.y}</text>
        ${revText}
      `;
    })
    .join('');

  return `
    <svg viewBox="0 0 ${w} ${h}" style="width:100%; height:auto; display:block;">
      ${legendSvg}
      ${revBars}
      ${hasRev ? '' : `<polygon points="${areaPts}" fill="${fillRgba}" />`}
      <line x1="${pL - 28}" y1="${pB}" x2="${pR + 28}" y2="${pB}" stroke="#1A1A1A" stroke-width="3" stroke-linecap="round" />
      <path d="${lineD}" data-draw="${drawStep}" fill="none" stroke="${color}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
      ${dots}
    </svg>
  `;
}

/**
 * Factory for a 1920×1080 seamless whiteboard slide.
 * - Classroom version intentionally hides lecture timing badges (kept in drafts/ & docs/).
 * - Supports `pureImage` mode for full-bleed zero-text visual slides (e.g., Schwab screenshot).
 */
export function createBoardSlide({
  id,
  title,
  eyebrow = '',
  eyebrowClass = 'blue',
  badgeRight = '',
  subtitle = '',
  source = '',
  isCover = false,
  pureImage = null,
  pureImageCaption = '',
  transition = null,
  notes = {},
  bodyHtml = '',
  onMount = null,
  renderSvgOverlay = null,
}) {
  const normalizedNotes =
    typeof notes === 'string'
      ? { 'step-0': notes, 'step-1': notes, 'step-2': notes }
      : notes;

  return {
    id,
    title,
    transition,
    notes: normalizedNotes,
    mount(container) {
      // Pure full-bleed image slide (optional single-sentence caption for visual showcase slides)
      if (pureImage) {
        const board = document.createElement('div');
        board.className = 'pure-image-board';
        if (pureImageCaption) {
          board.style.cssText =
            'position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:26px; padding:54px 110px 48px;';
          board.innerHTML = `
            <img src="${pureImage}" alt="${title || ''}" class="pure-image-el" style="max-width:1680px; max-height:840px; width:auto; height:auto; border-radius:22px; border:5px solid #FFFFFF; box-shadow:0 24px 64px rgba(15,23,42,0.22); object-fit:contain;" />
            <div class="pure-image-caption" style="font-size:33px; font-weight:800; color:#1A1A1A; text-align:center; max-width:1640px; line-height:1.38; letter-spacing:0.01em;">${pureImageCaption}</div>
          `;
        } else {
          board.innerHTML = `<img src="${pureImage}" alt="" class="pure-image-el" />`;
        }
        container.appendChild(board);

        const imgEl = board.querySelector('.pure-image-el');
        const capEl = board.querySelector('.pure-image-caption');
        gsap.set(imgEl, { opacity: 0, scale: 0.96 });
        if (capEl) gsap.set(capEl, { opacity: 0, y: 14 });
        const tl = gsap.timeline({ paused: true });
        tl.addLabel('step-0', 0);
        tl.to(imgEl, { opacity: 1, scale: 1, duration: 0.55, ease: 'power2.out' }, 'step-0+=0.04');
        if (capEl) tl.to(capEl, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, 'step-0+=0.18');
        tl.addLabel('step-1');
        return { timeline: tl, labels: ['step-0', 'step-1'], reset: () => {} };
      }

      // 1. Background/overlay 1920x1080 SVG (hosts Magic-Move Yuan Ze brand mark)
      const svg = createStageSvg(`svg-${id}`);
      container.appendChild(svg);

      const brandDots = createBrandDots(svg, {
        id: `${id}-brand-dots`,
        x: 132,
        y: isCover ? 944 : 962,
        r: isCover ? 11 : 7,
        gap: isCover ? 32 : 22,
        showLogo: true,
      });
      brandDots.setAttribute('data-morph-id', 'brand-dots');
      brandDots.setAttribute('data-morph-type', 'group');

      if (typeof renderSvgOverlay === 'function') {
        renderSvgOverlay(svg);
      }

      // 2. Locked 1920x1080 structured whiteboard layout (NO lecture time badges!)
      const board = document.createElement('div');
      board.className = `slide-board${isCover ? ' is-cover' : ''}`;
      board.innerHTML = `
        <div class="sb-header">
          <span class="sb-eyebrow ${eyebrowClass}">${eyebrow}</span>
          <div class="sb-header-right">
            ${badgeRight ? `<span class="sb-plug-badge">${badgeRight}</span>` : ''}
          </div>
        </div>
        <h1 class="sb-title">${title}</h1>
        ${subtitle ? `<p class="sb-sub">${subtitle}</p>` : ''}
        <div class="sb-body">${bodyHtml}</div>
        <div class="sb-footer-source">${source}</div>
      `;
      container.appendChild(board);

      board.querySelectorAll('[data-interactive="true"]').forEach((el) => {
        el.addEventListener('click', (e) => e.stopPropagation());
        el.addEventListener('keydown', (e) => e.stopPropagation());
      });

      let resetFn = () => {};
      let leaveFn = () => {};
      if (typeof onMount === 'function') {
        const res = onMount(board, svg);
        if (typeof res === 'function') resetFn = res;
        else if (res) {
          if (typeof res.reset === 'function') resetFn = res.reset;
          if (typeof res.onSlideLeave === 'function') leaveFn = res.onSlideLeave;
        }
      }

      // 3. Build single GSAP 3 timeline for progressive step reveals
      const step1Els = [...board.querySelectorAll('[data-step="1"]'), ...svg.querySelectorAll('[data-step="1"]')];
      const step2Els = [...board.querySelectorAll('[data-step="2"]'), ...svg.querySelectorAll('[data-step="2"]')];
      const draw1Paths = [...board.querySelectorAll('path[data-draw="1"]'), ...svg.querySelectorAll('path[data-draw="1"]')];
      const draw2Paths = [...board.querySelectorAll('path[data-draw="2"]'), ...svg.querySelectorAll('path[data-draw="2"]')];

      const prepPaths = (list) =>
        list
          .map((p) => {
            try {
              return prepareDrawPath(p);
            } catch {
              return null;
            }
          })
          .filter(Boolean);

      const d1 = prepPaths(draw1Paths);
      const d2 = prepPaths(draw2Paths);

      if (step1Els.length) gsap.set(step1Els, { opacity: 0, y: 26 });
      if (step2Els.length) gsap.set(step2Els, { opacity: 0, y: 24 });

      const tl = gsap.timeline({ paused: true });
      tl.addLabel('step-0', 0);

      const labels = ['step-0'];

      if (step1Els.length || d1.length) {
        if (step1Els.length) {
          tl.to(
            step1Els,
            { opacity: 1, y: 0, duration: 0.52, stagger: 0.08, ease: 'power2.out' },
            'step-0+=0.04',
          );
        }
        if (d1.length) {
          tl.to(
            d1.map((x) => x.pathEl),
            { strokeDashoffset: 0, duration: 0.72, stagger: 0.08, ease: 'power2.out' },
            'step-0+=0.14',
          );
        }
        tl.addLabel('step-1');
        labels.push('step-1');
      }

      if (step2Els.length || d2.length) {
        const anchor = labels[labels.length - 1];
        if (step2Els.length) {
          tl.to(
            step2Els,
            { opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: 'power2.out' },
            `${anchor}+=0.04`,
          );
        }
        if (d2.length) {
          tl.to(
            d2.map((x) => x.pathEl),
            { strokeDashoffset: 0, duration: 0.7, stagger: 0.08, ease: 'power2.out' },
            `${anchor}+=0.1`,
          );
        }
        tl.addLabel('step-2');
        labels.push('step-2');
      }

      return {
        timeline: tl,
        labels,
        reset: resetFn,
        onSlideLeave: leaveFn,
      };
    },
  };
}
