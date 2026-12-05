import gsap from 'gsap';
import {
  THEME,
  addTextLines,
  createArrowPath,
  createBrandDots,
  createCardShell,
  createPortraitCard,
  createRoughHighlight,
  createSlideHeader,
  createStageSvg,
  createSvgEl,
  prepareDrawPath,
} from '../components.js';

const TIMELINE_NODES = [
  {
    id: 'y2026',
    year: '2026（現在）',
    label: '元智大二',
    lines: ['前沿算力十年成長千萬倍', 'AI 已獨立寫碼與解數學'],
    color: THEME.ink,
    bg: THEME.white,
    x: 132,
  },
  {
    id: 'y2028',
    year: '2028（+2 年）',
    label: '你們畢業求職',
    lines: ['正中 1~5 年 AGI 視窗！', '初階白領職務全面改寫'],
    color: THEME.red,
    bg: THEME.redSoft,
    x: 560,
    highlight: true,
  },
  {
    id: 'y2030',
    year: '2029–2031（+3~5 年）',
    label: 'AGI 臨界視窗',
    lines: ['照標準流程答題的', '「執行溢價」趨近於零'],
    color: THEME.blue,
    bg: THEME.blueSoft,
    x: 988,
  },
  {
    id: 'taste',
    year: '唯一長青護城河',
    label: 'Taste（品味）',
    lines: ['判斷「什麼問題值得問、', '什麼突破才算真有價值」'],
    color: THEME.green,
    bg: THEME.greenSoft,
    x: 1416,
  },
];

export default {
  id: 'slide-02',
  title: '開場警鐘：Jascha Stanford 演講 — 1~5 年內 AGI，AI 只缺 Taste',
  notes: {
    'step-0':
      '我們用生成式 AI 擴散模型（Diffusion Model）奠基者 Jascha Sohl-Dickstein 在 Stanford 的演講開場：他說除了研究品味（Taste）還不夠，AI 幾乎其他所有事都做得很好了，而 AGI 很可能在 1 到 5 年內發生。',
    'step-1':
      '各位現在大二，2 年後（2028）畢業，剛好落在 1~5 年 AGI 視窗的正中央！Jascha 點出年輕人最大的認知失調：嘴上真誠相信 3 年內 AGI 會來，下一秒卻規劃一條 10 年的傳統安全路線，彷彿世界都不會變。',
    'step-2':
      'AI 擅長把已經出好的考卷答到 95 分，卻不知道哪張考卷值得出。Jascha 給年輕人的三條忠告：別押在下一代模型一行 Prompt 就能秒殺的題目、立刻把 AI 融入每日工作流、而且絕不外包核心思考（Writing is thinking）！',
  },
  mount(container) {
    const svg = createStageSvg('svg-slide-02');
    container.appendChild(svg);

    // 頁首
    createSlideHeader(svg, {
      id: 'slide02-header',
      eyebrow: '01 開場警鐘 · Part A 開場引爆',
      eyebrowVariant: 'red',
      title: 'Jascha 的 Stanford 警鐘：除了「Taste」，AI 其它都做得很好了',
      subtitle: '當生成式 AI 先驅把 AGI 預測壓縮到「1 到 5 年內」，元智大二生剛好站在時代交會的正中央',
      timeTag: 'Slide 02 · 預估 5 min',
      titleSize: 46,
    });

    // 深色主引言英雄卡（含 Jascha 肖像）
    const quoteGroup = createPortraitCard(svg, svg, {
      id: 'slide02-jascha-quote',
      x: 132,
      y: 282,
      width: 1656,
      height: 196,
      imageHref: './images/people/jascha-sohl-dickstein.jpg',
      name: '「除了研究品味（Taste）還不夠，AI 幾乎其他所有事都已經做得很好了——而 AGI 很可能在 1 到 5 年內發生。」',
      roleLines: [
        '他點破年輕世代最大的認知失調：嘴上真誠地說「我相信 AGI 3 年內會來」，下一秒卻認真規劃一條 10 年傳統安全路線，彷彿世界都不會變。',
        '— Jascha Sohl-Dickstein｜Anthropic 研究科學家、Diffusion Model 共同開創者（Stanford 演講）',
      ],
      accent: THEME.green,
      dark: true,
      avatarRadius: 58,
    });

    // === 中央水平時間軸與 4 節點（Step 1） ===
    const tlGroup = createSvgEl('g', { id: 'slide02-timeline' });
    svg.appendChild(tlGroup);

    const axisY = 536;
    const spine = createArrowPath(tlGroup, {
      id: 'slide02-axis',
      d: `M 160 ${axisY} L 1764 ${axisY}`,
      headPoints: `1746,${axisY - 11} 1766,${axisY} 1746,${axisY + 11}`,
      stroke: THEME.ink,
    });
    const spineShaft = prepareDrawPath(spine.shaft);
    const spineHead = prepareDrawPath(spine.head);

    const cardW = 372;
    const cardH = 204;
    const cardY = 584;

    const nodeCards = TIMELINE_NODES.map((n) => {
      const cx = n.x + cardW / 2;
      const g = createSvgEl('g', { id: `slide02-node-${n.id}` });
      tlGroup.appendChild(g);

      g.appendChild(
        createSvgEl('line', {
          x1: cx,
          y1: axisY + 12,
          x2: cx,
          y2: cardY,
          stroke: n.color,
          'stroke-width': 3.5,
        }),
      );
      g.appendChild(
        createSvgEl('circle', {
          cx,
          cy: axisY,
          r: 13,
          fill: THEME.bgPaper,
          stroke: n.color,
          'stroke-width': 4,
        }),
      );
      g.appendChild(
        createSvgEl('circle', {
          cx,
          cy: axisY,
          r: 5.5,
          fill: n.color,
        }),
      );

      createCardShell(g, {
        id: `slide02-card-${n.id}`,
        x: n.x,
        y: cardY,
        width: cardW,
        height: cardH,
        rx: 20,
        fill: n.bg,
        stroke: n.color,
        strokeWidth: n.highlight ? 4.5 : 3,
      });

      const yr = createSvgEl('text', {
        x: cx,
        y: cardY + 42,
        fill: n.color,
        'font-family': THEME.fontFamily,
        'font-size': 21,
        'font-weight': 800,
        'text-anchor': 'middle',
      });
      yr.textContent = n.year;
      g.appendChild(yr);

      const lbl = createSvgEl('text', {
        x: cx,
        y: cardY + 90,
        fill: THEME.ink,
        'font-family': THEME.fontFamily,
        'font-size': 32,
        'font-weight': 800,
        'text-anchor': 'middle',
      });
      lbl.textContent = n.label;
      g.appendChild(lbl);

      addTextLines(g, {
        x: cx,
        y: cardY + 136,
        lines: n.lines,
        fontSize: 21,
        lineHeight: 32,
        fill: n.highlight ? THEME.red : THEME.gray,
        fontWeight: n.highlight ? 700 : 600,
        anchor: 'middle',
      });

      return g;
    });

    // 手繪紅框強調 2028 畢業節點
    const rough2028 = createRoughHighlight(svg, tlGroup, {
      id: 'slide02-rough-2028',
      type: 'ellipse',
      x: 560 + cardW / 2,
      y: cardY + cardH / 2,
      width: cardW + 30,
      height: cardH + 28,
      stroke: THEME.red,
      roughness: 1.5,
      seed: 28,
    });

    // === 底部行動準則橫幅（Step 2） ===
    const adviceGroup = createSvgEl('g', { id: 'slide02-advice' });
    svg.appendChild(adviceGroup);

    adviceGroup.appendChild(
      createSvgEl('rect', {
        x: 132,
        y: 822,
        width: 1656,
        height: 92,
        rx: 18,
        fill: THEME.greenSoft,
        stroke: THEME.green,
        'stroke-width': 3,
      }),
    );

    const adviceTxt = createSvgEl('text', {
      x: 960,
      y: 868,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 25,
      'font-weight': 700,
      'text-anchor': 'middle',
      'dominant-baseline': 'central',
    });
    adviceTxt.textContent = 'Jascha 三條忠告：① 別押在下一代模型一行 Prompt 能秒殺的題目　② 立刻把 AI 融入日常　③ 絕不外包核心思考（Writing is thinking）';
    adviceGroup.appendChild(adviceTxt);

    // 左下識別點（承接 Magic Move）
    const brandDots = createBrandDots(svg, { id: 'slide02-dots', x: 142, y: 952, r: 7, gap: 22 });
    brandDots.setAttribute('data-morph-id', 'brand-dots');
    brandDots.setAttribute('data-morph-type', 'group');

    // === 動畫設定 ===
    gsap.set(nodeCards, { autoAlpha: 0, y: 24 });
    gsap.set(rough2028, { autoAlpha: 0 });
    gsap.set(adviceGroup, { autoAlpha: 0, y: 18 });

    const tl = gsap.timeline({ paused: true });
    tl.addLabel('step-0', 0);

    tl.to(spineShaft.pathEl, { strokeDashoffset: 0, duration: 0.45, ease: 'power2.inOut' })
      .to(spineHead.pathEl, { strokeDashoffset: 0, duration: 0.14 }, '-=0.08')
      .to(nodeCards.slice(0, 3), { autoAlpha: 1, y: 0, duration: 0.34, stagger: 0.12, ease: 'back.out(1.2)' }, '-=0.25')
      .to(rough2028, { autoAlpha: 1, duration: 0.28, ease: 'power2.out' })
      .addLabel('step-1');

    tl.to(nodeCards[3], { autoAlpha: 1, y: 0, duration: 0.36, ease: 'back.out(1.3)' })
      .to(adviceGroup, { autoAlpha: 1, y: 0, duration: 0.35, ease: 'power2.out' }, '-=0.14')
      .addLabel('step-2');

    return {
      timeline: tl,
      labels: ['step-0', 'step-1', 'step-2'],
    };
  },
};
