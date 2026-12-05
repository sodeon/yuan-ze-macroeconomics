import gsap from 'gsap';
import {
  THEME,
  addTextLines,
  createBrandDots,
  createCardShell,
  createPillTag,
  createPortraitCard,
  createRoughBox,
  createSlideHeader,
  createStageSvg,
  createSvgEl,
  prepareDrawPath,
} from '../components.js';

const GDP_SHARE_DATA = [
  { year: '1995', labor: 47.0, capital: 32.0 },
  { year: '2005', labor: 44.5, capital: 33.5 },
  { year: '2015', labor: 44.2, capital: 34.5 },
  { year: '2020', labor: 45.1, capital: 34.8 },
  { year: '2023', labor: 44.4, capital: 33.3 },
  { year: '2024', labor: 43.1, capital: 35.1 },
];

export default {
  id: 'slide-14',
  title: '50 分鐘總結：當「執行成本」趨近於零，什麼變得更貴？',
  notes: {
    'step-0':
      '最後 3 分鐘，讓我們放慢語速做格局收束。今天我們走過三層階梯：第一層取代與職涯斷裂、第二層抹平成本門檻與四大真實生意、第三層全新 Frontier。',
    'step-1':
      '當「執行」的邊際成本趨近於零，左邊這三種人類資產反而變得越來越貴：第一是首尾呼應 Jascha 的「品味（Taste）」；第二是「驗證與背書責任」，誰敢為黑盒 AI 簽字負責；第三是難以被模型蒸餾的「真實人際信任」與無法下載的「實體晶片電力基建」。',
    'step-2':
      '再看右邊主計總處《國民所得統計》30 年真實數據：台灣受僱人員報酬占 GDP 比重從 1995 年約 47% 一路下滑到 2024 年 AI 爆發年的 43.1% 歷史低檔，同一時間代表資本報酬的營業盈餘攀升至 35.1%！最後用 Solow 與 AK 飛輪把整學期的三大主題（高資產管理、貧富差距、AI 經濟）收成一個完整閉環：別跟 AI 比算得快，要練習當「定義問題、驗收對錯，並提早參與資本複利的人」！',
  },
  mount(container) {
    const svg = createStageSvg('svg-slide-14');
    container.appendChild(svg);

    createSlideHeader(svg, {
      id: 'slide14-header',
      eyebrow: '13 總結與課堂閉環 · Part D 第三層 Frontier',
      eyebrowVariant: 'yellow',
      title: '50 分鐘總結：當「執行成本」趨近於零，什麼會變得更貴？',
      subtitle: '首尾呼應 Jascha 的 Taste，用主計總處 30 年 GDP 分配數據把 AI 經濟接回全課程主線——財富往哪裡流？',
      timeTag: 'Slide 14 · 預估 3 min',
      titleSize: 44,
    });

    // === 左欄：三大稀缺資產（Step 1） ===
    const assetsGroup = createSvgEl('g', { id: 'slide14-assets' });
    svg.appendChild(assetsGroup);

    const cards = [
      {
        id: 'slide14-asset-1',
        y: 268,
        num: '01',
        title: '品味與問題定義（Taste）',
        accent: THEME.green,
        soft: THEME.greenSoft,
        lines: [
          'AI 一秒給出 100 個標準答案，但「哪個問題值得解決？',
          '什麼產品真正直擊人性？」成為最稀缺的溢價來源。',
        ],
      },
      {
        id: 'slide14-asset-2',
        y: 416,
        num: '02',
        title: '驗證與背書責任（Verification）',
        accent: THEME.blue,
        soft: THEME.blueSoft,
        lines: [
          'AI 產出越多黑盒程式與分析，能設計驗收標準、抓出關鍵',
          '盲點並簽字承擔法律與商業責任的人，越無可取代。',
        ],
      },
      {
        id: 'slide14-asset-3',
        y: 564,
        num: '03',
        title: '人際信任 × 實體基建',
        accent: THEME.yellow,
        soft: THEME.yellowSoft,
        lines: [
          '難以被模型蒸餾的兩大護城河：真實人際信任與談判整合；',
          '以及無法免費下載的先進晶片、能源電力與算力資本。',
        ],
      },
    ];

    const assetEls = [];
    cards.forEach((c) => {
      const g = createSvgEl('g', { id: c.id });
      assetsGroup.appendChild(g);

      createCardShell(g, {
        id: `${c.id}-box`,
        x: 132,
        y: c.y,
        width: 774,
        height: 132,
        rx: 20,
        fill: THEME.white,
        stroke: c.accent,
        strokeWidth: 3.5,
        leftBarColor: c.accent,
      });

      g.appendChild(
        createSvgEl('rect', {
          x: 162,
          y: c.y + 24,
          width: 56,
          height: 56,
          rx: 16,
          fill: c.soft,
        }),
      );
      const nt = createSvgEl('text', {
        x: 190,
        y: c.y + 52,
        fill: c.accent === THEME.yellow ? '#B88400' : c.accent,
        'font-family': THEME.fontFamily,
        'font-size': 25,
        'font-weight': 900,
        'text-anchor': 'middle',
        'dominant-baseline': 'central',
      });
      nt.textContent = c.num;
      g.appendChild(nt);

      const tt = createSvgEl('text', {
        x: 236,
        y: c.y + 44,
        fill: THEME.ink,
        'font-family': THEME.fontFamily,
        'font-size': 24,
        'font-weight': 900,
      });
      tt.textContent = c.title;
      g.appendChild(tt);

      addTextLines(g, {
        x: 236,
        y: c.y + 78,
        lines: c.lines,
        fontSize: 19,
        lineHeight: 28,
        fill: THEME.gray,
        fontWeight: 600,
      });

      assetEls.push(g);
    });

    // === 右欄：主計總處 30 年台灣 GDP 所得分配剪刀差圖（Step 2） ===
    const chartGroup = createSvgEl('g', { id: 'slide14-gdp-chart' });
    svg.appendChild(chartGroup);

    createCardShell(chartGroup, {
      id: 'slide14-chart-box',
      x: 938,
      y: 268,
      width: 850,
      height: 428,
      rx: 22,
      fill: THEME.white,
      stroke: THEME.ink,
      strokeWidth: 3.5,
      topBarColor: THEME.red,
    });

    const chTitle = createSvgEl('text', {
      x: 966,
      y: 314,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 23.5,
      'font-weight': 900,
    });
    chTitle.textContent = '📊 台灣 GDP 所得分配 30 年剪刀差（1995–2024）';
    chartGroup.appendChild(chTitle);

    const chPill = createPillTag(chartGroup, {
      id: 'slide14-chart-pill',
      x: 1680,
      y: 306,
      text: '主計總處國民所得統計',
      variant: 'redSoft',
      fontSize: 16,
      height: 34,
      paddingX: 20,
    });
    chPill.group.setAttribute('transform', `translate(${1760 - chPill.width / 2}, 306)`);

    // 圖例
    chartGroup.appendChild(createSvgEl('line', { x1: 966, y1: 346, x2: 1002, y2: 346, stroke: THEME.blue, 'stroke-width': 4.5, 'stroke-linecap': 'round' }));
    const leg1 = createSvgEl('text', { x: 1012, y: 352, fill: THEME.blue, 'font-family': THEME.fontFamily, 'font-size': 17.5, 'font-weight': 800 });
    leg1.textContent = '受僱人員報酬（勞動份額：47.0% → 43.1%）';
    chartGroup.appendChild(leg1);

    chartGroup.appendChild(createSvgEl('line', { x1: 1388, y1: 346, x2: 1424, y2: 346, stroke: THEME.red, 'stroke-width': 4.5, 'stroke-linecap': 'round' }));
    const leg2 = createSvgEl('text', { x: 1434, y: 352, fill: THEME.red, 'font-family': THEME.fontFamily, 'font-size': 17.5, 'font-weight': 800 });
    leg2.textContent = '營業盈餘（資本份額：32.0% → 35.1%）';
    chartGroup.appendChild(leg2);

    // 座標區域
    const axisL = 1020;
    const pxL = 1054;
    const pxR = 1728;
    const pyT = 382;
    const pyB = 560;
    const yMin = 30;
    const yMax = 50;

    const toX = (i) => pxL + ((pxR - pxL) * i) / (GDP_SHARE_DATA.length - 1);
    const toY = (v) => pyB - ((v - yMin) / (yMax - yMin)) * (pyB - pyT);

    // 水平參考線
    [30, 35, 40, 45, 50].forEach((tick) => {
      const ty = toY(tick);
      chartGroup.appendChild(
        createSvgEl('line', {
          x1: axisL,
          y1: ty,
          x2: pxR + 22,
          y2: ty,
          stroke: tick === 30 ? THEME.ink : THEME.border,
          'stroke-width': tick === 30 ? 2.2 : 1.5,
          'stroke-dasharray': tick === 30 ? '' : '6 6',
        }),
      );
      const tl = createSvgEl('text', {
        x: axisL - 10,
        y: ty + 5,
        fill: THEME.gray,
        'font-family': THEME.fontFamily,
        'font-size': 15.5,
        'font-weight': 700,
        'text-anchor': 'end',
      });
      tl.textContent = `${tick}%`;
      chartGroup.appendChild(tl);
    });

    // 勞動份額與資本份額曲線
    const laborD = GDP_SHARE_DATA.map((d, i) => `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toY(d.labor).toFixed(1)}`).join(' ');
    const capitalD = GDP_SHARE_DATA.map((d, i) => `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toY(d.capital).toFixed(1)}`).join(' ');

    const laborPath = createSvgEl('path', {
      d: laborD,
      fill: 'none',
      stroke: THEME.blue,
      'stroke-width': 4.6,
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
    });
    const capitalPath = createSvgEl('path', {
      d: capitalD,
      fill: 'none',
      stroke: THEME.red,
      'stroke-width': 4.6,
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
    });
    chartGroup.appendChild(laborPath);
    chartGroup.appendChild(capitalPath);

    const laborDraw = prepareDrawPath(laborPath);
    const capitalDraw = prepareDrawPath(capitalPath);

    const chartDots = createSvgEl('g', { id: 'slide14-chart-dots' });
    chartGroup.appendChild(chartDots);

    GDP_SHARE_DATA.forEach((d, i) => {
      const cx = toX(i);
      const ly = toY(d.labor);
      const cy = toY(d.capital);
      const isLast = i === GDP_SHARE_DATA.length - 1;

      chartDots.appendChild(createSvgEl('circle', { cx, cy: ly, r: isLast ? 7.5 : 5.5, fill: THEME.blue, stroke: THEME.white, 'stroke-width': 2.5 }));
      chartDots.appendChild(createSvgEl('circle', { cx, cy, r: isLast ? 7.5 : 5.5, fill: THEME.red, stroke: THEME.white, 'stroke-width': 2.5 }));

      if (i === 0 || i === 3 || isLast) {
        const lLbl = createSvgEl('text', {
          x: isLast ? cx - 6 : cx,
          y: ly - 13,
          fill: THEME.blue,
          'font-family': THEME.fontFamily,
          'font-size': isLast ? 19 : 16.5,
          'font-weight': isLast ? 900 : 700,
          'text-anchor': 'middle',
        });
        lLbl.textContent = isLast ? '43.1%↓' : `${d.labor.toFixed(1)}%`;
        chartDots.appendChild(lLbl);

        const cLbl = createSvgEl('text', {
          x: isLast ? cx - 6 : cx,
          y: i === 0 ? cy - 13 : cy + 24,
          fill: THEME.red,
          'font-family': THEME.fontFamily,
          'font-size': isLast ? 19 : 16.5,
          'font-weight': isLast ? 900 : 700,
          'text-anchor': 'middle',
        });
        cLbl.textContent = isLast ? '35.1%↑' : `${d.capital.toFixed(1)}%`;
        chartDots.appendChild(cLbl);
      }

      const yr = createSvgEl('text', {
        x: cx,
        y: pyB + 26,
        fill: isLast ? THEME.ink : THEME.gray,
        'font-family': THEME.fontFamily,
        'font-size': 16.5,
        'font-weight': isLast ? 900 : 600,
        'text-anchor': 'middle',
      });
      yr.textContent = isLast ? '2024 (AI)' : d.year;
      chartGroup.appendChild(yr);
    });

    // 圖表下方主計總處 AK 連結解讀框
    createCardShell(chartGroup, {
      id: 'slide14-ak-callout',
      x: 966,
      y: 604,
      width: 794,
      height: 74,
      rx: 14,
      fill: THEME.redSoft,
      stroke: THEME.red,
      strokeWidth: 2,
      shadow: false,
    });
    addTextLines(chartGroup, {
      x: 984,
      y: 632,
      lines: [
        '主計總處解讀：AI 與半導體高度資本密集，使「營業盈餘↑、受僱報酬↓」—',
        '這正是 AK 算力飛輪把貧富差距（Part 1）與 AI 經濟（Part 2）扣成一條主線的鐵證！',
      ],
      fontSize: 17.5,
      lineHeight: 26,
      fill: THEME.ink,
      fontWeight: 700,
    });

    // === 底部雙人物肖像 + 行動金句（Step 2 收束） ===
    const closeGroup = createSvgEl('g', { id: 'slide14-closing' });
    svg.appendChild(closeGroup);

    createPortraitCard(svg, closeGroup, {
      id: 'slide14-jascha',
      x: 132,
      y: 712,
      width: 810,
      height: 112,
      imageHref: './images/people/jascha-sohl-dickstein.jpg',
      name: 'Jascha Sohl-Dickstein｜首尾呼應',
      roleLines: [
        'AI 很快會比人類更擅長執行——唯獨「品味（Taste）」與獨立判斷',
        '無法被標準答案取代，將決定你在 AI 時代的不可替代性。',
      ],
      accent: THEME.green,
      avatarRadius: 34,
    });

    createPortraitCard(svg, closeGroup, {
      id: 'slide14-solow',
      x: 978,
      y: 712,
      width: 810,
      height: 112,
      imageHref: './images/people/robert-solow.jpg',
      name: 'Robert Solow → AK 飛輪｜貫穿全課主線',
      roleLines: [
        '傳統 Solow 模型因報酬遞減會收斂，但 AI 算力與數據呈現 AK 報酬',
        '不遞減——讓紅利與財富往資本端集中，呼應「貧富差距與資產管理」！',
      ],
      accent: THEME.blue,
      avatarRadius: 34,
    });

    // 手繪粗框強調 Solow AK 閉環卡片
    const akRough = createRoughBox(svg, closeGroup, {
      id: 'slide14-ak-rough',
      x: 974,
      y: 708,
      width: 818,
      height: 120,
      stroke: THEME.yellow,
      fill: 'none',
      roughness: 1.4,
      seed: 1407,
    });

    // 底部給大二生金句
    closeGroup.appendChild(
      createSvgEl('rect', {
        x: 132,
        y: 840,
        width: 1656,
        height: 76,
        rx: 18,
        fill: THEME.ink,
      }),
    );
    const ft = createSvgEl('text', {
      x: 960,
      y: 878,
      fill: THEME.white,
      'font-family': THEME.fontFamily,
      'font-size': 24.5,
      'font-weight': 800,
      'text-anchor': 'middle',
      'dominant-baseline': 'central',
    });
    ft.textContent = '給元智大二生：別跟 AI 比背得多、算得快；練習當「定義問題（Taste）、驗收對錯，並提早參與資本複利的人」！';
    closeGroup.appendChild(ft);

    const brandDots = createBrandDots(svg, { id: 'slide14-dots', x: 142, y: 952, r: 7, gap: 22 });
    brandDots.setAttribute('data-morph-id', 'brand-dots');
    brandDots.setAttribute('data-morph-type', 'group');

    // === 動畫設定 ===
    gsap.set(assetEls, { autoAlpha: 0, x: -24 });
    gsap.set([chartGroup, closeGroup], { autoAlpha: 0, y: 20 });
    gsap.set([chartDots, akRough], { autoAlpha: 0 });

    const tl = gsap.timeline({ paused: true });
    tl.addLabel('step-0', 0);

    tl.to(assetEls, { autoAlpha: 1, x: 0, duration: 0.4, stagger: 0.14, ease: 'power2.out' })
      .addLabel('step-1');

    tl.to(chartGroup, { autoAlpha: 1, y: 0, duration: 0.36, ease: 'power2.out' })
      .to([laborDraw.pathEl, capitalDraw.pathEl], { strokeDashoffset: 0, duration: 0.72, ease: 'power2.inOut' })
      .to(chartDots, { autoAlpha: 1, duration: 0.28 }, '-=0.2')
      .to(closeGroup, { autoAlpha: 1, y: 0, duration: 0.38, ease: 'power2.out' }, '-=0.1')
      .to(akRough, { autoAlpha: 1, duration: 0.35, ease: 'power2.out' }, '-=0.1')
      .addLabel('step-2');

    return {
      timeline: tl,
      labels: ['step-0', 'step-1', 'step-2'],
    };
  },
};
