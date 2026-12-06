import gsap from 'gsap';
import './styles.css';
import { slides } from './slides/index.js';
import { SLIDE_PACING } from './pacing.js';
import { createSpeakerNotesController } from './speakerNotes.js';

const STAGE_WIDTH = 1920;
const STAGE_HEIGHT = 1080;
const SVG_NS = 'http://www.w3.org/2000/svg';
const GRID_STEP = 28; // 與 styles.css 點狀網格間距 28px 對齊
const PAN_BG_DISTANCE = GRID_STEP * 68; // 1904px ≈ 1920px，讓點狀底紋與整個畫面 1:1 物理同步平移！

const viewportEl = document.getElementById('viewport');
const stageEl = document.getElementById('stage');
const slidesRoot = document.getElementById('slides-root');
const morphOverlay = document.getElementById('morph-overlay');

let currentScale = 1;
const bgPanState = { x: 0 };

function applyViewportGrid() {
  if (!viewportEl) return;
  const dotSize = GRID_STEP * currentScale;
  const dotRadius = Math.max(1, 1.5 * currentScale);
  viewportEl.style.setProperty('--dot-size', `${dotSize}px`);
  viewportEl.style.setProperty('--dot-r', `${dotRadius}px`);
  viewportEl.style.setProperty('--dot-pan-x', `${bgPanState.x * currentScale}px`);
}

function scaleStage() {
  const vw = window.visualViewport?.width || window.innerWidth;
  const vh = window.visualViewport?.height || window.innerHeight;
  currentScale = Math.min(vw / STAGE_WIDTH, vh / STAGE_HEIGHT);
  stageEl.style.transform = `scale(${currentScale})`;
  applyViewportGrid();
}

window.addEventListener('resize', scaleStage);
window.addEventListener('orientationchange', () => setTimeout(scaleStage, 80));
window.visualViewport?.addEventListener('resize', scaleStage);
scaleStage();

// 掛載所有投影片（初始為 visibility: hidden，非 display: none），並套用 src/pacing.js 節奏設定
const mountedSlides = slides.map((slideDef, index) => {
  const container = document.createElement('section');
  container.className = 'slide-container';
  const slideId = slideDef.id || `slide-${String(index + 1).padStart(2, '0')}`;
  container.dataset.slideId = slideId;
  slidesRoot.appendChild(container);

  const instance = slideDef.mount(container);
  const rawLabels = instance.labels && instance.labels.length ? instance.labels : ['step-0'];
  const pacing = SLIDE_PACING[slideId] || {};
  const validStops = (pacing.stops || rawLabels).filter((lbl) => rawLabels.includes(lbl));
  const labels = validStops.length ? validStops : [rawLabels[rawLabels.length - 1]];
  const autoPlayFrom =
    pacing.autoPlayFrom && rawLabels.includes(pacing.autoPlayFrom) && pacing.autoPlayFrom !== labels[0]
      ? pacing.autoPlayFrom
      : null;
  const autoPlayDuration = pacing.autoPlayDuration ?? 0.9;

  instance.timeline.seek(autoPlayFrom || labels[0], false);

  return {
    id: slideId,
    title: slideDef.title || slideId,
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

// 跨頁無縫轉場狀態追蹤（供連點防呆即時清理）
let activeTransition = null;

const POS_STORAGE_KEY = 'yz_ch12_deck_position';

function savePosition(slideIdx, stepIdx) {
  try {
    sessionStorage.setItem(POS_STORAGE_KEY, JSON.stringify({ slideIdx, stepIdx }));
  } catch {
    // 離線或無痕模式忽略 storage 限制
  }
  try {
    const nextHash = `#s=${slideIdx + 1}&p=${stepIdx}`;
    if (window.location.hash !== nextHash) {
      history.replaceState(null, '', nextHash);
    }
  } catch {
    // file:// 協定部分瀏覽器可能限制 replaceState，不影響播放
  }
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
  } catch {
    // ignore
  }
  return { slideIdx: 0, stepIdx: 0 };
}

function showToast(message) {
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
  }, 2200);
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
      .then(() => showToast('已進入全螢幕簡報模式（按 Alt+Shift+F 或 Esc 退出 · 按 Tab 預覽全頁）'))
      .catch(() => showToast('請按瀏覽器全螢幕快捷鍵（Mac: Ctrl+Cmd+F / Win: F11）'));
  } else {
    const exit = document.exitFullscreen
      ? document.exitFullscreen()
      : document.webkitExitFullscreen?.();
    Promise.resolve(exit).catch(() => {});
  }
}

function handleFullscreenChange() {
  const active = isFullscreenActive();
  document.body.classList.toggle('is-fullscreen', active);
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

/**
 * Tab 鍵全頁縮圖預覽與快速跳頁面板（Live SVG 縮圖快照）
 */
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
        <span>投影片總覽（共 ${mountedSlides.length} 頁）</span>
      </div>
      <div class="slide-overview-hints">
        <span><kbd>←</kbd><kbd>→</kbd><kbd>↑</kbd><kbd>↓</kbd> 選擇</span>
        <span><kbd>Enter</kbd> 或點選跳頁</span>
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

    // 暫時將未播放頁推進到最終定格拍出完整縮圖後還原，確保每張縮圖都有豐富內容
    const origTime = slide.timeline.time();
    const lastLabel = slide.labels[slide.labels.length - 1];
    if (idx !== currentSlideIdx && lastLabel) {
      slide.timeline.seek(lastLabel, false);
    }
    const svgEl = slide.container.querySelector('svg.slide-svg');
    if (svgEl) {
      const clone = svgEl.cloneNode(true);
      clone.removeAttribute('id');
      clone.querySelectorAll('[id]').forEach((node) => {
        const oldId = node.getAttribute('id');
        const newId = `thumb-${idx}-${oldId}`;
        node.setAttribute('id', newId);
        // 同步修正 clip-path url(#...) 參照避免與主舞台衝突
        clone.querySelectorAll(`[clip-path="url(#${oldId})"]`).forEach((ref) => {
          ref.setAttribute('clip-path', `url(#${newId})`);
        });
      });
      preview.appendChild(clone);
    }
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

function isCurrentStepVideo() {
  const slide = mountedSlides[currentSlideIdx];
  if (!slide || !slide.videoStepLabel) return false;
  return slide.labels[currentStepIdx] === slide.videoStepLabel;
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

function findPrimaryRect(el) {
  if (el.tagName?.toLowerCase() === 'rect') return el;
  return el.querySelector('rect[data-morph-rect="true"]') || el.querySelector('rect');
}

function getRectVisualStyle(rectEl) {
  const cs = getComputedStyle(rectEl);
  const rx = Number(rectEl.getAttribute('rx')) || 0;
  const sw = Number(rectEl.getAttribute('stroke-width')) || parseFloat(cs.strokeWidth) || 0;
  return {
    fill: rectEl.getAttribute('fill') || cs.fill || 'none',
    stroke: rectEl.getAttribute('stroke') || cs.stroke || 'none',
    strokeWidth: sw,
    rx,
  };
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
    gsap.set(s.container, { clearProps: 'x,opacity' });
    const il = s.container.querySelector('.interactive-layer');
    if (il) gsap.set(il, { clearProps: 'opacity' });
  }
  if (targetSlide && targetLabel) {
    gsap.killTweensOf(targetSlide.timeline);
    targetSlide.timeline.seek(targetLabel, false);
    targetSlide.container.classList.add('is-active');
  }
  activeTransition = null;
}

/**
 * 真無縫無限畫布運鏡（Full-Stage Continuous Camera Pan + Shared-Element Magic Move）
 * - 一般頁切換：舊畫面整張平推完全移出螢幕（0 → -1920），新畫面緊貼邊緣滑入（+1920 → 0），
 *   點狀白板底紋以 1:1 物理距離（1904px）同步捲動，共享主角於鏡頭層無縫變形接棒。
 * - 從影片離場（leavingVideo = true）：保持劇院影片畫框完整隨舊頁整幅滑出螢幕左側，
 *   同時新頁自右側滑入，零閃回、與全場水平長鏡頭運鏡 100% 一致！
 */
function runSeamlessSlideTransition(
  prevSlide,
  targetSlide,
  targetLabel,
  direction,
  shouldAutoPlay,
  leavingVideo,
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
  gsap.set(prevSlide.container, { x: 0, opacity: 1 });
  gsap.set(targetSlide.container, { x: 0, opacity: 1 });

  // 若正從全螢幕劇院影片直接左推離場，不抓底層被蓋住的卡片做 morph，讓影片框乾淨整幅推走！
  const matchedPairs = [];
  if (!leavingVideo) {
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
          type: toEl.dataset.morphType || fromEl.dataset.morphType || 'shape',
          fromEl,
          toEl,
          fromBox: getStageBox(fromEl),
          toBox: getStageBox(toEl),
        });
      }
    });
  }

  const panDuration = 0.82;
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
      gsap.set([prevSlide.container, targetSlide.container], { clearProps: 'x,opacity' });
      const prevIlDone = prevSlide.container.querySelector('.interactive-layer');
      if (prevIlDone) gsap.set(prevIlDone, { clearProps: 'opacity' });
      const targetIlDone = targetSlide.container.querySelector('.interactive-layer');
      if (targetIlDone) gsap.set(targetIlDone, { clearProps: 'opacity' });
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

  // 1. 整片視窗的點狀白板背景與畫面 1:1 物理同步捲動（無黑邊、全螢幕滿版無限白板）
  const bgDelta = direction > 0 ? -PAN_BG_DISTANCE : PAN_BG_DISTANCE;
  transTl.to(
    bgPanState,
    {
      x: bgPanState.x + bgDelta,
      duration: panDuration,
      ease: panEase,
      onUpdate: applyViewportGrid,
    },
    0,
  );

  // 2. 共享元件於鏡頭層跨場景無縫變形
  matchedPairs.forEach(({ type, fromEl, toEl, fromBox, toBox }) => {
    hiddenEls.push({ el: fromEl, prevVis: fromEl.style.visibility });
    hiddenEls.push({ el: toEl, prevVis: toEl.style.visibility });
    fromEl.style.visibility = 'hidden';
    toEl.style.visibility = 'hidden';

    if (type === 'group') {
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
      return;
    }

    const fromRectEl = findPrimaryRect(fromEl);
    const toRectEl = findPrimaryRect(toEl);
    if (!fromRectEl || !toRectEl) return;

    const fromRectBox = getStageBox(fromRectEl);
    const toRectBox = getStageBox(toRectEl);
    const fromStyle = getRectVisualStyle(fromRectEl);
    const toStyle = getRectVisualStyle(toRectEl);

    const proxy = document.createElementNS(SVG_NS, 'rect');
    proxy.setAttribute('x', String(fromRectBox.x));
    proxy.setAttribute('y', String(fromRectBox.y));
    proxy.setAttribute('width', String(fromRectBox.width));
    proxy.setAttribute('height', String(fromRectBox.height));
    proxy.setAttribute('rx', String(fromStyle.rx));
    proxy.setAttribute('ry', String(fromStyle.rx));
    proxy.setAttribute('fill', fromStyle.fill);
    proxy.setAttribute('stroke', fromStyle.stroke);
    proxy.setAttribute('stroke-width', String(fromStyle.strokeWidth));
    morphOverlay.appendChild(proxy);

    const stripOuterRects = (cloneRoot) => {
      const marked = cloneRoot.querySelectorAll(
        'rect[data-morph-rect="true"], rect[data-morph-shadow="true"]',
      );
      if (marked.length > 0) {
        marked.forEach((r) => {
          r.setAttribute('fill', 'none');
          r.setAttribute('stroke', 'none');
        });
      } else {
        const firstRect = cloneRoot.querySelector('rect');
        if (firstRect) {
          firstRect.setAttribute('fill', 'none');
          firstRect.setAttribute('stroke', 'none');
        }
      }
    };

    const fromClone = fromEl.cloneNode(true);
    fromClone.style.visibility = 'visible';
    fromClone.removeAttribute('id');
    stripOuterRects(fromClone);
    morphOverlay.appendChild(fromClone);

    const toClone = toEl.cloneNode(true);
    toClone.style.visibility = 'visible';
    toClone.removeAttribute('id');
    stripOuterRects(toClone);
    gsap.set(toClone, { opacity: 0 });
    morphOverlay.appendChild(toClone);

    transTl.to(fromClone, { opacity: 0, duration: 0.2, ease: 'power1.out' }, 0);
    transTl.to(
      proxy,
      {
        attr: {
          x: toRectBox.x,
          y: toRectBox.y,
          width: toRectBox.width,
          height: toRectBox.height,
          rx: toStyle.rx,
          ry: toStyle.rx,
          'stroke-width': toStyle.strokeWidth,
        },
        fill: toStyle.fill,
        stroke: toStyle.stroke,
        duration: panDuration,
        ease: panEase,
      },
      0,
    );
    transTl.to(toClone, { opacity: 1, duration: 0.24, ease: 'power2.out' }, panDuration - 0.24);
  });

  // 3. 整張畫面物理移出／移入螢幕（±1920px 全幅平推）
  const fullShift = direction > 0 ? STAGE_WIDTH : -STAGE_WIDTH;
  const prevIl = prevSlide.container.querySelector('.interactive-layer');
  if (prevIl && !leavingVideo) {
    transTl.to(prevIl, { opacity: 0, duration: 0.16, ease: 'power1.out' }, 0);
  }

  transTl.to(
    prevSlide.container,
    {
      x: -fullShift,
      duration: panDuration,
      ease: panEase,
    },
    0,
  );
  transTl.to(
    prevSlide.container,
    {
      opacity: leavingVideo ? 0.6 : 0.35,
      duration: 0.35,
      ease: 'power1.in',
    },
    panDuration - 0.35,
  );

  const targetIl = targetSlide.container.querySelector('.interactive-layer');
  if (targetIl && !targetIl.dataset.videoLayer) {
    gsap.set(targetIl, { opacity: 0 });
  }

  transTl.fromTo(
    targetSlide.container,
    { x: fullShift, opacity: 0.78 },
    {
      x: 0,
      opacity: 1,
      duration: panDuration,
      ease: panEase,
    },
    0,
  );

  if (targetIl && !targetIl.dataset.videoLayer) {
    transTl.to(targetIl, { opacity: 1, duration: 0.22, ease: 'power2.out' }, panDuration - 0.2);
  }

  activeTransition = { tl: transTl, hiddenEls, prevSlide, targetSlide, targetLabel };
}

function showSlide(slideIdx, stepIdx = 0, { instant = false, autoPlay = false } = {}) {
  if (slideIdx < 0 || slideIdx >= mountedSlides.length) return false;
  const target = mountedSlides[slideIdx];
  const clampedStep = Math.max(0, Math.min(stepIdx, target.labels.length - 1));
  const targetLabel = target.labels[clampedStep];

  const prevSlideIdx = currentSlideIdx;
  const prevStepIdx = currentStepIdx;
  const switchingSlide = slideIdx !== prevSlideIdx;

  clearActiveTransition();

  if (switchingSlide) {
    const prev = mountedSlides[prevSlideIdx];
    const prevLabel = prev?.labels[prevStepIdx];
    const leavingVideo = Boolean(prev && prev.videoStepLabel && prevLabel === prev.videoStepLabel);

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
      runSeamlessSlideTransition(prev, target, targetLabel, direction, shouldAutoPlay, leavingVideo);
    }

    updateHud();
    return true;
  }

  // 同頁內 step 切換（含進入 / 退出劇院影片步）
  target.container.classList.add('is-active');
  const prevLabel = target.labels[prevStepIdx];
  if (target.videoStepLabel && prevLabel === target.videoStepLabel && targetLabel !== target.videoStepLabel) {
    target.onSlideLeave();
  }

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
    const isEnteringVideo = Boolean(target.videoStepLabel && targetLabel === target.videoStepLabel);
    target.timeline.tweenTo(targetLabel, {
      duration: isEnteringVideo ? 0.65 : 0.6,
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
    // 往回翻頁時，若上一頁最後一步是影片，先落在該頁內容頁（避免一倒退就突兀播影片）
    let targetStep = prevSlide.labels.length - 1;
    if (
      prevSlide.videoStepLabel &&
      prevSlide.labels[targetStep] === prevSlide.videoStepLabel &&
      targetStep > 0
    ) {
      targetStep -= 1;
    }
    return showSlide(currentSlideIdx - 1, targetStep);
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

// 供 Playwright 視覺 QA 腳本與講者備忘錄精準控制
const deckApi = {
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
  openSpeakerNotes: () => speakerNotes?.openOrFocus(),
};

speakerNotes = createSpeakerNotesController(deckApi);
window.__DECK__ = deckApi;

window.addEventListener('keydown', (e) => {
  // Tab 鍵切換全頁縮圖預覽面板
  if (e.code === 'Tab') {
    e.preventDefault();
    toggleOverview();
    return;
  }

  // 當全頁預覽面板開啟時，專心處理鍵盤導覽與跳頁
  if (overviewOpen) {
    const grid = overviewEl?.querySelector('#slide-overview-grid');
    const cols = grid ? Math.max(1, Math.floor((grid.clientWidth - 64) / 322)) : 4;
    if (e.code === 'Escape') {
      e.preventDefault();
      closeOverview();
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

  const onVideo = isCurrentStepVideo();

  // 在影片放映步時：方向鍵／翻頁鍵永遠生效（按右直接離開影片進下一頁、按左縮回該頁），空白鍵切換播放/暫停！
  if (onVideo) {
    if (e.code === 'ArrowRight' || e.code === 'PageDown') {
      e.preventDefault();
      next();
      return;
    }
    if (e.code === 'ArrowLeft' || e.code === 'PageUp') {
      e.preventDefault();
      prev();
      return;
    }
    if (e.code === 'Space') {
      e.preventDefault();
      mountedSlides[currentSlideIdx]?.toggleVideoPlay?.();
      return;
    }
  }

  if (isInteractiveTarget(e.target)) return;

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
  } else if (e.altKey && e.shiftKey && e.code === 'KeyF') {
    e.preventDefault();
    toggleFullscreen();
  } else if (e.key === 'n' || e.key === 'N') {
    e.preventDefault();
    speakerNotes.openOrFocus();
  } else if (e.key === 'r' || e.key === 'R') {
    mountedSlides[currentSlideIdx]?.reset();
  }
});

// 手機／平板／滑鼠友善導航：點螢幕右半部進下一個、點左半部回上一個（避開互動元件與影片控制列）
let touchStartX = 0;
let touchStartY = 0;
let suppressClickUntil = 0;

viewportEl?.addEventListener(
  'touchstart',
  (e) => {
    if (e.touches.length !== 1) return;
    if (e.target instanceof Element && e.target.closest('input[type="range"]')) return;
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  },
  { passive: true },
);

viewportEl?.addEventListener(
  'touchend',
  (e) => {
    if (e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    // 水平滑動達 48px 且明顯大於垂直位移：左滑進下一個、右滑回上一個（即使在影片上滑動也能換頁）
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
  if (e.clientX >= vw / 2) {
    next();
  } else {
    prev();
  }
});

// 初始化：還原上次頁碼（避免熱重載或閒置後跳回第 1 頁；首次開啟落在第 1 頁）
if (mountedSlides.length > 0) {
  const saved = loadSavedPosition();
  if (saved.slideIdx === 0 && saved.stepIdx === 0) {
    showSlide(0, 0, { autoPlay: true });
  } else {
    showSlide(saved.slideIdx, saved.stepIdx, { instant: true });
  }
}
