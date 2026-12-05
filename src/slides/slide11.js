import gsap from 'gsap';
import {
  THEME,
  addTextLines,
  createBrandDots,
  createCardShell,
  createLogoBadge,
  createPillTag,
  createPortraitCard,
  createSlideHeader,
  createStageSvg,
  createSvgEl,
  prepareDrawPath,
} from '../components.js';

const POP_DATA = [
  { year: '2015高峰', val: 1737, label: '1,737萬' },
  { year: '2024', val: 1617, label: '1,617萬' },
  { year: '2030', val: 1580, label: '' },
  { year: '2040', val: 1317, label: '1,317萬' },
  { year: '2050', val: 1060, label: '1,060萬' },
  { year: '2070', val: 697, label: '697萬（腰斬!）' },
];

export default {
  id: 'slide-11',
  title: 'Frontier 1：自動化科研閉環 × 台灣工作年齡人口懸崖（2015–2070）',
  notes: {
    'step-0':
      '進入第三層：過去連想都沒想過、因 AI 才誕生的全新經濟物種！第一個就是「AI 開始生產技術進步本身」——不再只是幫人類量產商品，而是直接接管新藥設計與科學研發閉環。',
    'step-1':
      '看資本市場真金白銀：Alphabet 旗下的 Isomorphic Labs 與禮來（Eli Lilly）、諾華（Novartis）簽下近 30 億美元大單，2026 年 11 月更完成 50 億美元 C 輪融資（估值上看 500 億）；前 Google 首席科學家 Jeff Dean 創辦 Discovery Loop，讓 AI 24 小時平行跑數萬次實驗、把頂尖專家產出放大 20~50 倍！',
    'step-2':
      '拉回台灣總經最痛的迫切性：國發會《2024–2070 人口推估》顯示，2028 不只是元智大二生畢業的一年，更是台灣人口紅利正式結束的一年！未來 25 年台灣工作年齡人口 L 將蒸發 557 萬、2070 年更腰斬至 697 萬！在原 Ch10 Paul Romer 研發模型與生產函數 Y = A · F(K, L) 下，AI 自動科研拉升全要素生產力 A，是台灣對抗少子化懸崖的唯一總經救命繩！',
  },
  mount(container) {
    const svg = createStageSvg('svg-slide-11');
    container.appendChild(svg);

    createSlideHeader(svg, {
      id: 'slide11-header',
      eyebrow: '10 全新物種 1 · Part D 第三層 Frontier',
      eyebrowVariant: 'green',
      title: '第三層 Frontier 1：AI 不只生產商品，開始「生產技術進步本身」',
      subtitle: '從 Isomorphic Labs 設計新藥到 Jeff Dean 自動科研——這更是台灣突破少子化與研發人口上限的關鍵引擎',
      timeTag: 'Slide 11 · 預估 4 min',
      titleSize: 44,
    });

    // === 左上：Isomorphic Labs ===
    const leftGroup = createSvgEl('g', { id: 'slide11-left' });
    svg.appendChild(leftGroup);

    createCardShell(leftGroup, {
      id: 'slide11-iso-box',
      x: 132,
      y: 280,
      width: 832,
      height: 214,
      rx: 22,
      fill: THEME.white,
      stroke: THEME.green,
      strokeWidth: 3.5,
      topBarColor: THEME.green,
    });

    createLogoBadge(leftGroup, {
      id: 'slide11-iso-logo',
      x: 162,
      y: 310,
      size: 56,
      href: './images/logos/isomorphic.png',
    });

    const isoName = createSvgEl('text', {
      x: 234,
      y: 334,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 27,
      'font-weight': 800,
    });
    isoName.textContent = 'Isomorphic Labs（Alphabet 旗下）';
    leftGroup.appendChild(isoName);

    const isoSub = createSvgEl('text', {
      x: 234,
      y: 362,
      fill: THEME.gray,
      'font-family': THEME.fontFamily,
      'font-size': 18,
      'font-weight': 700,
    });
    isoSub.textContent = 'AI 從零設計新藥｜2026.11 完成 50 億美元 C 輪';
    leftGroup.appendChild(isoSub);

    const isoPill = createPillTag(leftGroup, {
      id: 'slide11-iso-pill',
      x: 840,
      y: 338,
      text: '估值上看 $500 億',
      variant: 'green',
      fontSize: 17,
      height: 38,
      paddingX: 24,
    });
    isoPill.group.setAttribute('transform', `translate(${936 - isoPill.width / 2}, 338)`);

    addTextLines(leftGroup, {
      x: 162,
      y: 404,
      lines: [
        '• 新藥平均燒 $20 億耗時 10 年；Isomorphic 用 AlphaFold/IsoDDE 攻克',
        '  過去「無法成藥」靶點，獲 Eli Lilly、Novartis 近 $30 億大單（累計募資 $77 億）',
        '• 同步 DeepMind A-Lab 17 天全自動執行 353 次實驗，合成 36 種全新材料',
      ],
      fontSize: 19.5,
      lineHeight: 30,
      fill: THEME.ink,
      fontWeight: 600,
    });

    // === 左下：Jeff Dean Discovery Loop + Paul Romer ===
    createCardShell(leftGroup, {
      id: 'slide11-dean-box',
      x: 132,
      y: 514,
      width: 832,
      height: 292,
      rx: 22,
      fill: THEME.white,
      stroke: THEME.blue,
      strokeWidth: 3.5,
      topBarColor: THEME.blue,
    });

    createPortraitCard(svg, leftGroup, {
      id: 'slide11-dean-card',
      x: 158,
      y: 540,
      width: 780,
      height: 118,
      imageHref: './images/people/jeff-dean.jpg',
      name: 'Jeff Dean — Discovery Loop（產出放大 20~50 倍）',
      roleLines: [
        'AI 代理 24h 平行跑數萬次自動化實驗（消滅半夜停工延遲），',
        '先攻 AI 優化 AI 與自動晶片設計，再外溢生醫與材料！',
      ],
      accent: THEME.blue,
      avatarRadius: 38,
    });

    createPortraitCard(svg, leftGroup, {
      id: 'slide11-romer-card',
      x: 158,
      y: 672,
      width: 780,
      height: 112,
      imageHref: './images/people/paul-romer.jpg',
      name: 'Paul Romer（羅默）｜2018 諾獎（原 Ch10.3.2）',
      roleLines: [
        'R&D 內生成長模型：成長受限於「人類科學家人數 × 研發效率」',
        '——AI 自動科研直接打破人口上限，讓技術進步率自我加速！',
      ],
      accent: THEME.green,
      avatarRadius: 38,
    });

    // === 右側：國發會台灣工作年齡人口懸崖圖（Step 2） ===
    const chartGroup = createSvgEl('g', { id: 'slide11-tw-pop' });
    svg.appendChild(chartGroup);

    const cx = 994;
    const cy = 280;
    const cw = 794;
    const ch = 526;

    createCardShell(chartGroup, {
      id: 'slide11-chart-box',
      x: cx,
      y: cy,
      width: cw,
      height: ch,
      rx: 24,
      fill: THEME.white,
      stroke: THEME.red,
      strokeWidth: 3.5,
    });

    const popTitle = createSvgEl('text', {
      x: cx + 30,
      y: cy + 48,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 26,
      'font-weight': 800,
    });
    popTitle.textContent = '🇹🇼 台灣總經迫切性：工作年齡人口懸崖';
    chartGroup.appendChild(popTitle);

    const popBadge = createPillTag(chartGroup, {
      id: 'slide11-pop-badge',
      x: cx + cw - 110,
      y: cy + 42,
      text: '2028 紅利結束',
      variant: 'red',
      fontSize: 18,
      height: 38,
      paddingX: 24,
    });
    popBadge.group.setAttribute('transform', `translate(${cx + cw - 24 - popBadge.width / 2}, ${cy + 42})`);

    const popSub = createSvgEl('text', {
      x: cx + 30,
      y: cy + 82,
      fill: THEME.gray,
      'font-family': THEME.fontFamily,
      'font-size': 19,
      'font-weight': 500,
    });
    popSub.textContent = '國發會《中華民國人口推估 2024–2070》：15–64 歲人口（萬人）';
    chartGroup.appendChild(popSub);

    const pLeft = cx + 92;
    const pRight = cx + cw - 42;
    const pTop = cy + 126;
    const pBottom = cy + 380;
    const pW = pRight - pLeft;
    const pH = pBottom - pTop;
    const toX = (i) => pLeft + 30 + ((pW - 60) * i) / (POP_DATA.length - 1);
    const toY = (v) => pBottom - ((v - 600) / 1200) * pH;

    [600, 1000, 1400, 1800].forEach((val) => {
      const yy = toY(val);
      chartGroup.appendChild(
        createSvgEl('line', {
          x1: pLeft,
          y1: yy,
          x2: pRight,
          y2: yy,
          stroke: val === 600 ? THEME.ink : THEME.dotColor,
          'stroke-width': val === 600 ? 3 : 2,
          ...(val === 600 ? {} : { 'stroke-dasharray': '8 8' }),
        }),
      );
      const tl = createSvgEl('text', {
        x: pLeft - 12,
        y: yy,
        fill: THEME.gray,
        'font-family': THEME.fontFamily,
        'font-size': 17,
        'font-weight': 600,
        'text-anchor': 'end',
        'dominant-baseline': 'central',
      });
      tl.textContent = val === 600 ? '600萬' : val.toLocaleString();
      chartGroup.appendChild(tl);
    });

    // 2028 垂直黃虛線
    const x2028 = (toX(1) + toX(2)) / 2 + 12;
    const marker2028 = createSvgEl('g', { id: 'slide11-marker-2028' });
    chartGroup.appendChild(marker2028);
    marker2028.appendChild(
      createSvgEl('line', {
        x1: x2028,
        y1: pTop - 10,
        x2: x2028,
        y2: pBottom,
        stroke: THEME.yellow,
        'stroke-width': 3,
        'stroke-dasharray': '8 6',
      }),
    );
    const pill2028 = createPillTag(marker2028, {
      id: 'slide11-2028-pill',
      x: x2028 + 38,
      y: pTop - 12,
      text: '2028 畢業＝人口紅利結束',
      variant: 'outline',
      fontSize: 16,
      height: 34,
      paddingX: 22,
    });
    pill2028.rect.setAttribute('fill', THEME.yellowSoft);
    pill2028.rect.setAttribute('stroke', THEME.yellow);

    // 面積與紅線
    const areaPts = [
      `${toX(0).toFixed(1)},${pBottom}`,
      ...POP_DATA.map((d, i) => `${toX(i).toFixed(1)},${toY(d.val).toFixed(1)}`),
      `${toX(POP_DATA.length - 1).toFixed(1)},${pBottom}`,
    ].join(' ');
    const popArea = createSvgEl('polygon', {
      points: areaPts,
      fill: 'rgba(229, 57, 53, 0.13)',
    });
    chartGroup.appendChild(popArea);

    const popD = POP_DATA.map((d, i) => `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toY(d.val).toFixed(1)}`).join(' ');
    const popPath = createSvgEl('path', {
      d: popD,
      fill: 'none',
      stroke: THEME.red,
      'stroke-width': 5,
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
    });
    chartGroup.appendChild(popPath);
    const popDraw = prepareDrawPath(popPath);

    const popDots = createSvgEl('g', { id: 'slide11-pop-dots' });
    chartGroup.appendChild(popDots);

    POP_DATA.forEach((d, i) => {
      const px = toX(i);
      const py = toY(d.val);
      popDots.appendChild(
        createSvgEl('circle', {
          cx: px,
          cy: py,
          r: i === 5 ? 8.5 : 7,
          fill: i === 0 ? THEME.blue : THEME.red,
          stroke: THEME.white,
          'stroke-width': 2.5,
        }),
      );
      if (d.label) {
        const lt = createSvgEl('text', {
          x: i === 5 ? px - 18 : px,
          y: i === 5 ? py + 6 : py - 15,
          fill: i === 0 ? THEME.blue : THEME.red,
          'font-family': THEME.fontFamily,
          'font-size': i === 5 ? 20 : 18,
          'font-weight': 800,
          'text-anchor': i === 5 ? 'end' : 'middle',
        });
        lt.textContent = d.label;
        popDots.appendChild(lt);
      }

      const yr = createSvgEl('text', {
        x: px,
        y: pBottom + 28,
        fill: i === 5 ? THEME.red : THEME.gray,
        'font-family': THEME.fontFamily,
        'font-size': 18,
        'font-weight': i === 5 ? 800 : 700,
        'text-anchor': 'middle',
      });
      yr.textContent = d.year;
      chartGroup.appendChild(yr);
    });

    addTextLines(chartGroup, {
      x: cx + 30,
      y: cy + 448,
      lines: [
        '台灣總經神來之筆：在生產函數 Y = A · F(K, L) 中，台灣工作人口 L',
        '未來 25 年將蒸發 557 萬人！AI 自動科研拉升 TFP（A）是台灣救命繩！',
      ],
      fontSize: 19.5,
      lineHeight: 28,
      fill: THEME.ink,
      fontWeight: 700,
    });

    // === 底部橫幅 ===
    const footerGroup = createSvgEl('g', { id: 'slide11-footer' });
    svg.appendChild(footerGroup);
    footerGroup.appendChild(
      createSvgEl('rect', {
        x: 132,
        y: 830,
        width: 1656,
        height: 82,
        rx: 18,
        fill: THEME.ink,
      }),
    );
    const ft = createSvgEl('text', {
      x: 960,
      y: 871,
      fill: THEME.white,
      'font-family': THEME.fontFamily,
      'font-size': 25,
      'font-weight': 800,
      'text-anchor': 'middle',
      'dominant-baseline': 'central',
    });
    ft.textContent = '人類史上第一次出現「技術進步率本身可由算力自我加速」——更是台灣突破少子化懸崖的總經解方！';
    footerGroup.appendChild(ft);

    const brandDots = createBrandDots(svg, { id: 'slide11-dots', x: 142, y: 952, r: 7, gap: 22 });
    brandDots.setAttribute('data-morph-id', 'brand-dots');
    brandDots.setAttribute('data-morph-type', 'group');

    // === 動畫設定 ===
    gsap.set([leftGroup, chartGroup, popArea, popDots, marker2028, footerGroup], { autoAlpha: 0 });
    gsap.set(leftGroup, { y: 20 });
    gsap.set(footerGroup, { y: 18 });

    const tl = gsap.timeline({ paused: true });
    tl.addLabel('step-0', 0);

    tl.to(leftGroup, { autoAlpha: 1, y: 0, duration: 0.42, ease: 'power2.out' }).addLabel('step-1');

    tl.to(chartGroup, { autoAlpha: 1, duration: 0.25 })
      .to(popDraw.pathEl, { strokeDashoffset: 0, duration: 0.68, ease: 'power2.inOut' })
      .to([popArea, popDots, marker2028], { autoAlpha: 1, duration: 0.3 }, '-=0.2')
      .to(footerGroup, { autoAlpha: 1, y: 0, duration: 0.34, ease: 'power2.out' }, '-=0.1')
      .addLabel('step-2');

    return {
      timeline: tl,
      labels: ['step-0', 'step-1', 'step-2'],
    };
  },
};
