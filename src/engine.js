import gsap from 'gsap';
import './styles.css';
import { createSpeakerNotesController } from './speakerNotes.js';

const STAGE_WIDTH = 1920;
const STAGE_HEIGHT = 1080;
const SVG_NS = 'http://www.w3.org/2000/svg';
const GRID_STEP = 28;
const PAN_X_DIST = GRID_STEP * 68; // 1904px ≈ 1920px
const PAN_Y_DIST = GRID_STEP * 38; // 1064px ≈ 1080px
const DIAG_X_DIST = GRID_STEP * 42; // 1176px
const DIAG_Y_DIST = GRID_STEP * 22; // 616px

const TRANSITION_CYCLE = ['pan-right', 'zoom-dive', 'pan-down', 'diagonal-pan'];

export function mountDeck({ deckId = 'ch10', deckTitle = '元智總體經濟學 Ch10', slides = [], pacing = {} } = {}) {
  const viewportEl = document.getElementById('viewport');
  const stageEl = document.getElementById('stage');
  const slidesRoot = document.getElementById('slides-root');
  const morphOverlay = document.getElementById('morph-overlay');

  let currentScale = 1;
  let currentZoomFactor = 1;
  const bgPanState = { x: 0, y: 0 };

  // Wrap #stage inside .stage-sizer so native browser zoom (Cmd+/Cmd-/Cmd+0) scales cleanly & scrolls when >100%
  let stageSizerEl = document.getElementById('stage-sizer');
  if (!stageSizerEl && viewportEl && stageEl && stageEl.parentNode === viewportEl) {
    stageSizerEl = document.createElement('div');
    stageSizerEl.id = 'stage-sizer';
    stageSizerEl.className = 'stage-sizer';
    viewportEl.insertBefore(stageSizerEl, stageEl);
    stageSizerEl.appendChild(stageEl);
  }

  function inferBaseDpr() {
    const dpr = window.devicePixelRatio || 1;
    if (window.outerWidth > 0 && window.innerWidth > 0) {
      const approxZoom = window.outerWidth / window.innerWidth;
      if (approxZoom >= 0.45 && approxZoom <= 3.5) {
        const rawBase = dpr / approxZoom;
        for (const cand of [1, 1.25, 1.5, 1.75, 2, 2.5, 3]) {
          if (Math.abs(rawBase - cand) < 0.14) return cand;
        }
      }
    }
    const nearestInt = Math.max(1, Math.round(dpr));
    if (Math.abs(dpr - nearestInt) < 0.02) return nearestInt;
    return dpr;
  }

  let baseDpr = inferBaseDpr();
  let lastScreenKey = `${window.screen?.width || 0}x${window.screen?.height || 0}`;
  let lastAnnouncedZoomPct = Math.round(((window.devicePixelRatio || 1) / baseDpr) * 100);

  function applyViewportGrid() {
    if (!viewportEl) return;
    const dotSize = GRID_STEP * currentScale;
    const dotRadius = Math.max(1, 1.5 * currentScale);
    viewportEl.style.setProperty('--dot-size', `${dotSize}px`);
    viewportEl.style.setProperty('--dot-r', `${dotRadius}px`);
    viewportEl.style.setProperty('--dot-pan-x', `${bgPanState.x * currentScale}px`);
    viewportEl.style.setProperty('--dot-pan-y', `${bgPanState.y * currentScale}px`);
  }

  function scaleStage() {
    const screenKey = `${window.screen?.width || 0}x${window.screen?.height || 0}`;
    if (screenKey !== lastScreenKey) {
      lastScreenKey = screenKey;
      baseDpr = inferBaseDpr();
    }

    const dpr = window.devicePixelRatio || 1;
    const zoomFactor = Math.max(0.25, Math.min(5, dpr / baseDpr));
    currentZoomFactor = zoomFactor;

    // Multiply back by zoomFactor so browser Cmd+/Cmd- genuinely magnifies/shrinks the slide instead of being cancelled out
    const unzoomedVw = window.innerWidth * zoomFactor;
    const unzoomedVh = window.innerHeight * zoomFactor;
    currentScale = Math.min(unzoomedVw / STAGE_WIDTH, unzoomedVh / STAGE_HEIGHT);

    if (stageSizerEl) {
      stageSizerEl.style.width = `${Math.round(STAGE_WIDTH * currentScale)}px`;
      stageSizerEl.style.height = `${Math.round(STAGE_HEIGHT * currentScale)}px`;
    }
    stageEl.style.transform = `scale(${currentScale})`;

    const isZoomedIn = zoomFactor > 1.03;
    if (viewportEl) {
      const wasZoomed = viewportEl.classList.contains('is-zoomed');
      viewportEl.classList.toggle('is-zoomed', isZoomedIn);
      if (wasZoomed && !isZoomedIn) {
        viewportEl.scrollTo(0, 0);
      }
    }

    const zoomPct = Math.round(zoomFactor * 100);
    if (Math.abs(zoomPct - lastAnnouncedZoomPct) >= 4) {
      lastAnnouncedZoomPct = zoomPct;
      if (typeof showToast === 'function') {
        showToast(
          zoomPct === 100
            ? '縮放已還原（100%）'
            : `頁面縮放：${zoomPct}%（Cmd+0 還原${isZoomedIn ? '・可拖曳捲動' : ''}）`,
          1600,
        );
      }
    }

    applyViewportGrid();
  }

  window.addEventListener('resize', scaleStage);
  window.addEventListener('orientationchange', () => setTimeout(scaleStage, 80));
  scaleStage();

  // Mount all slides (hidden via visibility: hidden, never display: none)
  const mountedSlides = slides.map((slideDef, index) => {
    const container = document.createElement('section');
    container.className = 'slide-container';
    const slideId = slideDef.id || `slide-${String(index + 1).padStart(2, '0')}`;
    container.dataset.slideId = slideId;
    slidesRoot.appendChild(container);

    const instance = slideDef.mount(container);
    const rawLabels = instance.labels && instance.labels.length ? instance.labels : ['step-0'];
    const pCfg = pacing[slideId] || slideDef.pacing || {};
    const validStops = (pCfg.stops || rawLabels).filter((lbl) => rawLabels.includes(lbl));
    let labels = validStops.length ? validStops : [rawLabels[rawLabels.length - 1]];
    let autoPlayFrom = null;
    if (pCfg.autoPlayFrom !== undefined) {
      autoPlayFrom =
        pCfg.autoPlayFrom && rawLabels.includes(pCfg.autoPlayFrom) && pCfg.autoPlayFrom !== labels[0]
          ? pCfg.autoPlayFrom
          : null;
    } else if (!pCfg.stops && rawLabels.length >= 2 && rawLabels[0] === 'step-0') {
      autoPlayFrom = 'step-0';
      labels = rawLabels.slice(1);
    }
    const autoPlayDuration = pCfg.autoPlayDuration ?? 0.85;

    instance.timeline.seek(autoPlayFrom || labels[0], false);

    return {
      id: slideId,
      title: slideDef.title || slideId,
      transition: slideDef.transition || null,
      notes: slideDef.notes || instance.notes || {},
      container,
      timeline: instance.timeline,
      rawLabels,
      labels,
      autoPlayFrom,
      autoPlayDuration,
      videoStepLabel: instance.videoStepLabel || null,
      onStepEnter: instance.onStepEnter || (() => {}),
      onSlideLeave: instance.onSlideLeave || (() => {}),
      toggleVideoPlay: instance.toggleVideoPlay || null,
      reset: instance.reset || (() => {}),
    };
  });

  let currentSlideIdx = 0;
  let currentStepIdx = 0;
  let speakerNotes = null;
  let overviewOpen = false;
  let overviewSelectedIdx = 0;
  let overviewEl = null;
  let toastEl = null;
  let toastTimer = null;
  let cursorIdleTimer = null;
  let activeTransition = null;

  const POS_STORAGE_KEY = `yz_ch12_deck_pos_${deckId}`;

  function savePosition(slideIdx, stepIdx) {
    try {
      sessionStorage.setItem(POS_STORAGE_KEY, JSON.stringify({ slideIdx, stepIdx }));
    } catch {}
    try {
      const nextHash = `#s=${slideIdx + 1}&p=${stepIdx}`;
      if (window.location.hash !== nextHash) {
        history.replaceState(null, '', nextHash);
      }
    } catch {}
  }

  function loadSavedPosition() {
    const hash = window.location.hash || '';
    const m = hash.match(/s=(\d+)(?:&p=(\d+))?/);
    if (m) {
      const s = Math.max(0, Math.min(mountedSlides.length - 1, Number(m[1]) - 1));
      const p = m[2] !== undefined ? Number(m[2]) : 0;
      return { slideIdx: s, stepIdx: p };
    }
    try {
      const raw = sessionStorage.getItem(POS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Number.isInteger(parsed?.slideIdx)) {
          return {
            slideIdx: Math.max(0, Math.min(mountedSlides.length - 1, parsed.slideIdx)),
            stepIdx: Math.max(0, Number(parsed.stepIdx) || 0),
          };
        }
      }
    } catch {}
    return { slideIdx: 0, stepIdx: 0 };
  }

  function showToast(message, durationMs = 2400) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'deck-toast';
      toastEl.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl?.classList.remove('is-visible');
    }, durationMs);
  }

  function isFullscreenActive() {
    return Boolean(document.fullscreenElement || document.webkitFullscreenElement);
  }

  function toggleFullscreen() {
    if (!isFullscreenActive()) {
      const root = document.documentElement;
      const req = root.requestFullscreen
        ? root.requestFullscreen({ navigationUI: 'hide' })
        : root.webkitRequestFullscreen?.();
      Promise.resolve(req)
        .then(() => showToast('已進入全螢幕簡報模式（Shift+F / Esc 退出 · Tab 總覽 · N 講稿）'))
        .catch(() => showToast('請點右上角「⛶ 全螢幕」按鈕，或使用瀏覽器全螢幕（Mac: Cmd+Ctrl+F / Vivaldi: Cmd+F11）'));
    } else {
      const exit = document.exitFullscreen
        ? document.exitFullscreen()
        : document.webkitExitFullscreen?.();
      Promise.resolve(exit).catch(() => {});
    }
  }

  function goHome() {
    window.location.href = './index.html';
  }

  // Subtle hover-only corner Home button (mirrors top-right Fullscreen button)
  const homeBtn = document.createElement('a');
  homeBtn.href = './index.html';
  homeBtn.className = 'deck-home-btn';
  homeBtn.dataset.interactive = 'true';
  homeBtn.setAttribute('title', '回到課程入口頁（Shift+H）');
  homeBtn.textContent = '← 入口頁';
  homeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
  });
  document.body.appendChild(homeBtn);

  // Subtle hover-only corner Fullscreen button (100% reliable on macOS Vivaldi / Safari / Chrome)
  const fsBtn = document.createElement('button');
  fsBtn.type = 'button';
  fsBtn.className = 'deck-fs-btn';
  fsBtn.dataset.interactive = 'true';
  fsBtn.setAttribute('title', '切換全螢幕（Shift+F / Option+Shift+F）');
  fsBtn.textContent = '⛶ 全螢幕';
  fsBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleFullscreen();
  });
  document.body.appendChild(fsBtn);

  function handleFullscreenChange() {
    const active = isFullscreenActive();
    document.body.classList.toggle('is-fullscreen', active);
    fsBtn.textContent = active ? '✕ 退出全螢幕' : '⛶ 全螢幕';
    if (!active) {
      document.body.classList.remove('cursor-idle');
      clearTimeout(cursorIdleTimer);
    }
    scaleStage();
  }

  document.addEventListener('fullscreenchange', handleFullscreenChange);
  document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
  window.addEventListener('mousemove', () => {
    if (!isFullscreenActive()) return;
    document.body.classList.remove('cursor-idle');
    clearTimeout(cursorIdleTimer);
    cursorIdleTimer = setTimeout(() => {
      if (isFullscreenActive() && !overviewOpen) {
        document.body.classList.add('cursor-idle');
      }
    }, 2400);
  });

  // === Tab All-Slide Live Thumbnail Overview ===
  function ensureOverviewModal() {
    if (overviewEl) return overviewEl;
    const overlay = document.createElement('div');
    overlay.id = 'slide-overview-modal';
    overlay.className = 'slide-overview-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-label', '所有投影片預覽');
    overlay.dataset.interactive = 'true';

    overlay.innerHTML = `
      <div class="slide-overview-header">
        <div class="slide-overview-title">
          <img src="./images/logos/yzu-logo.png" alt="元智大學" />
          <span>${deckTitle}｜投影片總覽（共 ${mountedSlides.length} 頁）</span>
          <a href="./index.html" class="overview-home-btn" data-interactive="true" title="回到課程入口頁（Shift+H）">← 回到課程入口</a>
        </div>
        <div class="slide-overview-hints">
          <span><kbd>←</kbd><kbd>→</kbd><kbd>↑</kbd><kbd>↓</kbd> 選擇</span>
          <span><kbd>Enter</kbd> 或點選跳頁</span>
          <span><kbd>Shift+H</kbd> 回入口</span>
          <span><kbd>Tab</kbd> / <kbd>Esc</kbd> 關閉</span>
        </div>
      </div>
      <div class="slide-overview-grid" id="slide-overview-grid"></div>
    `;

    overlay.addEventListener('click', (e) => {
      e.stopPropagation();
      if (e.target === overlay) closeOverview();
    });

    document.body.appendChild(overlay);
    overviewEl = overlay;
    return overlay;
  }

  function renderOverviewThumbnails() {
    const overlay = ensureOverviewModal();
    const grid = overlay.querySelector('#slide-overview-grid');
    grid.innerHTML = '';

    mountedSlides.forEach((slide, idx) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'slide-thumb-card';
      card.dataset.slideIndex = String(idx);
      card.dataset.interactive = 'true';
      if (idx === currentSlideIdx) card.classList.add('is-current');
      if (idx === overviewSelectedIdx) card.classList.add('is-selected');

      const preview = document.createElement('div');
      preview.className = 'slide-thumb-preview';

      const origTime = slide.timeline.time();
      const lastLabel = slide.labels[slide.labels.length - 1];
      if (idx !== currentSlideIdx && lastLabel) {
        slide.timeline.seek(lastLabel, false);
      }

      const stageSnapshot = document.createElement('div');
      stageSnapshot.className = 'slide-thumb-stage';

      const svgEl = slide.container.querySelector('svg.slide-svg');
      if (svgEl) {
        const clone = svgEl.cloneNode(true);
        clone.removeAttribute('id');
        clone.querySelectorAll('[id]').forEach((node) => {
          const oldId = node.getAttribute('id');
          const newId = `thumb-${idx}-${oldId}`;
          node.setAttribute('id', newId);
          clone.querySelectorAll(`[clip-path="url(#${oldId})"]`).forEach((ref) => {
            ref.setAttribute('clip-path', `url(#${newId})`);
          });
        });
        stageSnapshot.appendChild(clone);
      }

      const boardEl = slide.container.querySelector('.slide-board, .pure-image-board');
      if (boardEl) {
        const boardClone = boardEl.cloneNode(true);
        boardClone.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id'));
        stageSnapshot.appendChild(boardClone);
      }

      preview.appendChild(stageSnapshot);

      if (idx !== currentSlideIdx) {
        slide.timeline.seek(origTime, false);
      }

      const meta = document.createElement('div');
      meta.className = 'slide-thumb-meta';
      meta.innerHTML = `
        <span class="slide-thumb-num">${String(idx + 1).padStart(2, '0')}</span>
        <span class="slide-thumb-label">${slide.title}</span>
      `;

      card.appendChild(preview);
      card.appendChild(meta);
      card.addEventListener('click', (e) => {
        e.stopPropagation();
        closeOverview();
        showSlide(idx, 0, { instant: true });
      });
      grid.appendChild(card);
    });

    requestAnimationFrame(() => {
      grid.querySelectorAll('.slide-thumb-preview').forEach((pv) => {
        const w = pv.clientWidth || 300;
        const st = pv.querySelector('.slide-thumb-stage');
        if (st) st.style.transform = `scale(${w / STAGE_WIDTH})`;
      });
    });
  }

  function updateOverviewSelection(newIdx) {
    overviewSelectedIdx = Math.max(0, Math.min(mountedSlides.length - 1, newIdx));
    if (!overviewEl) return;
    const cards = overviewEl.querySelectorAll('.slide-thumb-card');
    cards.forEach((c, i) => {
      c.classList.toggle('is-selected', i === overviewSelectedIdx);
      if (i === overviewSelectedIdx) {
        c.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
    });
  }

  function openOverview() {
    overviewSelectedIdx = currentSlideIdx;
    renderOverviewThumbnails();
    overviewOpen = true;
    overviewEl.classList.add('is-open');
    document.body.classList.remove('cursor-idle');
    updateOverviewSelection(currentSlideIdx);
  }

  function closeOverview() {
    overviewOpen = false;
    overviewEl?.classList.remove('is-open');
  }

  function toggleOverview() {
    if (overviewOpen) closeOverview();
    else openOverview();
  }

  function updateHud() {
    savePosition(currentSlideIdx, currentStepIdx);
    speakerNotes?.sync();
  }

  function getStageBox(el) {
    const stageRect = stageEl.getBoundingClientRect();
    const rect = el.getBoundingClientRect();
    const sx = STAGE_WIDTH / (stageRect.width || STAGE_WIDTH);
    const sy = STAGE_HEIGHT / (stageRect.height || STAGE_HEIGHT);
    return {
      x: (rect.left - stageRect.left) * sx,
      y: (rect.top - stageRect.top) * sy,
      width: rect.width * sx,
      height: rect.height * sy,
    };
  }

  function isVisiblyShown(el) {
    const cs = getComputedStyle(el);
    if (cs.visibility === 'hidden' || Number(cs.opacity) < 0.08) return false;
    const r = el.getBoundingClientRect();
    return r.width > 0.5 && r.height > 0.5;
  }

  function clearActiveTransition() {
    if (!activeTransition) return;
    const { tl, hiddenEls, prevSlide, targetSlide, targetLabel } = activeTransition;
    tl?.kill();
    hiddenEls.forEach(({ el, prevVis }) => {
      el.style.visibility = prevVis;
    });
    if (morphOverlay) morphOverlay.innerHTML = '';

    for (const s of [prevSlide, targetSlide]) {
      if (!s) continue;
      s.container.classList.remove('is-transitioning');
      gsap.set(s.container, { clearProps: 'x,y,scale,rotation,opacity' });
    }
    if (targetSlide && targetLabel) {
      gsap.killTweensOf(targetSlide.timeline);
      targetSlide.timeline.seek(targetLabel, false);
      targetSlide.container.classList.add('is-active');
    }
    activeTransition = null;
  }

  function pickTransitionMode(fromIdx, toIdx, targetSlide) {
    if (targetSlide?.transition) return targetSlide.transition;
    const edgeIdx = Math.min(fromIdx, toIdx);
    return TRANSITION_CYCLE[edgeIdx % TRANSITION_CYCLE.length];
  }

  function runSeamlessSlideTransition(
    prevSlide,
    targetSlide,
    targetLabel,
    direction,
    shouldAutoPlay,
    fromIdx,
    toIdx,
  ) {
    clearActiveTransition();

    prevSlide.onSlideLeave();
    gsap.killTweensOf(prevSlide.timeline);
    gsap.killTweensOf(targetSlide.timeline);

    const entryLabel = shouldAutoPlay && targetSlide.autoPlayFrom ? targetSlide.autoPlayFrom : targetLabel;
    targetSlide.timeline.seek(entryLabel, false);

    prevSlide.container.classList.remove('is-active');
    prevSlide.container.classList.add('is-transitioning');
    targetSlide.container.classList.add('is-transitioning');
    gsap.set(prevSlide.container, { x: 0, y: 0, scale: 1, rotation: 0, opacity: 1 });
    gsap.set(targetSlide.container, { x: 0, y: 0, scale: 1, rotation: 0, opacity: 1 });

    // Shared-element Magic Move pairs (e.g., Yuan Ze brand-dots morphing from Cover to Inner corner)
    const matchedPairs = [];
    const prevNodes = new Map();
    prevSlide.container.querySelectorAll('[data-morph-id]').forEach((el) => {
      if (isVisiblyShown(el)) prevNodes.set(el.dataset.morphId, el);
    });
    targetSlide.container.querySelectorAll('[data-morph-id]').forEach((toEl) => {
      const id = toEl.dataset.morphId;
      const fromEl = prevNodes.get(id);
      if (fromEl && isVisiblyShown(toEl)) {
        matchedPairs.push({
          id,
          type: toEl.dataset.morphType || fromEl.dataset.morphType || 'group',
          fromEl,
          toEl,
          fromBox: getStageBox(fromEl),
          toBox: getStageBox(toEl),
        });
      }
    });

    const mode = pickTransitionMode(fromIdx, toIdx, targetSlide);
    const panDuration = mode === 'zoom-dive' ? 0.72 : 0.78;
    const panEase = 'power3.inOut';
    const hiddenEls = [];

    const transTl = gsap.timeline({
      onComplete: () => {
        hiddenEls.forEach(({ el, prevVis }) => {
          el.style.visibility = prevVis;
        });
        if (morphOverlay) morphOverlay.innerHTML = '';
        prevSlide.container.classList.remove('is-transitioning');
        targetSlide.container.classList.remove('is-transitioning');
        targetSlide.container.classList.add('is-active');
        gsap.set([prevSlide.container, targetSlide.container], { clearProps: 'x,y,scale,rotation,opacity' });
        activeTransition = null;

        if (entryLabel !== targetLabel) {
          targetSlide.timeline.tweenTo(targetLabel, {
            duration: targetSlide.autoPlayDuration,
            ease: 'power2.inOut',
            onComplete: () => targetSlide.onStepEnter(targetLabel, { instant: false }),
          });
        } else {
          targetSlide.onStepEnter(targetLabel, { instant: false });
        }
      },
    });

    // 1. Magic Move shared elements on #morph-overlay
    matchedPairs.forEach(({ fromEl, toEl, fromBox, toBox }) => {
      hiddenEls.push({ el: fromEl, prevVis: fromEl.style.visibility });
      hiddenEls.push({ el: toEl, prevVis: toEl.style.visibility });
      fromEl.style.visibility = 'hidden';
      toEl.style.visibility = 'hidden';

      const clone = fromEl.cloneNode(true);
      clone.style.visibility = 'visible';
      clone.removeAttribute('id');
      morphOverlay.appendChild(clone);

      const dx = toBox.x - fromBox.x;
      const dy = toBox.y - fromBox.y;
      const sx = fromBox.width > 0 ? toBox.width / fromBox.width : 1;
      const sy = fromBox.height > 0 ? toBox.height / fromBox.height : 1;

      transTl.to(
        clone,
        {
          x: `+=${dx}`,
          y: `+=${dy}`,
          scaleX: sx,
          scaleY: sy,
          svgOrigin: `${fromBox.x} ${fromBox.y}`,
          duration: panDuration,
          ease: panEase,
        },
        0,
      );
    });

    // 2. Varied infinite whiteboard camera motions + 2D synced dot-grid pan
    if (mode === 'pan-down') {
      const shiftY = direction > 0 ? STAGE_HEIGHT : -STAGE_HEIGHT;
      const bgDeltaY = direction > 0 ? -PAN_Y_DIST : PAN_Y_DIST;
      transTl.to(bgPanState, { y: bgPanState.y + bgDeltaY, duration: panDuration, ease: panEase, onUpdate: applyViewportGrid }, 0);
      transTl.to(prevSlide.container, { y: -shiftY, opacity: 0.25, duration: panDuration, ease: panEase }, 0);
      transTl.fromTo(targetSlide.container, { y: shiftY, opacity: 0.72 }, { y: 0, opacity: 1, duration: panDuration, ease: panEase }, 0);
    } else if (mode === 'zoom-dive') {
      const bgDriftX = direction > 0 ? -GRID_STEP * 18 : GRID_STEP * 18;
      const bgDriftY = direction > 0 ? -GRID_STEP * 10 : GRID_STEP * 10;
      transTl.to(bgPanState, { x: bgPanState.x + bgDriftX, y: bgPanState.y + bgDriftY, duration: panDuration, ease: panEase, onUpdate: applyViewportGrid }, 0);
      if (direction > 0) {
        transTl.to(prevSlide.container, { scale: 1.09, opacity: 0, duration: panDuration * 0.68, ease: 'power2.in' }, 0);
        transTl.fromTo(
          targetSlide.container,
          { scale: 0.87, opacity: 0 },
          { scale: 1, opacity: 1, duration: panDuration * 0.78, ease: 'power3.out' },
          panDuration * 0.2,
        );
      } else {
        transTl.to(prevSlide.container, { scale: 0.89, opacity: 0, duration: panDuration * 0.68, ease: 'power2.in' }, 0);
        transTl.fromTo(
          targetSlide.container,
          { scale: 1.09, opacity: 0 },
          { scale: 1, opacity: 1, duration: panDuration * 0.78, ease: 'power3.out' },
          panDuration * 0.2,
        );
      }
    } else if (mode === 'diagonal-pan') {
      const shiftX = direction > 0 ? 1280 : -1280;
      const shiftY = direction > 0 ? 640 : -640;
      const bgDeltaX = direction > 0 ? -DIAG_X_DIST : DIAG_X_DIST;
      const bgDeltaY = direction > 0 ? -DIAG_Y_DIST : DIAG_Y_DIST;
      transTl.to(bgPanState, { x: bgPanState.x + bgDeltaX, y: bgPanState.y + bgDeltaY, duration: panDuration, ease: panEase, onUpdate: applyViewportGrid }, 0);
      transTl.to(prevSlide.container, { x: -shiftX, y: -shiftY, scale: 0.94, opacity: 0, duration: panDuration, ease: panEase }, 0);
      transTl.fromTo(
        targetSlide.container,
        { x: shiftX, y: shiftY, scale: 0.94, opacity: 0.25 },
        { x: 0, y: 0, scale: 1, opacity: 1, duration: panDuration, ease: panEase },
        0,
      );
    } else {
      // Classic horizontal whiteboard pan-right with subtle parallax depth
      const shiftX = direction > 0 ? STAGE_WIDTH : -STAGE_WIDTH;
      const bgDeltaX = direction > 0 ? -PAN_X_DIST : PAN_X_DIST;
      transTl.to(bgPanState, { x: bgPanState.x + bgDeltaX, duration: panDuration, ease: panEase, onUpdate: applyViewportGrid }, 0);
      transTl.to(prevSlide.container, { x: -shiftX, opacity: 0.3, duration: panDuration, ease: panEase }, 0);
      transTl.fromTo(targetSlide.container, { x: shiftX, opacity: 0.78 }, { x: 0, opacity: 1, duration: panDuration, ease: panEase }, 0);
    }

    activeTransition = { tl: transTl, hiddenEls, prevSlide, targetSlide, targetLabel };
  }

  function showSlide(slideIdx, stepIdx = 0, { instant = false, autoPlay = false } = {}) {
    if (slideIdx < 0 || slideIdx >= mountedSlides.length) return false;
    const target = mountedSlides[slideIdx];
    const clampedStep = Math.max(0, Math.min(stepIdx, target.labels.length - 1));
    const targetLabel = target.labels[clampedStep];

    const prevSlideIdx = currentSlideIdx;
    const switchingSlide = slideIdx !== prevSlideIdx;

    clearActiveTransition();

    if (switchingSlide) {
      const prev = mountedSlides[prevSlideIdx];
      currentSlideIdx = slideIdx;
      currentStepIdx = clampedStep;

      if (instant || !prev) {
        if (prev) {
          prev.onSlideLeave();
          gsap.killTweensOf(prev.timeline);
          prev.container.classList.remove('is-active');
        }
        gsap.killTweensOf(target.timeline);
        target.container.classList.add('is-active');
        target.timeline.seek(targetLabel, false);
        target.onStepEnter(targetLabel, { instant: true });
      } else {
        const direction = slideIdx > prevSlideIdx ? 1 : -1;
        const shouldAutoPlay = direction > 0 && clampedStep === 0 && Boolean(target.autoPlayFrom);
        runSeamlessSlideTransition(prev, target, targetLabel, direction, shouldAutoPlay, prevSlideIdx, slideIdx);
      }

      updateHud();
      return true;
    }

    target.container.classList.add('is-active');
    currentStepIdx = clampedStep;
    gsap.killTweensOf(target.timeline);

    if (instant) {
      target.timeline.seek(targetLabel, false);
      target.onStepEnter(targetLabel, { instant: true });
    } else if (autoPlay && target.autoPlayFrom) {
      target.timeline.seek(target.autoPlayFrom, false);
      target.timeline.tweenTo(targetLabel, {
        duration: target.autoPlayDuration,
        ease: 'power2.inOut',
        onComplete: () => target.onStepEnter(targetLabel, { instant: false }),
      });
    } else {
      target.timeline.tweenTo(targetLabel, {
        duration: 0.54,
        ease: 'power2.inOut',
        onComplete: () => target.onStepEnter(targetLabel, { instant: false }),
      });
    }

    updateHud();
    return true;
  }

  function next() {
    const slide = mountedSlides[currentSlideIdx];
    if (!slide) return false;
    if (currentStepIdx + 1 < slide.labels.length) {
      return showSlide(currentSlideIdx, currentStepIdx + 1);
    }
    if (currentSlideIdx + 1 < mountedSlides.length) {
      return showSlide(currentSlideIdx + 1, 0);
    }
    return false;
  }

  function prev() {
    const slide = mountedSlides[currentSlideIdx];
    if (!slide) return false;
    if (currentStepIdx > 0) {
      return showSlide(currentSlideIdx, currentStepIdx - 1);
    }
    if (currentSlideIdx > 0) {
      const prevSlide = mountedSlides[currentSlideIdx - 1];
      return showSlide(currentSlideIdx - 1, prevSlide.labels.length - 1);
    }
    return false;
  }

  function isInteractiveTarget(target) {
    if (!(target instanceof Element)) return false;
    return Boolean(
      target.closest(
        'input, textarea, select, button, a, [contenteditable="true"], [data-interactive="true"]',
      ),
    );
  }

  const deckApi = {
    deckId,
    deckTitle,
    getState: () => ({
      slideIndex: currentSlideIdx,
      stepIndex: currentStepIdx,
      slideId: mountedSlides[currentSlideIdx]?.id,
      label: mountedSlides[currentSlideIdx]?.labels[currentStepIdx],
    }),
    slidesMeta: () =>
      mountedSlides.map((s, index) => ({
        index,
        id: s.id,
        title: s.title,
        labels: s.labels,
        notes: s.notes,
      })),
    goTo: (slideIdx, stepIdx = 0, opts = {}) => showSlide(slideIdx, stepIdx, opts),
    next,
    prev,
    toggleFullscreen,
    toggleOverview,
    goHome,
    openSpeakerNotes: () => speakerNotes?.openOrFocus(),
  };

  speakerNotes = createSpeakerNotesController(deckApi);
  window.__DECK__ = deckApi;

  // Capture-phase keydown so macOS Vivaldi shortcuts (Alt+Shift+F / Shift+F) are caught cleanly
  window.addEventListener(
    'keydown',
    (e) => {
      if (e.code === 'Tab') {
        e.preventDefault();
        toggleOverview();
        return;
      }

      if (overviewOpen) {
        const grid = overviewEl?.querySelector('#slide-overview-grid');
        const cols = grid ? Math.max(1, Math.floor((grid.clientWidth - 64) / 322)) : 4;
        if (e.code === 'Escape') {
          e.preventDefault();
          closeOverview();
        } else if (!e.ctrlKey && !e.metaKey && !e.altKey && e.shiftKey && e.code === 'KeyH') {
          e.preventDefault();
          goHome();
        } else if (e.code === 'ArrowRight') {
          e.preventDefault();
          updateOverviewSelection(overviewSelectedIdx + 1);
        } else if (e.code === 'ArrowLeft') {
          e.preventDefault();
          updateOverviewSelection(overviewSelectedIdx - 1);
        } else if (e.code === 'ArrowDown') {
          e.preventDefault();
          updateOverviewSelection(overviewSelectedIdx + cols);
        } else if (e.code === 'ArrowUp') {
          e.preventDefault();
          updateOverviewSelection(overviewSelectedIdx - cols);
        } else if (e.code === 'Enter' || e.code === 'Space') {
          e.preventDefault();
          const targetIdx = overviewSelectedIdx;
          closeOverview();
          showSlide(targetIdx, 0, { instant: true });
        }
        return;
      }

      if (isInteractiveTarget(e.target)) return;

      // Always let native browser shortcuts (Cmd+/Cmd-/Cmd+0 zoom, Cmd+R reload, Cmd+N, etc.) pass through untouched
      if (e.metaKey || e.ctrlKey) return;

      const isAltShiftF =
        e.altKey &&
        e.shiftKey &&
        (e.code === 'KeyF' || e.key === 'Ï' || e.key === 'ƒ' || e.key.toLowerCase() === 'f');
      const isShiftF =
        !e.ctrlKey && !e.metaKey && !e.altKey && e.shiftKey && e.code === 'KeyF';

      if (isAltShiftF || isShiftF) {
        e.preventDefault();
        e.stopPropagation();
        toggleFullscreen();
        return;
      }

      if (!e.ctrlKey && !e.metaKey && !e.altKey && e.shiftKey && e.code === 'KeyH') {
        e.preventDefault();
        e.stopPropagation();
        goHome();
        return;
      }

      if (e.code === 'ArrowRight' || e.code === 'Space' || e.code === 'PageDown') {
        e.preventDefault();
        next();
      } else if (e.code === 'ArrowLeft' || e.code === 'PageUp') {
        e.preventDefault();
        prev();
      } else if (e.code === 'Home') {
        e.preventDefault();
        showSlide(0, 0, { instant: true });
      } else if (e.code === 'End') {
        e.preventDefault();
        const last = mountedSlides.length - 1;
        showSlide(last, mountedSlides[last].labels.length - 1, { instant: true });
      } else if (e.key === 'n' || e.key === 'N') {
        e.preventDefault();
        speakerNotes.openOrFocus();
      } else if (e.key === 'r' || e.key === 'R') {
        mountedSlides[currentSlideIdx]?.reset();
        showToast('已重置本頁互動狀態', 1400);
      }
    },
    { capture: true },
  );

  let touchStartX = 0;
  let touchStartY = 0;
  let suppressClickUntil = 0;

  // Support drag-to-pan when zoomed in (>100%) & prevent scroll from accidentally flipping slides
  let isPanning = false;
  let panStartX = 0;
  let panStartY = 0;
  let panScrollLeft = 0;
  let panScrollTop = 0;
  let panMoved = false;

  viewportEl?.addEventListener(
    'scroll',
    () => {
      if (currentZoomFactor > 1.03) {
        suppressClickUntil = Date.now() + 260;
      }
    },
    { passive: true },
  );

  viewportEl?.addEventListener('mousedown', (e) => {
    if (currentZoomFactor <= 1.03 || e.button !== 0) return;
    if (isInteractiveTarget(e.target)) return;
    isPanning = true;
    panMoved = false;
    panStartX = e.clientX;
    panStartY = e.clientY;
    panScrollLeft = viewportEl.scrollLeft;
    panScrollTop = viewportEl.scrollTop;
    viewportEl.classList.add('is-panning');
  });

  window.addEventListener('mousemove', (e) => {
    if (!isPanning || !viewportEl) return;
    const dx = e.clientX - panStartX;
    const dy = e.clientY - panStartY;
    if (Math.abs(dx) > 6 || Math.abs(dy) > 6) panMoved = true;
    if (panMoved) {
      viewportEl.scrollLeft = panScrollLeft - dx;
      viewportEl.scrollTop = panScrollTop - dy;
    }
  });

  window.addEventListener('mouseup', () => {
    if (!isPanning) return;
    isPanning = false;
    viewportEl?.classList.remove('is-panning');
    if (panMoved) {
      suppressClickUntil = Date.now() + 300;
    }
  });

  viewportEl?.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches.length !== 1 || currentZoomFactor > 1.03) return;
      if (e.target instanceof Element && e.target.closest('input[type="range"]')) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    },
    { passive: true },
  );

  viewportEl?.addEventListener(
    'touchend',
    (e) => {
      if (e.changedTouches.length !== 1 || currentZoomFactor > 1.03) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.3) {
        suppressClickUntil = Date.now() + 400;
        if (dx < 0) next();
        else prev();
      }
    },
    { passive: true },
  );

  viewportEl?.addEventListener('click', (e) => {
    if (Date.now() < suppressClickUntil) return;
    if (isInteractiveTarget(e.target)) return;
    const vw = window.innerWidth || document.documentElement.clientWidth;
    if (e.clientX >= vw / 2) next();
    else prev();
  });

  if (mountedSlides.length > 0) {
    const saved = loadSavedPosition();
    if (saved.slideIdx === 0 && saved.stepIdx === 0) {
      showSlide(0, 0, { autoPlay: true });
    } else {
      showSlide(saved.slideIdx, saved.stepIdx, { instant: true });
    }
  }

  return deckApi;
}
