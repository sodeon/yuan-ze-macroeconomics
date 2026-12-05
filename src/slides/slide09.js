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

function drawStockChart(
  parent,
  { id, x, y, width, height, title, rightLabel, color, maxVal, data },
) {
  const g = createSvgEl('g', { id });
  parent.appendChild(g);

  createCardShell(g, {
    id: `${id}-bg`,
    x,
    y,
    width,
    height,
    rx: 16,
    fill: THEME.bgPaper,
    stroke: THEME.border,
    strokeWidth: 2,
    shadow: false,
  });

  const t1 = createSvgEl('text', {
    x: x + 22,
    y: y + 32,
    fill: THEME.gray,
    'font-family': THEME.fontFamily,
    'font-size': 18,
    'font-weight': 700,
  });
  t1.textContent = title;
  g.appendChild(t1);

  const t2 = createSvgEl('text', {
    x: x + width - 22,
    y: y + 32,
    fill: THEME.green,
    'font-family': THEME.fontFamily,
    'font-size': 18,
    'font-weight': 800,
    'text-anchor': 'end',
  });
  t2.textContent = rightLabel;
  g.appendChild(t2);

  const left = x + 54;
  const right = x + width - 54;
  const top = y + 62;
  const bottom = y + height - 42;
  const plotW = right - left;
  const plotH = bottom - top;
  const toX = (i) => left + (plotW * i) / (data.length - 1);
  const toY = (v) => bottom - (v / maxVal) * plotH;

  [0, 0.5, 1].forEach((r) => {
    const yy = bottom - r * plotH;
    g.appendChild(
      createSvgEl('line', {
        x1: left - 20,
        y1: yy,
        x2: right + 20,
        y2: yy,
        stroke: r === 0 ? THEME.ink : THEME.dotColor,
        'stroke-width': r === 0 ? 2.5 : 1.5,
        ...(r === 0 ? {} : { 'stroke-dasharray': '6 6' }),
      }),
    );
  });

  const areaPts = [
    `${toX(0).toFixed(1)},${bottom}`,
    ...data.map((d, i) => `${toX(i).toFixed(1)},${toY(d.val).toFixed(1)}`),
    `${toX(data.length - 1).toFixed(1)},${bottom}`,
  ].join(' ');
  const area = createSvgEl('polygon', {
    points: areaPts,
    fill: color === THEME.blue ? 'rgba(30, 100, 216, 0.13)' : 'rgba(27, 138, 90, 0.13)',
  });
  g.appendChild(area);

  const lineD = data.map((d, i) => `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toY(d.val).toFixed(1)}`).join(' ');
  const path = createSvgEl('path', {
    d: lineD,
    fill: 'none',
    stroke: color,
    'stroke-width': 4.5,
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
  });
  g.appendChild(path);
  const draw = prepareDrawPath(path);

  const dotsG = createSvgEl('g', { id: `${id}-dots` });
  g.appendChild(dotsG);

  data.forEach((d, i) => {
    const px = toX(i);
    const py = toY(d.val);
    dotsG.appendChild(
      createSvgEl('circle', {
        cx: px,
        cy: py,
        r: 7,
        fill: color,
        stroke: THEME.white,
        'stroke-width': 2.5,
      }),
    );
    const vl = createSvgEl('text', {
      x: px,
      y: py - 15,
      fill: color,
      'font-family': THEME.fontFamily,
      'font-size': 20,
      'font-weight': 800,
      'text-anchor': 'middle',
    });
    vl.textContent = d.label;
    dotsG.appendChild(vl);

    const xl = createSvgEl('text', {
      x: px,
      y: bottom + 26,
      fill: i === data.length - 1 ? THEME.ink : THEME.gray,
      'font-family': THEME.fontFamily,
      'font-size': 18,
      'font-weight': i === data.length - 1 ? 800 : 600,
      'text-anchor': 'middle',
    });
    xl.textContent = d.year;
    g.appendChild(xl);
  });

  return { group: g, area, draw, dotsG };
}

export default {
  id: 'slide-09',
  title: '第二層真案例（上）：Palantir（PLTR）× AppLovin（APP）',
  notes: {
    'step-0':
      '講第二層不能只講空話！我們直接看資本市場用真金白銀投票的兩家上市公司：Palantir 與 AppLovin，股價都在三年內暴漲約 10 倍！',
    'step-1':
      '先看 Palantir（PLTR）：過去它被華爾街嘲笑像「高級顧問公司」，因為要派頂尖工程師駐點客戶現場半年、收數百萬美元，只有美國國防部與財星 500 強付得起。但推出 AIP 平台＋5 天 Bootcamp 後，半年客製化壓成 5 天上線，營收從 22.2 億飆到 72.8 億美元，股價從 17 塊飆破 170 塊！',
    'step-2':
      '再看 AppLovin（APP）：中小手遊與品牌出海根本養不起百人廣告數據組；AXON 2 AI 引擎在全球數十億支手機即時預測轉化率並自動出價，讓 5 人團隊就能精準收割全球流量——股價從 39.9 塊衝破 673 塊（峰值 733 塊，2026 仍在 400 附近）！這就是邊際交付成本崩跌的 10 倍威力！',
  },
  mount(container) {
    const svg = createStageSvg('svg-slide-09');
    container.appendChild(svg);

    createSlideHeader(svg, {
      id: 'slide09-header',
      eyebrow: '08 真實案例（上） · Part C 成本牆倒塌',
      eyebrowVariant: 'blue',
      title: '第二層真實商業佐證（上）：把「大廠專屬團隊」賣給中小企業',
      subtitle: '不講空話——兩家美股三年暴漲約 10 倍的公司，如何把過去「人力太貴做不起來」的點子做成數十億美元生意',
      timeTag: 'Slide 09 · 預估 4 min',
      titleSize: 44,
    });

    // === 左卡：Palantir ===
    const pltrGroup = createSvgEl('g', { id: 'slide09-pltr' });
    svg.appendChild(pltrGroup);

    createCardShell(pltrGroup, {
      id: 'slide09-pltr-box',
      x: 132,
      y: 280,
      width: 804,
      height: 522,
      rx: 24,
      fill: THEME.white,
      stroke: THEME.blue,
      strokeWidth: 3.5,
      topBarColor: THEME.blue,
    });

    createLogoBadge(pltrGroup, {
      id: 'slide09-pltr-logo',
      x: 164,
      y: 314,
      size: 62,
      href: './images/logos/palantir.svg',
    });

    const pltrName = createSvgEl('text', {
      x: 244,
      y: 342,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 30,
      'font-weight': 800,
    });
    pltrName.textContent = 'Palantir Technologies';
    pltrGroup.appendChild(pltrName);

    const pltrTick = createSvgEl('text', {
      x: 244,
      y: 372,
      fill: THEME.gray,
      'font-family': THEME.fontFamily,
      'font-size': 19,
      'font-weight': 700,
    });
    pltrTick.textContent = 'NASDAQ: PLTR｜企業數據決策客製化民主化';
    pltrGroup.appendChild(pltrTick);

    const pltrBadge = createPillTag(pltrGroup, {
      id: 'slide09-pltr-badge',
      x: 820,
      y: 344,
      text: '3 年股價 ~10x',
      variant: 'green',
      fontSize: 19,
      height: 40,
      paddingX: 28,
    });
    pltrBadge.group.setAttribute('transform', `translate(${906 - pltrBadge.width / 2}, 344)`);

    addTextLines(pltrGroup, {
      x: 164,
      y: 416,
      lines: [
        '【以前為何不划算】導入決策系統須派工程師駐點半年、收費數百萬',
        '美元，過去只有美國國防部與財星 500 強超大巨頭付得起。',
        '【AI 抹平成本後】推出 AIP 平台＋5 天 Bootcamp，用 LLM 串接',
        '企業資料本體論，半年客製壓縮成 5 天上線，商業客戶全面爆發！',
      ],
      fontSize: 20.5,
      lineHeight: 32,
      fill: THEME.ink,
      fontWeight: 600,
    });

    const pltrChart = drawStockChart(pltrGroup, {
      id: 'slide09-pltr-chart',
      x: 164,
      y: 544,
      width: 740,
      height: 234,
      title: 'PLTR 年終股價走勢（美元）',
      rightLabel: '年營收：$22.2億 → $72.8億（2026 TTM）',
      color: THEME.blue,
      maxVal: 210,
      data: [
        { year: '2023底', val: 17.2, label: '$17.2' },
        { year: '2024底', val: 75.6, label: '$75.6' },
        { year: '2025底', val: 177.8, label: '$177.8' },
        { year: '2026.12', val: 173, label: '~$173' },
      ],
    });

    // === 右卡：AppLovin ===
    const appGroup = createSvgEl('g', { id: 'slide09-app' });
    svg.appendChild(appGroup);

    createCardShell(appGroup, {
      id: 'slide09-app-box',
      x: 984,
      y: 280,
      width: 804,
      height: 522,
      rx: 24,
      fill: THEME.white,
      stroke: THEME.green,
      strokeWidth: 3.5,
      topBarColor: THEME.green,
    });

    createLogoBadge(appGroup, {
      id: 'slide09-app-logo',
      x: 1016,
      y: 314,
      size: 62,
      href: './images/logos/applovin.png',
    });

    const appName = createSvgEl('text', {
      x: 1096,
      y: 342,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 30,
      'font-weight': 800,
    });
    appName.textContent = 'AppLovin';
    appGroup.appendChild(appName);

    const appTick = createSvgEl('text', {
      x: 1096,
      y: 372,
      fill: THEME.gray,
      'font-family': THEME.fontFamily,
      'font-size': 19,
      'font-weight': 700,
    });
    appTick.textContent = 'NASDAQ: APP｜中小 App 與電商全球精準買量';
    appGroup.appendChild(appTick);

    const appBadge = createPillTag(appGroup, {
      id: 'slide09-app-badge',
      x: 1660,
      y: 344,
      text: '3 年股價 ~10x',
      variant: 'green',
      fontSize: 19,
      height: 40,
      paddingX: 28,
    });
    appBadge.group.setAttribute('transform', `translate(${1758 - appBadge.width / 2}, 344)`);

    addTextLines(appGroup, {
      x: 1016,
      y: 416,
      lines: [
        '【以前為何不划算】中小手遊與品牌出海根本養不起百人數據分析',
        '與全球廣告買量團隊，盲目投放常常虧到關門。',
        '【AI 抹平成本後】AXON 2 AI 廣告撮合引擎在數十億支手機即時',
        '預測轉化率並自動出價，讓 5 人小團隊也能精準收割全球流量！',
      ],
      fontSize: 20.5,
      lineHeight: 32,
      fill: THEME.ink,
      fontWeight: 600,
    });

    const appChart = drawStockChart(appGroup, {
      id: 'slide09-app-chart',
      x: 1016,
      y: 544,
      width: 740,
      height: 234,
      title: 'APP 年終股價走勢（美元｜峰值 $733）',
      rightLabel: '年營收：$32.8億 → $76.0億（2026 TTM）',
      color: THEME.green,
      maxVal: 780,
      data: [
        { year: '2023底', val: 39.9, label: '$39.9' },
        { year: '2024底', val: 323.8, label: '$323.8' },
        { year: '2025底', val: 673.8, label: '$673.8' },
        { year: '2026.12', val: 400, label: '~$400' },
      ],
    });

    // === 底部資本市場結論 ===
    const footerGroup = createSvgEl('g', { id: 'slide09-footer' });
    svg.appendChild(footerGroup);

    footerGroup.appendChild(
      createSvgEl('rect', {
        x: 132,
        y: 826,
        width: 1656,
        height: 86,
        rx: 18,
        fill: THEME.ink,
      }),
    );

    const fTxt = createSvgEl('text', {
      x: 960,
      y: 869,
      fill: THEME.white,
      'font-family': THEME.fontFamily,
      'font-size': 25,
      'font-weight': 800,
      'text-anchor': 'middle',
      'dominant-baseline': 'central',
    });
    fTxt.textContent = '資本市場投票結果：「企業數據決策」與「精準投放」十年前就存在，但 AI 讓邊際交付成本崩跌，才引爆 10 倍級成長！';
    footerGroup.appendChild(fTxt);

    const brandDots = createBrandDots(svg, { id: 'slide09-dots', x: 142, y: 952, r: 7, gap: 22 });
    brandDots.setAttribute('data-morph-id', 'brand-dots');
    brandDots.setAttribute('data-morph-type', 'group');

    // === 動畫設定 ===
    gsap.set([pltrGroup, appGroup, footerGroup], { autoAlpha: 0, y: 20 });
    gsap.set([pltrChart.area, pltrChart.dotsG, appChart.area, appChart.dotsG], { autoAlpha: 0 });

    const tl = gsap.timeline({ paused: true });
    tl.addLabel('step-0', 0);

    tl.to(pltrGroup, { autoAlpha: 1, y: 0, duration: 0.36, ease: 'power2.out' })
      .to(pltrChart.draw.pathEl, { strokeDashoffset: 0, duration: 0.65, ease: 'power2.inOut' })
      .to([pltrChart.area, pltrChart.dotsG], { autoAlpha: 1, duration: 0.28 }, '-=0.18')
      .addLabel('step-1');

    tl.to(appGroup, { autoAlpha: 1, y: 0, duration: 0.36, ease: 'power2.out' })
      .to(appChart.draw.pathEl, { strokeDashoffset: 0, duration: 0.65, ease: 'power2.inOut' })
      .to([appChart.area, appChart.dotsG], { autoAlpha: 1, duration: 0.28 }, '-=0.18')
      .to(footerGroup, { autoAlpha: 1, y: 0, duration: 0.34, ease: 'power2.out' }, '-=0.1')
      .addLabel('step-2');

    return {
      timeline: tl,
      labels: ['step-0', 'step-1', 'step-2'],
    };
  },
};
