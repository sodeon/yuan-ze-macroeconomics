import gsap from 'gsap';
import {
  THEME,
  createArrowPath,
  createBrandDots,
  createPillTag,
  createStageSvg,
  createSvgEl,
  prepareDrawPath,
} from '../components.js';

// 三堂 50 分鐘課程主軸（後續可依討論微調順序與細目）
const SESSION_CARDS = [
  {
    id: 'session-1',
    slot: '第 1 節 · 50 min',
    title: '高資產客戶管理',
    tag: '私人銀行視角 · 資產配置與總經週期',
    era: '模組一 · 財富管理實務',
    color: THEME.blue,
    cx: 384,
    cardX: 132,
  },
  {
    id: 'session-2',
    slot: '第 2 節 · 50 min',
    title: '貧富差距與分配',
    tag: 'r > g、K 型復甦與所得分配結構',
    era: '模組二 · 總體結構觀察',
    color: THEME.red,
    cx: 960,
    cardX: 708,
  },
  {
    id: 'session-3',
    slot: '第 3 節 · 50 min',
    title: 'AI 如何影響經濟',
    tag: '生產力躍升、勞動替代與資本回報',
    era: '模組三 · 科技與成長動能',
    color: THEME.green,
    cx: 1536,
    cardX: 1284,
  },
];

export default {
  id: 'slide-01',
  title: '封面：元智大學大二上總體經濟學（3 × 50 分鐘）',
  notes: {
    'step-0':
      '各位元智大學的同學大家好！今天這三堂課共 150 分鐘，我們要從總體經濟學的視角，連結金融實務與當代最關鍵的三個議題：高資產客戶管理、貧富差距，以及 AI 如何重塑經濟結構。',
    'step-1':
      '這三堂 50 分鐘的節奏如時間軸所示：第一節從高資產客戶管理切入資金流向，第二節探討貧富差距背後的總體機制，第三節剖析 AI 對生產力、就業與財富分配的深層影響。',
  },
  mount(container) {
    const svg = createStageSvg('svg-slide-01');
    container.appendChild(svg);

    // 左上四色識別點（跨頁無縫滑移至 Slide 02 左下角）
    const brandDots = createBrandDots(svg, { id: 'slide01-dots', x: 142, y: 136, r: 9, gap: 28 });
    brandDots.setAttribute('data-morph-id', 'brand-dots');
    brandDots.setAttribute('data-morph-type', 'group');

    // 頂部標題群組（Step 0 乾淨聚焦）
    const heroGroup = createSvgEl('g', { id: 'slide01-header' });
    svg.appendChild(heroGroup);

    const eyebrow = createSvgEl('text', {
      x: 264,
      y: 136,
      fill: THEME.blue,
      'font-family': THEME.fontFamily,
      'font-size': 25,
      'font-weight': 700,
      'letter-spacing': '0.06em',
      'dominant-baseline': 'central',
    });
    eyebrow.textContent = '元智大學 · 大二上總體經濟學（3 × 50 分鐘）';

    const title = createSvgEl('text', {
      x: 132,
      y: 238,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 76,
      'font-weight': 800,
    });
    title.textContent = '財富、分配與 AI 時代的總體經濟';

    const subtitle1 = createSvgEl('text', {
      x: 132,
      y: 304,
      fill: THEME.gray,
      'font-family': THEME.fontFamily,
      'font-size': 30,
      'font-weight': 500,
    });
    subtitle1.textContent = '從高資產客戶管理與貧富差距，看懂 AI 如何重塑經濟結構';

    const subtitle2 = createSvgEl('text', {
      x: 132,
      y: 348,
      fill: THEME.gray,
      'font-family': THEME.fontFamily,
      'font-size': 28,
      'font-weight': 500,
    });
    subtitle2.textContent = '（課程骨架範本 — 實際章節與案例將依後續討論定稿）';

    const accentRule = createSvgEl('line', {
      x1: 132,
      y1: 386,
      x2: 392,
      y2: 386,
      stroke: THEME.ink,
      'stroke-width': THEME.strokeWidth,
      'stroke-linecap': 'round',
    });

    heroGroup.appendChild(eyebrow);
    heroGroup.appendChild(title);
    heroGroup.appendChild(subtitle1);
    heroGroup.appendChild(subtitle2);
    heroGroup.appendChild(accentRule);

    // 左下課程資訊膠囊
    const metaPill = createPillTag(svg, {
      id: 'slide01-meta-pill',
      x: 132,
      y: 912,
      text: '總體經濟學 Ch12 專題講座 · 150 分鐘（3 × 50 min）',
      variant: 'outline',
      fontSize: 22,
      height: 54,
      paddingX: 44,
    });
    metaPill.group.setAttribute('transform', `translate(${132 + metaPill.width / 2}, 912)`);

    // === 橫向三堂課時間軸區（Step 1 按一下展開）===
    const axisY = 524;
    const timelineGroup = createSvgEl('g', { id: 'slide01-timeline' });
    svg.appendChild(timelineGroup);

    const spine = createArrowPath(timelineGroup, {
      id: 'slide01-spine',
      d: `M 140 ${axisY} L 1776 ${axisY}`,
      headPoints: `1758,${axisY - 12} 1778,${axisY} 1758,${axisY + 12}`,
      stroke: THEME.ink,
    });
    const spineShaft = prepareDrawPath(spine.shaft);
    const spineHead = prepareDrawPath(spine.head);

    const breaksGroup = createSvgEl('g', { id: 'slide01-breaks' });
    timelineGroup.appendChild(breaksGroup);

    createPillTag(breaksGroup, {
      id: 'slide01-break-1',
      x: 672,
      y: axisY - 46,
      text: '課間 10 分鐘',
      variant: 'outline',
      fontSize: 18,
      height: 38,
      paddingX: 30,
    });
    createPillTag(breaksGroup, {
      id: 'slide01-break-2',
      x: 1248,
      y: axisY - 46,
      text: '課間 10 分鐘',
      variant: 'outline',
      fontSize: 18,
      height: 38,
      paddingX: 30,
    });

    const cardW = 504;
    const cardH = 226;
    const cardY = 592;

    const nodeEls = SESSION_CARDS.map((item) => {
      const g = createSvgEl('g', { id: `slide01-${item.id}` });
      timelineGroup.appendChild(g);

      const slotLabel = createSvgEl('text', {
        x: item.cx,
        y: axisY - 36,
        fill: item.color,
        'font-family': THEME.fontFamily,
        'font-size': 30,
        'font-weight': 800,
        'text-anchor': 'middle',
      });
      slotLabel.textContent = item.slot;

      const dotOuter = createSvgEl('circle', {
        cx: item.cx,
        cy: axisY,
        r: 16,
        fill: THEME.bgPaper,
        stroke: item.color,
        'stroke-width': 4,
      });
      const dotInner = createSvgEl('circle', {
        cx: item.cx,
        cy: axisY,
        r: 7,
        fill: item.color,
      });

      const stem = createSvgEl('line', {
        x1: item.cx,
        y1: axisY + 16,
        x2: item.cx,
        y2: cardY,
        stroke: item.color,
        'stroke-width': THEME.strokeWidth,
      });

      const shadow = createSvgEl('rect', {
        x: item.cardX + 7,
        y: cardY + 7,
        width: cardW,
        height: cardH,
        rx: 24,
        fill: THEME.ink,
        opacity: 0.14,
      });

      const rect = createSvgEl('rect', {
        x: item.cardX,
        y: cardY,
        width: cardW,
        height: cardH,
        rx: 24,
        fill: item.color,
        stroke: THEME.ink,
        'stroke-width': THEME.strokeWidth,
      });

      const eraTxt = createSvgEl('text', {
        x: item.cardX + 30,
        y: cardY + 48,
        fill: THEME.white,
        'font-family': THEME.fontFamily,
        'font-size': 20,
        'font-weight': 600,
        opacity: 0.9,
      });
      eraTxt.textContent = item.era;

      const nameTxt = createSvgEl('text', {
        x: item.cardX + 30,
        y: cardY + 114,
        fill: THEME.white,
        'font-family': THEME.fontFamily,
        'font-size': 42,
        'font-weight': 800,
      });
      nameTxt.textContent = item.title;

      const divLine = createSvgEl('line', {
        x1: item.cardX + 30,
        y1: cardY + 144,
        x2: item.cardX + cardW - 30,
        y2: cardY + 144,
        stroke: THEME.white,
        'stroke-width': 2,
        opacity: 0.35,
      });

      const tagTxt = createSvgEl('text', {
        x: item.cardX + 30,
        y: cardY + 188,
        fill: THEME.white,
        'font-family': THEME.fontFamily,
        'font-size': 22,
        'font-weight': 700,
      });
      tagTxt.textContent = item.tag;

      g.appendChild(slotLabel);
      g.appendChild(stem);
      g.appendChild(dotOuter);
      g.appendChild(dotInner);
      g.appendChild(shadow);
      g.appendChild(rect);
      g.appendChild(eraTxt);
      g.appendChild(nameTxt);
      g.appendChild(divLine);
      g.appendChild(tagTxt);

      return g;
    });

    gsap.set(timelineGroup, { autoAlpha: 0 });
    gsap.set(breaksGroup, { autoAlpha: 0 });
    gsap.set(nodeEls, { autoAlpha: 0, y: 26 });

    const tl = gsap.timeline({ paused: true });
    tl.addLabel('step-0', 0);

    tl.to(timelineGroup, { autoAlpha: 1, duration: 0.04 })
      .to(spineShaft.pathEl, { strokeDashoffset: 0, duration: 0.55, ease: 'power2.inOut' })
      .to(spineHead.pathEl, { strokeDashoffset: 0, duration: 0.16, ease: 'power2.out' }, '-=0.1')
      .to(breaksGroup, { autoAlpha: 1, duration: 0.3, ease: 'power2.out' }, '-=0.35')
      .to(
        nodeEls,
        { autoAlpha: 1, y: 0, duration: 0.42, stagger: 0.18, ease: 'back.out(1.25)' },
        '-=0.38',
      )
      .addLabel('step-1');

    return {
      timeline: tl,
      labels: ['step-0', 'step-1'],
    };
  },
};
