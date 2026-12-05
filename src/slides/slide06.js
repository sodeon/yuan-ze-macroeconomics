import gsap from 'gsap';
import {
  THEME,
  addTextLines,
  createBrandDots,
  createCardShell,
  createPillTag,
  createPortraitCard,
  createRoughHighlight,
  createSlideHeader,
  createStageSvg,
  createSvgEl,
  prepareDrawPath,
} from '../components.js';

const TW_FINANCE = [
  { year: '2005', emp: 37.7, gdp: 0.91 },
  { year: '2010', emp: 40.1, gdp: 0.87 },
  { year: '2015', emp: 42.2, gdp: 1.1 },
  { year: '2020', emp: 43.1, gdp: 1.3 },
  { year: '2023', emp: 43.3, gdp: 1.44 },
  { year: '2024', emp: 43.5, gdp: 1.65 },
];

export default {
  id: 'slide-06',
  title: '總經靈魂提問：ATM 機 vs. 馬車夫（台灣金融業 20 年雙軸實證圖）',
  notes: {
    'step-0':
      '第一層的總經核心提問（對應原 Ch10.3.1 Harrod vs. Solow 技術進步）：AI 究竟會像銀行引進 ATM 機（創造新任務、勞動擴增），還是像汽車徹底取代馬車夫（純資本替代）？',
    'step-1':
      '直接看台灣本土 20 年硬數據（主計總處與金管會銀行局）：2005 到 2024 年，台灣 ATM 從 2.42 萬台暴增到 3.31 萬台（+37%，密度全球前三），網銀與手機轉帳人手一機——結果金融業人數不但沒萎縮，反而緊跟經濟產值（0.91 兆 → 1.65 兆，+82%）一路從 37.7 萬人成長到 43.5 萬人，2010–2024 相關係數高達 r = 0.92！',
    'step-2':
      'Daron Acemoglu 提醒我們：技術走向不是宿命！台灣金融業證明了——只要新技術能把經濟產值的餅做大，就業就會跟著成長。那 AI 怎麼把餅做大？關鍵就在接下來的第二層與第三層！',
  },
  mount(container) {
    const svg = createStageSvg('svg-slide-06');
    container.appendChild(svg);

    createSlideHeader(svg, {
      id: 'slide06-header',
      eyebrow: '05 總經理論 · Part B 存量替代',
      eyebrowVariant: 'outline',
      title: '總經靈魂提問：AI 會像「ATM 機」，還是像「汽車取代馬車夫」？',
      subtitle: '用台灣金融業 20 年官方實證，將原 Ch10.3.1 Harrod 擴增 vs. Solow 替代翻譯成大二生秒懂的經濟真相',
      timeTag: 'Slide 06 · 預估 4 min',
      titleSize: 44,
    });

    // === 左側：雙路徑對照 ===
    const leftGroup = createSvgEl('g', { id: 'slide06-paths' });
    svg.appendChild(leftGroup);

    // Path A
    createCardShell(leftGroup, {
      id: 'slide06-path-a',
      x: 132,
      y: 280,
      width: 688,
      height: 222,
      rx: 22,
      fill: THEME.greenSoft,
      stroke: THEME.green,
      strokeWidth: 3.5,
      topBarColor: THEME.green,
    });
    const paTitle = createSvgEl('text', {
      x: 162,
      y: 336,
      fill: THEME.green,
      'font-family': THEME.fontFamily,
      'font-size': 27,
      'font-weight': 800,
    });
    paTitle.textContent = '✅ 路徑 A：勞動擴增（Harrod 中性｜ATM 機）';
    leftGroup.appendChild(paTitle);
    addTextLines(leftGroup, {
      x: 162,
      y: 382,
      lines: [
        '• ATM 取代「數鈔票」，降低單店成本，銀行反而能',
        '  轉型提供更多高附加價值的財富管理與信貸服務',
        '• 結果：把產值餅做大，總就業與薪資雙升！',
      ],
      fontSize: 22,
      lineHeight: 36,
      fill: THEME.ink,
      fontWeight: 600,
    });

    // Path B
    createCardShell(leftGroup, {
      id: 'slide06-path-b',
      x: 132,
      y: 522,
      width: 688,
      height: 214,
      rx: 22,
      fill: THEME.redSoft,
      stroke: THEME.red,
      strokeWidth: 3.5,
      topBarColor: THEME.red,
    });
    const pbTitle = createSvgEl('text', {
      x: 162,
      y: 576,
      fill: THEME.red,
      'font-family': THEME.fontFamily,
      'font-size': 27,
      'font-weight': 800,
    });
    pbTitle.textContent = '⚠️ 路徑 B：資本替代（Solow 偏向｜馬車夫）';
    leftGroup.appendChild(pbTitle);
    addTextLines(leftGroup, {
      x: 162,
      y: 622,
      lines: [
        '• 若企業只把 AI 停在「第一層：單純砍初階人力」，',
        '  成長果實全流向算力、模型與資本擁有者',
        '• 結果：勞動份額萎縮、中產受擠壓、貧富差距惡化',
      ],
      fontSize: 22,
      lineHeight: 36,
      fill: THEME.ink,
      fontWeight: 600,
    });

    // === 右側：台灣金融業 20 年人數 vs 產值雙軸圖（Step 1） ===
    const chartGroup = createSvgEl('g', { id: 'slide06-tw-finance' });
    svg.appendChild(chartGroup);

    const cx = 852;
    const cy = 280;
    const cw = 936;
    const ch = 456;

    createCardShell(chartGroup, {
      id: 'slide06-chart-box',
      x: cx,
      y: cy,
      width: cw,
      height: ch,
      rx: 24,
      fill: THEME.white,
      stroke: THEME.ink,
    });

    const cTitle = createSvgEl('text', {
      x: cx + 30,
      y: cy + 48,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 26,
      'font-weight': 800,
    });
    cTitle.textContent = '🇹🇼 台灣實證（2005–2024）：金融業人數緊跟「經濟產值」';
    chartGroup.appendChild(cTitle);

    const rPill = createPillTag(chartGroup, {
      id: 'slide06-r-pill',
      x: cx + cw - 120,
      y: cy + 42,
      text: '2010–24 r = 0.92',
      variant: 'green',
      fontSize: 18,
      height: 38,
      paddingX: 26,
    });
    rPill.group.setAttribute('transform', `translate(${cx + cw - 24 - rPill.width / 2}, ${cy + 42})`);

    // ATM 黃色膠囊註記
    const atmPill = createPillTag(chartGroup, {
      id: 'slide06-atm-pill',
      x: cx + 280,
      y: cy + 92,
      text: '同期全台 ATM：2.42 萬 → 3.31 萬台（+37%，密度全球前三）',
      variant: 'outline',
      fontSize: 18,
      height: 36,
      paddingX: 26,
    });
    atmPill.rect.setAttribute('fill', THEME.yellowSoft);
    atmPill.rect.setAttribute('stroke', THEME.yellow);
    atmPill.group.setAttribute('transform', `translate(${cx + 30 + atmPill.width / 2}, ${cy + 92})`);

    const plotLeft = cx + 98;
    const plotRight = cx + cw - 98;
    const plotTop = cy + 132;
    const plotBottom = cy + 356;
    const plotW = plotRight - plotLeft;
    const plotH = plotBottom - plotTop;
    const toX = (i) => plotLeft + 44 + ((plotW - 88) * i) / (TW_FINANCE.length - 1);
    const toYEmp = (v) => plotBottom - ((v - 34) / 12) * plotH;
    const toYGdp = (v) => plotBottom - ((v - 0.6) / 1.2) * plotH;

    // 格線與左右雙軸刻度
    [0, 1, 2, 3].forEach((step) => {
      const ratio = step / 3;
      const yy = plotBottom - ratio * plotH;
      chartGroup.appendChild(
        createSvgEl('line', {
          x1: plotLeft,
          y1: yy,
          x2: plotRight,
          y2: yy,
          stroke: step === 0 ? THEME.ink : THEME.dotColor,
          'stroke-width': step === 0 ? 3 : 2,
          ...(step === 0 ? {} : { 'stroke-dasharray': '8 8' }),
        }),
      );
      const empVal = 34 + step * 4;
      const gdpVal = (0.6 + step * 0.4).toFixed(1);

      const lTxt = createSvgEl('text', {
        x: plotLeft - 12,
        y: yy,
        fill: THEME.green,
        'font-family': THEME.fontFamily,
        'font-size': 17,
        'font-weight': 700,
        'text-anchor': 'end',
        'dominant-baseline': 'central',
      });
      lTxt.textContent = `${empVal}萬`;
      chartGroup.appendChild(lTxt);

      const rTxt = createSvgEl('text', {
        x: plotRight + 12,
        y: yy,
        fill: THEME.blue,
        'font-family': THEME.fontFamily,
        'font-size': 17,
        'font-weight': 700,
        'text-anchor': 'start',
        'dominant-baseline': 'central',
      });
      rTxt.textContent = `${gdpVal}兆`;
      chartGroup.appendChild(rTxt);
    });

    // 藍色產值長條
    const barEls = [];
    const gdpLabels = createSvgEl('g', { id: 'slide06-gdp-labels' });
    TW_FINANCE.forEach((d, i) => {
      const px = toX(i);
      const bw = 54;
      const by = toYGdp(d.gdp);
      const bh = plotBottom - by;

      const bar = createSvgEl('rect', {
        x: px - bw / 2,
        y: by,
        width: bw,
        height: bh,
        rx: 7,
        fill: `rgba(30, 100, 216, ${(0.22 + i * 0.04).toFixed(2)})`,
        stroke: THEME.blue,
        'stroke-width': 2,
      });
      chartGroup.appendChild(bar);
      barEls.push(bar);

      const gl = createSvgEl('text', {
        x: px,
        y: plotBottom - 12,
        fill: '#123D85',
        'font-family': THEME.fontFamily,
        'font-size': 16,
        'font-weight': 800,
        'text-anchor': 'middle',
      });
      gl.textContent = i === 5 ? `${d.gdp}兆` : `${d.gdp}`;
      gdpLabels.appendChild(gl);

      const yr = createSvgEl('text', {
        x: px,
        y: plotBottom + 28,
        fill: i === 5 ? THEME.ink : THEME.gray,
        'font-family': THEME.fontFamily,
        'font-size': 19,
        'font-weight': i === 5 ? 800 : 700,
        'text-anchor': 'middle',
      });
      yr.textContent = d.year;
      chartGroup.appendChild(yr);
    });
    chartGroup.appendChild(gdpLabels);

    // 綠色就業人數折線
    const empD = TW_FINANCE.map((d, i) => `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toYEmp(d.emp).toFixed(1)}`).join(' ');
    const empPath = createSvgEl('path', {
      d: empD,
      fill: 'none',
      stroke: THEME.green,
      'stroke-width': 5,
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
    });
    chartGroup.appendChild(empPath);
    const empDraw = prepareDrawPath(empPath);

    const empDots = createSvgEl('g', { id: 'slide06-emp-dots' });
    chartGroup.appendChild(empDots);
    TW_FINANCE.forEach((d, i) => {
      const px = toX(i);
      const py = toYEmp(d.emp);
      empDots.appendChild(createSvgEl('circle', { cx: px, cy: py, r: 7.5, fill: THEME.green, stroke: THEME.white, 'stroke-width': 2.5 }));
      const el = createSvgEl('text', {
        x: px,
        y: i === 5 ? py - 22 : py - 16,
        fill: '#0F5D3A',
        'font-family': THEME.fontFamily,
        'font-size': 18,
        'font-weight': 800,
        'text-anchor': 'middle',
      });
      el.textContent = `${d.emp}萬`;
      empDots.appendChild(el);
    });

    const roughCorr = createRoughHighlight(svg, chartGroup, {
      id: 'slide06-rough-corr',
      type: 'ellipse',
      x: cx + cw - 24 - rPill.width / 2,
      y: cy + 42,
      width: rPill.width + 24,
      height: 52,
      stroke: THEME.green,
      roughness: 1.4,
      seed: 66,
    });

    const footNote = createSvgEl('text', {
      x: cx + 30,
      y: cy + 426,
      fill: THEME.gray,
      'font-family': THEME.fontFamily,
      'font-size': 18,
      'font-weight': 600,
    });
    footNote.textContent = '結論：總人數緊跟經濟產值（+82%）成長至 43.5 萬，非被自動化消滅！（主計總處、金管會銀行局）';
    chartGroup.appendChild(footNote);

    // === 底部雙學者肖像（Step 2） ===
    const scholarsGroup = createSvgEl('g', { id: 'slide06-scholars' });
    svg.appendChild(scholarsGroup);

    createPortraitCard(svg, scholarsGroup, {
      id: 'slide06-acemoglu',
      x: 132,
      y: 760,
      width: 810,
      height: 122,
      imageHref: './images/people/daron-acemoglu.jpg',
      name: 'Daron Acemoglu｜MIT（2024 諾貝爾經濟學獎）',
      roleLines: ['技術走向非宿命！盲目砍人力只會傷勞工，', '真正拉動 GDP 的是能創造新任務的「親勞工 AI」。'],
      accent: THEME.green,
      avatarRadius: 40,
    });

    createPortraitCard(svg, scholarsGroup, {
      id: 'slide06-solow',
      x: 978,
      y: 760,
      width: 810,
      height: 122,
      imageHref: './images/people/robert-solow.jpg',
      name: 'Robert Solow（索羅）｜原 Ch10.2 & 10.3 經典奠基者',
      roleLines: ['關鍵不在自動化本身，而在於新技術能否', '「把經濟產值的餅做大」→ 答案藏在第二層與第三層！'],
      accent: THEME.blue,
      avatarRadius: 40,
    });

    const brandDots = createBrandDots(svg, { id: 'slide06-dots', x: 142, y: 952, r: 7, gap: 22 });
    brandDots.setAttribute('data-morph-id', 'brand-dots');
    brandDots.setAttribute('data-morph-type', 'group');

    // === 動畫設定 ===
    gsap.set(barEls, { scaleY: 0, transformOrigin: 'bottom center' });
    gsap.set([gdpLabels, empDots, roughCorr, scholarsGroup], { autoAlpha: 0 });
    gsap.set(scholarsGroup, { y: 18 });

    const tl = gsap.timeline({ paused: true });
    tl.addLabel('step-0', 0);

    tl.to(barEls, { scaleY: 1, duration: 0.42, stagger: 0.07, ease: 'back.out(1.1)' })
      .to(gdpLabels, { autoAlpha: 1, duration: 0.25 }, '-=0.18')
      .to(empDraw.pathEl, { strokeDashoffset: 0, duration: 0.6, ease: 'power2.inOut' }, '-=0.1')
      .to(empDots, { autoAlpha: 1, duration: 0.28 }, '-=0.2')
      .to(roughCorr, { autoAlpha: 1, duration: 0.26 })
      .addLabel('step-1');

    tl.to(scholarsGroup, { autoAlpha: 1, y: 0, duration: 0.36, ease: 'power2.out' }).addLabel('step-2');

    return {
      timeline: tl,
      labels: ['step-0', 'step-1', 'step-2'],
    };
  },
};
