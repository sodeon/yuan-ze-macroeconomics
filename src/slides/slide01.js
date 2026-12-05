import gsap from 'gsap';
import {
  THEME,
  addTextLines,
  createBrandDots,
  createCardShell,
  createPillTag,
  createRoughHighlight,
  createStageSvg,
  createSvgEl,
} from '../components.js';

const ROADMAP = [
  {
    id: 'part-a',
    title: '開場引爆 · 11m',
    color: THEME.ink,
    bg: THEME.bgPaper,
    lines: ['• Jascha：1~5 年 AGI & Taste', '• 寫程式第一個被革掉', '• 大神從看 Code 到不看 Code'],
    x: 132,
    y: 320,
  },
  {
    id: 'part-b',
    title: '第一層｜取代既有 · 12m',
    color: THEME.red,
    bg: THEME.redSoft,
    lines: ['• SF Fed × Indeed K 型分化', '• 職涯階梯斷裂 × 矽谷自我蒸餾', '• 台灣金融業 20 年雙軸圖'],
    x: 560,
    y: 320,
  },
  {
    id: 'part-c',
    title: '第二層｜抹平門檻 · 14m',
    color: THEME.blue,
    bg: THEME.blueSoft,
    lines: ['• Security 經濟不等式崩塌', '• Live 互動認知成本滑桿', '• PLTR / APP / DUOL / Lovable'],
    x: 132,
    y: 570,
  },
  {
    id: 'part-d',
    title: '第三層｜全新 Frontier · 13m',
    color: THEME.green,
    bg: THEME.greenSoft,
    lines: ['• 科研閉環 × 台灣人口懸崖', '• A2A 寇斯奇點（Stripe / Cursor）', '• 台積電 × AI 用電 × GDP 分配'],
    x: 560,
    y: 570,
  },
];

const TW_EXPORTS = [
  { year: '2022', usd: 647, share: '13.5%', color: THEME.blue, opacity: 0.42 },
  { year: '2023', usd: 834, share: '19.3%', color: THEME.blue, opacity: 0.6 },
  { year: '2024', usd: 1325, share: '27.9%', color: THEME.blue, opacity: 0.82 },
  { year: '2025', usd: 2512, share: '39.2%', color: THEME.red, opacity: 1 },
];

export default {
  id: 'slide-01',
  title: '開場：AI 如何影響未來經濟（50 分鐘三層路線圖 × 台灣出口實證）',
  notes: {
    'step-0':
      '各位元智大學的同學大家好！今天這 50 分鐘我們不講空泛的科技口號，而是用總體經濟學的三個層次，拆解 AI 如何改寫工作、商業成本門檻與全新經濟物種。',
    'step-1':
      '這四個區塊是今天 50 分鐘的完整路線圖：從 1~5 年 AGI 警鐘切入，接著看第一層存量替代、第二層成本牆倒塌與四大上市公司案例，最後進入 2026 最前沿的三大 Frontier。',
    'step-2':
      '為什麼台灣的大二總經學生非懂不可？直接看右邊財政部官方統計：台灣資通與視聽產品（AI 伺服器為主）出口 4 年內從 647 億美元暴衝到 2,512 億美元，2025 年占比高達 39.2%、首度超越電子零組件躍居台灣第一大出口！AI 正在直接改寫台灣 GDP 引擎 Y = C + I + G + (X − M)！',
  },
  mount(container) {
    const svg = createStageSvg('svg-slide-01');
    container.appendChild(svg);

    // 左上元智圓形校徽與三色識別點（封面頁放大呈現，切至第 2 頁 Magic Move 平滑縮至角落）
    const brandDots = createBrandDots(svg, { id: 'slide01-dots', x: 138, y: 132, r: 13, gap: 36 });
    brandDots.setAttribute('data-morph-id', 'brand-dots');
    brandDots.setAttribute('data-morph-type', 'group');

    // === 頁首 ===
    const headerGroup = createSvgEl('g', { id: 'slide01-header' });
    svg.appendChild(headerGroup);

    const eyebrow = createSvgEl('text', {
      x: 344,
      y: 132,
      fill: THEME.green,
      'font-family': THEME.fontFamily,
      'font-size': 24,
      'font-weight': 800,
      'dominant-baseline': 'central',
    });
    eyebrow.textContent = '元智大學大二上總體經濟學 Ch12 · AI 經濟專題（50 分鐘）';
    headerGroup.appendChild(eyebrow);

    const timePill = createPillTag(headerGroup, {
      id: 'slide01-time-pill',
      x: 1700,
      y: 126,
      text: 'Slide 01 · 預估 2 min',
      variant: 'outline',
      fontSize: 19,
      height: 42,
      paddingX: 34,
    });
    timePill.group.setAttribute('transform', `translate(${1788 - timePill.width / 2}, 126)`);

    const title = createSvgEl('text', {
      x: 132,
      y: 214,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 62,
      'font-weight': 800,
    });
    title.textContent = 'AI 如何影響未來經濟：一場 50 分鐘的三層拆解';
    headerGroup.appendChild(title);

    const subtitle = createSvgEl('text', {
      x: 132,
      y: 268,
      fill: THEME.gray,
      'font-family': THEME.fontFamily,
      'font-size': 27,
      'font-weight': 500,
    });
    subtitle.textContent = '從前沿科學家的 1~5 年警鐘出發，用台灣官方總經數據與上市公司股價，看懂 AI 重寫經濟的三個層次';
    headerGroup.appendChild(subtitle);

    // === 左側 2x2 路線圖卡片（Step 1） ===
    const roadmapGroup = createSvgEl('g', { id: 'slide01-roadmap' });
    svg.appendChild(roadmapGroup);

    const cardEls = ROADMAP.map((item) => {
      const { group } = createCardShell(roadmapGroup, {
        id: `slide01-card-${item.id}`,
        x: item.x,
        y: item.y,
        width: 404,
        height: 224,
        rx: 22,
        fill: item.bg,
        stroke: item.color,
        strokeWidth: 3,
        topBarColor: item.color,
      });

      const h = createSvgEl('text', {
        x: item.x + 26,
        y: item.y + 68,
        fill: item.color,
        'font-family': THEME.fontFamily,
        'font-size': 28,
        'font-weight': 800,
      });
      h.textContent = item.title;
      group.appendChild(h);

      addTextLines(group, {
        x: item.x + 26,
        y: item.y + 114,
        lines: item.lines,
        fontSize: 22,
        lineHeight: 36,
        fill: THEME.ink,
        fontWeight: 600,
      });

      return group;
    });

    // === 右側：財政部台灣 AI 出口 4 年暴衝圖（Step 2） ===
    const chartGroup = createSvgEl('g', { id: 'slide01-tw-export' });
    svg.appendChild(chartGroup);

    const cx = 1004;
    const cy = 320;
    const cw = 784;
    const ch = 474;

    createCardShell(chartGroup, {
      id: 'slide01-chart-box',
      x: cx,
      y: cy,
      width: cw,
      height: ch,
      rx: 24,
      fill: THEME.white,
      stroke: THEME.ink,
      strokeWidth: THEME.strokeWidth,
    });

    const chartTitle = createSvgEl('text', {
      x: cx + 32,
      y: cy + 52,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 28,
      'font-weight': 800,
    });
    chartTitle.textContent = '🇹🇼 為何台灣學生非懂不可？AI 出口暴衝';
    chartGroup.appendChild(chartTitle);

    const badge = createPillTag(chartGroup, {
      id: 'slide01-export-badge',
      x: cx + cw - 130,
      y: cy + 44,
      text: '占比 13.5% → 39.2%',
      variant: 'red',
      fontSize: 19,
      height: 40,
      paddingX: 28,
    });
    badge.group.setAttribute('transform', `translate(${cx + cw - 28 - badge.width / 2}, ${cy + 44})`);

    const chartSub = createSvgEl('text', {
      x: cx + 32,
      y: cy + 86,
      fill: THEME.gray,
      'font-family': THEME.fontFamily,
      'font-size': 20,
      'font-weight': 500,
    });
    chartSub.textContent = '財政部《海關進出口統計》：台灣「資通與視聽產品」出口金額（億美元）';
    chartGroup.appendChild(chartSub);

    // 座標底線與格線
    const baseY = cy + 356;
    const plotTop = cy + 128;
    const plotH = baseY - plotTop;
    const maxUsd = 2800;

    [0, 1000, 2000].forEach((val) => {
      const yy = baseY - (val / maxUsd) * plotH;
      chartGroup.appendChild(
        createSvgEl('line', {
          x1: cx + 88,
          y1: yy,
          x2: cx + cw - 36,
          y2: yy,
          stroke: val === 0 ? THEME.ink : THEME.dotColor,
          'stroke-width': val === 0 ? 3 : 2,
          ...(val === 0 ? {} : { 'stroke-dasharray': '8 8' }),
        }),
      );
      if (val > 0) {
        const yLbl = createSvgEl('text', {
          x: cx + 76,
          y: yy,
          fill: THEME.gray,
          'font-family': THEME.fontFamily,
          'font-size': 18,
          'font-weight': 600,
          'text-anchor': 'end',
          'dominant-baseline': 'central',
        });
        yLbl.textContent = `$${val}`;
        chartGroup.appendChild(yLbl);
      }
    });

    const barEls = [];
    const barLabelEls = [];
    TW_EXPORTS.forEach((d, idx) => {
      const bx = cx + 128 + idx * 158;
      const bw = 96;
      const bh = Math.round((d.usd / maxUsd) * plotH);
      const by = baseY - bh;

      const bar = createSvgEl('rect', {
        x: bx,
        y: by,
        width: bw,
        height: bh,
        rx: 10,
        fill: d.color,
        opacity: d.opacity,
        stroke: THEME.ink,
        'stroke-width': 2.5,
      });
      chartGroup.appendChild(bar);
      barEls.push(bar);

      const lblGroup = createSvgEl('g');
      chartGroup.appendChild(lblGroup);

      const valTxt = createSvgEl('text', {
        x: bx + bw / 2,
        y: by - 14,
        fill: d.color,
        'font-family': THEME.fontFamily,
        'font-size': idx === 3 ? 25 : 22,
        'font-weight': 800,
        'text-anchor': 'middle',
      });
      valTxt.textContent = `$${d.usd.toLocaleString()}億`;
      lblGroup.appendChild(valTxt);

      const shareTxt = createSvgEl('text', {
        x: bx + bw / 2,
        y: baseY - 18,
        fill: idx >= 2 ? THEME.white : THEME.ink,
        'font-family': THEME.fontFamily,
        'font-size': 19,
        'font-weight': 800,
        'text-anchor': 'middle',
      });
      shareTxt.textContent = d.share;
      lblGroup.appendChild(shareTxt);

      barLabelEls.push(lblGroup);

      const yearTxt = createSvgEl('text', {
        x: bx + bw / 2,
        y: baseY + 34,
        fill: idx === 3 ? THEME.red : THEME.ink,
        'font-family': THEME.fontFamily,
        'font-size': 23,
        'font-weight': idx === 3 ? 800 : 700,
        'text-anchor': 'middle',
      });
      yearTxt.textContent = d.year;
      chartGroup.appendChild(yearTxt);
    });

    const roughPeak = createRoughHighlight(svg, chartGroup, {
      id: 'slide01-rough-2025',
      type: 'ellipse',
      x: cx + 128 + 3 * 158 + 48,
      y: baseY - Math.round((2512 / maxUsd) * plotH) - 22,
      width: 150,
      height: 54,
      stroke: THEME.red,
      roughness: 1.4,
      seed: 11,
    });

    addTextLines(chartGroup, {
      x: cx + 32,
      y: cy + 430,
      lines: [
        '2025 首度超越電子零組件躍居台灣第一大出口（年增 +89.5%）',
        'AI 正直接改寫台灣 GDP 恆等式：Y = C + I + G + (X − M)！',
      ],
      fontSize: 20,
      lineHeight: 28,
      fill: THEME.ink,
      fontWeight: 700,
    });

    // === 底部貫穿金句橫幅 ===
    const bannerGroup = createSvgEl('g', { id: 'slide01-banner' });
    svg.appendChild(bannerGroup);

    bannerGroup.appendChild(
      createSvgEl('rect', {
        x: 132,
        y: 838,
        width: 1656,
        height: 102,
        rx: 20,
        fill: THEME.ink,
      }),
    );

    const bannerText = createSvgEl('text', {
      x: 960,
      y: 889,
      fill: THEME.white,
      'font-family': THEME.fontFamily,
      'font-size': 30,
      'font-weight': 800,
      'text-anchor': 'middle',
      'dominant-baseline': 'central',
    });
    bannerText.textContent = '核心主軸：工業革命把「體力成本」歸零；AI 革命把「認知與執行成本」歸零 — 全程以台灣與國際數據佐證';
    bannerGroup.appendChild(bannerText);

    // === 初始狀態（Step 0） ===
    gsap.set(cardEls, { autoAlpha: 0, y: 24 });
    gsap.set(chartGroup, { autoAlpha: 0, x: 24 });
    gsap.set(barEls, { scaleY: 0, transformOrigin: 'bottom center' });
    gsap.set(barLabelEls, { autoAlpha: 0 });
    gsap.set(roughPeak, { autoAlpha: 0 });
    gsap.set(bannerGroup, { autoAlpha: 0, y: 18 });

    const tl = gsap.timeline({ paused: true });
    tl.addLabel('step-0', 0);

    tl.to(cardEls, { autoAlpha: 1, y: 0, duration: 0.36, stagger: 0.1, ease: 'back.out(1.2)' })
      .to(bannerGroup, { autoAlpha: 1, y: 0, duration: 0.34, ease: 'power2.out' }, '-=0.18')
      .addLabel('step-1');

    tl.to(chartGroup, { autoAlpha: 1, x: 0, duration: 0.35, ease: 'power2.out' })
      .to(barEls, { scaleY: 1, duration: 0.45, stagger: 0.1, ease: 'back.out(1.1)' }, '-=0.1')
      .to(barLabelEls, { autoAlpha: 1, duration: 0.25, stagger: 0.08 }, '-=0.25')
      .to(roughPeak, { autoAlpha: 1, duration: 0.28, ease: 'power2.out' }, '-=0.05')
      .addLabel('step-2');

    return {
      timeline: tl,
      labels: ['step-0', 'step-1', 'step-2'],
    };
  },
};
