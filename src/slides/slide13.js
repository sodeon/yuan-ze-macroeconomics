import gsap from 'gsap';
import {
  THEME,
  addTextLines,
  createBrandDots,
  createCardShell,
  createLogoBadge,
  createPillTag,
  createSlideHeader,
  createStageSvg,
  createSvgEl,
  prepareDrawPath,
} from '../components.js';

const TSMC_DATA = [
  { year: '2023底', val: 593, label: '593元' },
  { year: '2024底', val: 1075, label: '1,075元' },
  { year: '2025底', val: 1550, label: '1,550元' },
  { year: '2026.12', val: 2250, label: '~2,250元' },
];

const CEG_DATA = [
  { year: '2023底', val: 116.9, label: '$116.9' },
  { year: '2024底', val: 223.7, label: '$223.7' },
  { year: '2025底', val: 353.3, label: '$353.3 (3x)' },
  { year: '2026.12', val: 255, label: '~$255' },
];

function buildMiniStockChart(parent, { x, y, w, h, data, maxVal, color, fillRgba, highlightIdx }) {
  const pL = x + 60;
  const pR = x + w - 64;
  const pT = y + 36;
  const pB = y + h - 34;

  const toX = (i) => pL + ((pR - pL) * i) / (data.length - 1);
  const toY = (v) => pB - (v / maxVal) * (pB - pT);

  parent.appendChild(createSvgEl('line', { x1: pL - 22, y1: pB, x2: pR + 22, y2: pB, stroke: THEME.ink, 'stroke-width': 2 }));

  const areaPts = [
    `${toX(0).toFixed(1)},${pB}`,
    ...data.map((d, i) => `${toX(i).toFixed(1)},${toY(d.val).toFixed(1)}`),
    `${toX(data.length - 1).toFixed(1)},${pB}`,
  ].join(' ');
  const area = createSvgEl('polygon', { points: areaPts, fill: fillRgba });
  parent.appendChild(area);

  const lineD = data.map((d, i) => `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toY(d.val).toFixed(1)}`).join(' ');
  const path = createSvgEl('path', {
    d: lineD,
    fill: 'none',
    stroke: color,
    'stroke-width': 4.4,
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
  });
  parent.appendChild(path);
  const draw = prepareDrawPath(path);

  const dotsGroup = createSvgEl('g');
  parent.appendChild(dotsGroup);

  data.forEach((d, i) => {
    const px = toX(i);
    const py = toY(d.val);
    const isHl = i === highlightIdx;
    dotsGroup.appendChild(
      createSvgEl('circle', {
        cx: px,
        cy: py,
        r: isHl ? 7.5 : 6,
        fill: color,
        stroke: THEME.white,
        'stroke-width': 2.5,
      }),
    );

    const lbl = createSvgEl('text', {
      x: i === data.length - 1 ? px - 6 : px,
      y: py - 14,
      fill: isHl ? color : THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': isHl ? 19 : 17.5,
      'font-weight': isHl ? 900 : 700,
      'text-anchor': 'middle',
    });
    lbl.textContent = d.label;
    dotsGroup.appendChild(lbl);

    const yr = createSvgEl('text', {
      x: px,
      y: pB + 24,
      fill: isHl ? THEME.ink : THEME.gray,
      'font-family': THEME.fontFamily,
      'font-size': 16.5,
      'font-weight': isHl ? 800 : 600,
      'text-anchor': 'middle',
    });
    yr.textContent = d.year;
    parent.appendChild(yr);
  });

  return { area, draw, dotsGroup };
}

export default {
  id: 'slide-13',
  title: 'Frontier 3：一次性產品 × 傑文斯悖論（台積電 & 核電股走勢鐵證）',
  notes: {
    'step-0':
      '第三個全新 Frontier：當生成成本跌百倍，軟體變成「用完即丟的一次性專屬產品（Ephemeral Software）」，醫療走向單一病患的 N-of-1 客製治療。',
    'step-1':
      '但這帶來總經裡最反直覺的「傑文斯悖論」：AI 單次推論便宜了 100 倍，總能源與算力需求反而呈指數級暴衝！看左下經濟部官方報告：台灣全國用電 10 年年均成長上修至 2.8%，其中 AI 與資料中心用電從 2023 年 24 萬瓩暴衝到 2028 年 224 萬瓩，短短五年增 8 倍！',
    'step-2':
      '看右邊兩張讓大家超有感的真實股價圖：第一張台積電（2330）從 2023 底 593 元一路飆破 2,250 元、盤中最高觸及 2,590 元，近四倍！第二張美國最大無碳核電商 Constellation Energy（CEG），微軟為了幫 AI 供電簽下 20 年長約重啟著名的三哩島核電廠，讓冷門電力股價在 2025 年直接翻三倍！數位越免費，實體的晶片與電力越昂貴。',
  },
  mount(container) {
    const svg = createStageSvg('svg-slide-13');
    container.appendChild(svg);

    createSlideHeader(svg, {
      id: 'slide13-header',
      eyebrow: '12 全新物種 3 · Part D 第三層 Frontier',
      eyebrowVariant: 'green',
      title: '第三層 Frontier 3：一次性產品 × 傑文斯悖論的股價鐵證',
      subtitle: 'AI 單次推論便宜 100 倍，為何全球反而瘋搶晶片、重啟三哩島核電廠？用台灣用電與兩張股價圖一秒看穿！',
      timeTag: 'Slide 13 · 預估 3 min',
      titleSize: 44,
    });

    // === 左欄：一次性產品 + 經濟部台灣 AI 用電 5 年 8 倍（Step 1） ===
    const leftGroup = createSvgEl('g', { id: 'slide13-left' });
    svg.appendChild(leftGroup);

    // 左上：Ephemeral Software & 傑文斯悖論
    createCardShell(leftGroup, {
      id: 'slide13-concept-box',
      x: 132,
      y: 274,
      width: 786,
      height: 214,
      rx: 22,
      fill: THEME.white,
      stroke: THEME.green,
      strokeWidth: 3.5,
      topBarColor: THEME.green,
    });

    const cTitle = createSvgEl('text', {
      x: 162,
      y: 320,
      fill: THEME.green,
      'font-family': THEME.fontFamily,
      'font-size': 25,
      'font-weight': 900,
    });
    cTitle.textContent = '✨ 即時生成「一次性專屬產品」× 傑文斯悖論';
    leftGroup.appendChild(cTitle);

    addTextLines(leftGroup, {
      x: 162,
      y: 358,
      lines: [
        '• Ephemeral Software（用完即丟軟體）：不再買固定介面，說出需求',
        '  當場生成專屬工具；延伸至單一病患基因的 N-of-1 個人化醫療',
        '• 傑文斯悖論（需求彈性 > 1）：單次推論跌價 100 倍，但 Agent 24h',
        '  背景互叫，反而讓總算力與總電力需求呈指數級暴衝！',
      ],
      fontSize: 19.5,
      lineHeight: 31,
      fill: THEME.ink,
      fontWeight: 600,
    });

    // 左下：經濟部台灣 AI 用電暴衝圖
    createCardShell(leftGroup, {
      id: 'slide13-power-box',
      x: 132,
      y: 506,
      width: 786,
      height: 298,
      rx: 22,
      fill: THEME.white,
      stroke: THEME.red,
      strokeWidth: 3.5,
      topBarColor: THEME.red,
    });

    const pTitle = createSvgEl('text', {
      x: 162,
      y: 552,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 23,
      'font-weight': 900,
    });
    pTitle.textContent = '⚡ 經濟部預警：台灣 AI 用電 5 年激增 8 倍！';
    leftGroup.appendChild(pTitle);

    const pPill = createPillTag(leftGroup, {
      id: 'slide13-power-pill',
      x: 800,
      y: 544,
      text: '全國用電年均 +2.8%',
      variant: 'redSoft',
      fontSize: 16.5,
      height: 36,
      paddingX: 22,
    });
    pPill.group.setAttribute('transform', `translate(${890 - pPill.width / 2}, 544)`);

    // 內嵌橫條比較圖
    const bx = 162;
    const by = 580;
    const bw = 726;
    const bh = 182;
    createCardShell(leftGroup, {
      id: 'slide13-power-inner',
      x: bx,
      y: by,
      width: bw,
      height: bh,
      rx: 16,
      fill: THEME.bgPaper,
      stroke: THEME.border,
      strokeWidth: 2,
      shadow: false,
    });

    const powerRows = [
      { label: '2023 年｜台灣 AI 與資料中心用電', val: '24 萬瓩', w: 72, color: THEME.gray, y: by + 44 },
      { label: '2028 年｜經濟部預估 AI 用電需求', val: '224 萬瓩（5 年 +833%！）', w: 670, color: THEME.red, y: by + 124 },
    ];
    const powerBars = [];
    powerRows.forEach((r) => {
      const nl = createSvgEl('text', { x: bx + 22, y: r.y, fill: THEME.ink, 'font-family': THEME.fontFamily, 'font-size': 19.5, 'font-weight': 700 });
      nl.textContent = r.label;
      leftGroup.appendChild(nl);

      const vl = createSvgEl('text', { x: bx + bw - 22, y: r.y, fill: r.color, 'font-family': THEME.fontFamily, 'font-size': 21, 'font-weight': 900, 'text-anchor': 'end' });
      vl.textContent = r.val;
      leftGroup.appendChild(vl);

      leftGroup.appendChild(createSvgEl('rect', { x: bx + 22, y: r.y + 12, width: 678, height: 24, rx: 12, fill: '#E8E5DD' }));
      const bar = createSvgEl('rect', { x: bx + 22, y: r.y + 12, width: r.w, height: 24, rx: 12, fill: r.color });
      leftGroup.appendChild(bar);
      powerBars.push(bar);
    });

    const pSrc = createSvgEl('text', {
      x: 162,
      y: 786,
      fill: THEME.gray,
      'font-family': THEME.fontFamily,
      'font-size': 16.5,
      'font-weight': 600,
    });
    pSrc.textContent = '資料來源：經濟部《全國電力資源供需報告》（2024–2033 十年電力預測）';
    leftGroup.appendChild(pSrc);

    // === 右欄：台積電 2330 × Constellation Energy CEG 雙股價圖（Step 2） ===
    const rightGroup = createSvgEl('g', { id: 'slide13-right' });
    svg.appendChild(rightGroup);

    // 卡片 1：台積電 2330.TW
    createCardShell(rightGroup, {
      id: 'slide13-tsmc-box',
      x: 944,
      y: 274,
      width: 844,
      height: 256,
      rx: 22,
      fill: THEME.white,
      stroke: THEME.red,
      strokeWidth: 3.5,
      topBarColor: THEME.red,
    });

    createLogoBadge(rightGroup, {
      id: 'slide13-tsmc-logo',
      x: 970,
      y: 298,
      size: 56,
      href: './images/logos/tsmc.png',
    });

    const tName = createSvgEl('text', { x: 1040, y: 322, fill: THEME.ink, 'font-family': THEME.fontFamily, 'font-size': 25, 'font-weight': 900 });
    tName.textContent = '台積電（2330.TW）';
    rightGroup.appendChild(tName);
    const tSub = createSvgEl('text', { x: 1040, y: 348, fill: THEME.gray, 'font-family': THEME.fontFamily, 'font-size': 17.5, 'font-weight': 700 });
    tSub.textContent = '全球 AI 晶片唯一心臟｜近 4 倍暴衝';
    rightGroup.appendChild(tSub);

    const tPill = createPillTag(rightGroup, {
      id: 'slide13-tsmc-pill',
      x: 1650,
      y: 326,
      text: '盤中新高 2,590 元',
      variant: 'red',
      fontSize: 17.5,
      height: 36,
      paddingX: 24,
    });
    tPill.group.setAttribute('transform', `translate(${1762 - tPill.width / 2}, 326)`);

    const tChart = buildMiniStockChart(rightGroup, {
      x: 970,
      y: 366,
      w: 792,
      h: 152,
      data: TSMC_DATA,
      maxVal: 2550,
      color: THEME.red,
      fillRgba: 'rgba(229, 57, 53, 0.13)',
      highlightIdx: 3,
    });

    // 卡片 2：Constellation Energy (CEG)
    createCardShell(rightGroup, {
      id: 'slide13-ceg-box',
      x: 944,
      y: 548,
      width: 844,
      height: 256,
      rx: 22,
      fill: THEME.white,
      stroke: THEME.blue,
      strokeWidth: 3.5,
      topBarColor: THEME.blue,
    });

    createLogoBadge(rightGroup, {
      id: 'slide13-ceg-logo',
      x: 970,
      y: 572,
      size: 56,
      href: './images/logos/constellation.png',
    });

    const cName = createSvgEl('text', { x: 1040, y: 596, fill: THEME.ink, 'font-family': THEME.fontFamily, 'font-size': 25, 'font-weight': 900 });
    cName.textContent = 'Constellation Energy（CEG）';
    rightGroup.appendChild(cName);
    const cSub = createSvgEl('text', { x: 1040, y: 622, fill: THEME.gray, 'font-family': THEME.fontFamily, 'font-size': 17.5, 'font-weight': 700 });
    cSub.textContent = '美國最大無碳核電商｜微軟 20 年長約重啟三哩島';
    rightGroup.appendChild(cSub);

    const cPill = createPillTag(rightGroup, {
      id: 'slide13-ceg-pill',
      x: 1650,
      y: 600,
      text: '2025 股價翻 3 倍',
      variant: 'blue',
      fontSize: 17.5,
      height: 36,
      paddingX: 24,
    });
    cPill.group.setAttribute('transform', `translate(${1762 - cPill.width / 2}, 600)`);

    const cChart = buildMiniStockChart(rightGroup, {
      x: 970,
      y: 640,
      w: 792,
      h: 152,
      data: CEG_DATA,
      maxVal: 410,
      color: THEME.blue,
      fillRgba: 'rgba(30, 100, 216, 0.13)',
      highlightIdx: 2,
    });

    // === 底部震撼連結 ===
    const footerGroup = createSvgEl('g', { id: 'slide13-footer' });
    svg.appendChild(footerGroup);
    footerGroup.appendChild(
      createSvgEl('rect', {
        x: 132,
        y: 826,
        width: 1656,
        height: 84,
        rx: 18,
        fill: THEME.ink,
      }),
    );
    const ft = createSvgEl('text', {
      x: 960,
      y: 868,
      fill: THEME.white,
      'font-family': THEME.fontFamily,
      'font-size': 25,
      'font-weight': 800,
      'text-anchor': 'middle',
      'dominant-baseline': 'central',
    });
    ft.textContent = '總經結論：當數位認知成本趨近於零，實體世界的「先進製程晶片（台積電）」與「無碳基載電力（核電）」成為最硬瓶頸資產！';
    footerGroup.appendChild(ft);

    const brandDots = createBrandDots(svg, { id: 'slide13-dots', x: 142, y: 952, r: 7, gap: 22 });
    brandDots.setAttribute('data-morph-id', 'brand-dots');
    brandDots.setAttribute('data-morph-type', 'group');

    // === 動畫設定 ===
    gsap.set([leftGroup, rightGroup, footerGroup], { autoAlpha: 0, y: 20 });
    gsap.set(powerBars, { scaleX: 0, transformOrigin: 'left center' });
    gsap.set([tChart.area, tChart.dotsGroup, cChart.area, cChart.dotsGroup], { autoAlpha: 0 });

    const tl = gsap.timeline({ paused: true });
    tl.addLabel('step-0', 0);

    tl.to(leftGroup, { autoAlpha: 1, y: 0, duration: 0.36, ease: 'power2.out' })
      .to(powerBars, { scaleX: 1, duration: 0.55, stagger: 0.18, ease: 'power2.out' })
      .addLabel('step-1');

    tl.to(rightGroup, { autoAlpha: 1, y: 0, duration: 0.36, ease: 'power2.out' })
      .to([tChart.draw.pathEl, cChart.draw.pathEl], { strokeDashoffset: 0, duration: 0.72, ease: 'power2.inOut' })
      .to([tChart.area, tChart.dotsGroup, cChart.area, cChart.dotsGroup], { autoAlpha: 1, duration: 0.28 }, '-=0.2')
      .to(footerGroup, { autoAlpha: 1, y: 0, duration: 0.34, ease: 'power2.out' }, '-=0.12')
      .addLabel('step-2');

    return {
      timeline: tl,
      labels: ['step-0', 'step-1', 'step-2'],
    };
  },
};
