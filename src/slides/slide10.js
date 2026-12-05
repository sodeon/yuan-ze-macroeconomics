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
} from '../components.js';

export default {
  id: 'slide-10',
  title: '第二層真案例（下）：Duolingo（DUOL）× Lovable / Cursor',
  notes: {
    'step-0':
      '再看兩個跟大二生距離更近的真實案例：每天滑手機都看得到的 Duolingo（多鄰國），以及打破人類軟體史營收增速紀錄的 Lovable 與 Cursor！',
    'step-1':
      '先看 Duolingo：以前請母語外師 1 對 1 視訊練口說，每小時要 500 到 1,500 元，95% 學生根本負擔不起。Duolingo 用 AI 角色「Lily」把每次口說對話成本壓到不到幾分美金，2026 年甚至把高價 Max 的 AI 家教直接下放給一般 Super 訂戶，營收突破 10.4 億美元、日活躍用戶衝到 6,490 萬人、付費訂戶達 1,310 萬！',
    'step-2':
      '右邊看 Lovable 與 Cursor：過去小診所、彰化中小工廠想做一套客製內部軟體根本養不起工程師；Lovable 讓不懂程式的人靠對話生出可上線 App，一年內 ARR 從 2 億衝到 6 億美元（估值 133 億）；Cursor 更從 10 億飆至 40 億美元 ARR、獲 SpaceX 以 600 億美元併購！這也呼應 Part 1：原本破億資產才享有的私人銀行分析，正因 AI 抹平成本而開始普惠大眾！',
  },
  mount(container) {
    const svg = createStageSvg('svg-slide-10');
    container.appendChild(svg);

    createSlideHeader(svg, {
      id: 'slide10-header',
      eyebrow: '09 真實案例（下） · Part C 成本牆倒塌',
      eyebrowVariant: 'blue',
      title: '第二層真實商業佐證（下）：1 對 1 外師家教 × 人人做專屬軟體',
      subtitle: '一個讓大二生每天都在用的 App，加上兩家打破人類史上營收增速紀錄的軟體超級獨角獸',
      timeTag: 'Slide 10 · 預估 4 min',
      titleSize: 44,
    });

    // === 左卡：Duolingo ===
    const duolGroup = createSvgEl('g', { id: 'slide10-duol' });
    svg.appendChild(duolGroup);

    createCardShell(duolGroup, {
      id: 'slide10-duol-box',
      x: 132,
      y: 280,
      width: 804,
      height: 516,
      rx: 24,
      fill: THEME.white,
      stroke: THEME.green,
      strokeWidth: 3.5,
      topBarColor: THEME.green,
    });

    const duolLogo = createLogoBadge(duolGroup, {
      id: 'slide10-duol-logo',
      x: 164,
      y: 314,
      size: 62,
      href: './images/logos/duolingo.svg',
    });
    duolLogo.querySelector('image').setAttribute('style', 'filter: invert(55%) sepia(92%) saturate(600%) hue-rotate(50deg);');

    const duolName = createSvgEl('text', {
      x: 244,
      y: 342,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 30,
      'font-weight': 800,
    });
    duolName.textContent = 'Duolingo（多鄰國）';
    duolGroup.appendChild(duolName);

    const duolTick = createSvgEl('text', {
      x: 244,
      y: 372,
      fill: THEME.gray,
      'font-family': THEME.fontFamily,
      'font-size': 19,
      'font-weight': 700,
    });
    duolTick.textContent = 'NASDAQ: DUOL｜富豪專屬 1 對 1 外師壓到幾分美金';
    duolGroup.appendChild(duolTick);

    const duolBadge = createPillTag(duolGroup, {
      id: 'slide10-duol-badge',
      x: 820,
      y: 344,
      text: '1,310 萬付費訂戶',
      variant: 'green',
      fontSize: 18,
      height: 40,
      paddingX: 26,
    });
    duolBadge.group.setAttribute('transform', `translate(${906 - duolBadge.width / 2}, 344)`);

    addTextLines(duolGroup, {
      x: 164,
      y: 416,
      lines: [
        '【以前為何不划算】真人母語外師 1 對 1 視訊練口說每小時 500~1,500',
        '元，95% 學生根本請不起，傳統 App 只能做死板選擇題。',
        '【AI 抹平成本後】推出 AI 角色「Lily」24h 即時視訊練口說！因推論',
        '成本跌破幾分美金，2026 直接把高價 Max 家教下放標準 Super 方案！',
      ],
      fontSize: 20.5,
      lineHeight: 33,
      fill: THEME.ink,
      fontWeight: 600,
    });

    // Duolingo 營運三張 KPI 卡
    const kpiBg = createCardShell(duolGroup, {
      id: 'slide10-duol-kpi-bg',
      x: 164,
      y: 556,
      width: 740,
      height: 214,
      rx: 18,
      fill: THEME.bgPaper,
      stroke: THEME.border,
      strokeWidth: 2,
      shadow: false,
    }).group;

    const kpiHeader = createSvgEl('text', {
      x: 188,
      y: 590,
      fill: THEME.gray,
      'font-family': THEME.fontFamily,
      'font-size': 18,
      'font-weight': 700,
    });
    kpiHeader.textContent = 'Duolingo 關鍵營運里程碑（2025–2026 Q3）';
    kpiBg.appendChild(kpiHeader);

    const kpiProfit = createSvgEl('text', {
      x: 880,
      y: 590,
      fill: THEME.green,
      'font-family': THEME.fontFamily,
      'font-size': 18,
      'font-weight': 800,
      'text-anchor': 'end',
    });
    kpiProfit.textContent = '2025 淨利 4.14 億美元';
    kpiBg.appendChild(kpiProfit);

    const kpis = [
      { val: '$10.4億', sub: '2025 年營收破十億', color: THEME.green, x: 188 },
      { val: '6,490萬', sub: '2026 Q3 日活躍用戶', color: THEME.blue, x: 428 },
      { val: '1,310萬', sub: '2026 Q3 付費訂戶', color: THEME.ink, x: 668 },
    ];
    kpis.forEach((k, i) => {
      createCardShell(kpiBg, {
        id: `slide10-kpi-${i}`,
        x: k.x,
        y: 610,
        width: 212,
        height: 136,
        rx: 14,
        fill: THEME.white,
        stroke: THEME.border,
        strokeWidth: 2,
        shadow: false,
      });
      const vt = createSvgEl('text', {
        x: k.x + 106,
        y: 672,
        fill: k.color,
        'font-family': THEME.fontFamily,
        'font-size': 42,
        'font-weight': 900,
        'text-anchor': 'middle',
      });
      vt.textContent = k.val;
      kpiBg.appendChild(vt);

      const st = createSvgEl('text', {
        x: k.x + 106,
        y: 716,
        fill: THEME.gray,
        'font-family': THEME.fontFamily,
        'font-size': 17,
        'font-weight': 700,
        'text-anchor': 'middle',
      });
      st.textContent = k.sub;
      kpiBg.appendChild(st);
    });

    // === 右卡：Lovable & Cursor ===
    const lcGroup = createSvgEl('g', { id: 'slide10-lc' });
    svg.appendChild(lcGroup);

    createCardShell(lcGroup, {
      id: 'slide10-lc-box',
      x: 984,
      y: 280,
      width: 804,
      height: 516,
      rx: 24,
      fill: THEME.white,
      stroke: THEME.blue,
      strokeWidth: 3.5,
      topBarColor: THEME.blue,
    });

    createLogoBadge(lcGroup, {
      id: 'slide10-lovable-logo',
      x: 1016,
      y: 314,
      size: 58,
      href: './images/logos/lovable.png',
    });
    createLogoBadge(lcGroup, {
      id: 'slide10-cursor-logo',
      x: 1082,
      y: 314,
      size: 58,
      href: './images/logos/cursor.svg',
    });

    const lcName = createSvgEl('text', {
      x: 1156,
      y: 342,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 30,
      'font-weight': 800,
    });
    lcName.textContent = 'Lovable & Cursor';
    lcGroup.appendChild(lcName);

    const lcTick = createSvgEl('text', {
      x: 1156,
      y: 372,
      fill: THEME.gray,
      'font-family': THEME.fontFamily,
      'font-size': 18,
      'font-weight': 700,
    });
    lcTick.textContent = '解鎖「為 1 人或 50 人寫專屬軟體」長尾大浪';
    lcGroup.appendChild(lcTick);

    const lcBadge = createPillTag(lcGroup, {
      id: 'slide10-lc-badge',
      x: 1650,
      y: 344,
      text: '估值 $133億 / $600億',
      variant: 'blue',
      fontSize: 17,
      height: 40,
      paddingX: 24,
    });
    lcBadge.group.setAttribute('transform', `translate(${1758 - lcBadge.width / 2}, 344)`);

    addTextLines(lcGroup, {
      x: 1016,
      y: 416,
      lines: [
        '【以前為何不划算】小診所、中小工廠或個人創業者想做一套客製',
        '內部軟體，養 3 名工程師一年燒數百萬，經濟上完全沒人接單。',
        '【AI 抹平成本後】Lovable 讓不懂程式的人靠對話生出可上線 App；',
        'Cursor 讓 1 位工程師抵 10 人，徹底引爆長尾微軟體（Micro-SaaS）！',
      ],
      fontSize: 20.5,
      lineHeight: 33,
      fill: THEME.ink,
      fontWeight: 600,
    });

    // ARR 橫條爆發圖
    const arrBg = createCardShell(lcGroup, {
      id: 'slide10-arr-bg',
      x: 1016,
      y: 556,
      width: 740,
      height: 214,
      rx: 18,
      fill: THEME.bgPaper,
      stroke: THEME.border,
      strokeWidth: 2,
      shadow: false,
    }).group;

    const arrH = createSvgEl('text', {
      x: 1040,
      y: 590,
      fill: THEME.gray,
      'font-family': THEME.fontFamily,
      'font-size': 18,
      'font-weight': 700,
    });
    arrH.textContent = '年化經常性營收 ARR 爆發軌跡（美元）';
    arrBg.appendChild(arrH);

    const arrSub = createSvgEl('text', {
      x: 1732,
      y: 590,
      fill: THEME.blue,
      'font-family': THEME.fontFamily,
      'font-size': 18,
      'font-weight': 800,
      'text-anchor': 'end',
    });
    arrSub.textContent = '打破史上最快軟體成長紀錄';
    arrBg.appendChild(arrSub);

    // Lovable rows
    addTextLines(arrBg, {
      x: 1040,
      y: 632,
      lines: ['Lovable', '估值 $133 億'],
      fontSize: 20,
      lineHeight: 24,
      fill: THEME.ink,
      fontWeight: 800,
    });
    const lovBar25 = createSvgEl('rect', { x: 1172, y: 612, width: 88, height: 22, rx: 6, fill: 'rgba(229,57,53,0.32)' });
    const lovBar26 = createSvgEl('rect', { x: 1172, y: 640, width: 264, height: 26, rx: 6, fill: THEME.red });
    arrBg.appendChild(lovBar25);
    arrBg.appendChild(lovBar26);

    const lovLbls = createSvgEl('g');
    arrBg.appendChild(lovLbls);
    const l25 = createSvgEl('text', { x: 1272, y: 629, fill: THEME.gray, 'font-family': THEME.fontFamily, 'font-size': 17, 'font-weight': 700 });
    l25.textContent = '2025底 $2 億';
    const l26 = createSvgEl('text', { x: 1448, y: 659, fill: THEME.red, 'font-family': THEME.fontFamily, 'font-size': 20, 'font-weight': 900 });
    l26.textContent = '2026底 $6 億 ARR（3x）';
    lovLbls.appendChild(l25);
    lovLbls.appendChild(l26);

    arrBg.appendChild(createSvgEl('line', { x1: 1040, y1: 682, x2: 1732, y2: 682, stroke: THEME.border, 'stroke-width': 1.5 }));

    // Cursor rows
    addTextLines(arrBg, {
      x: 1040,
      y: 718,
      lines: ['Cursor', '併購 $600 億'],
      fontSize: 20,
      lineHeight: 24,
      fill: THEME.ink,
      fontWeight: 800,
    });
    const curBar25 = createSvgEl('rect', { x: 1172, y: 698, width: 108, height: 22, rx: 6, fill: 'rgba(30,100,216,0.32)' });
    const curBar26 = createSvgEl('rect', { x: 1172, y: 726, width: 416, height: 26, rx: 6, fill: THEME.blue });
    arrBg.appendChild(curBar25);
    arrBg.appendChild(curBar26);

    const c25 = createSvgEl('text', { x: 1292, y: 715, fill: THEME.gray, 'font-family': THEME.fontFamily, 'font-size': 17, 'font-weight': 700 });
    c25.textContent = '2025底 $10 億';
    const c26 = createSvgEl('text', { x: 1600, y: 745, fill: THEME.blue, 'font-family': THEME.fontFamily, 'font-size': 20, 'font-weight': 900 });
    c26.textContent = '$40 億（4x）';
    lovLbls.appendChild(c25);
    lovLbls.appendChild(c26);

    // === 底部呼應 Part 1 橫幅 ===
    const footerGroup = createSvgEl('g', { id: 'slide10-footer' });
    svg.appendChild(footerGroup);
    footerGroup.appendChild(
      createSvgEl('rect', {
        x: 132,
        y: 822,
        width: 1656,
        height: 92,
        rx: 18,
        fill: THEME.blueSoft,
        stroke: THEME.blue,
        'stroke-width': 3,
      }),
    );
    addTextLines(footerGroup, {
      x: 960,
      y: 860,
      lines: [
        '第二層收尾（呼應 Part 1 高資產管理）：就像 Duolingo 把富豪專屬外師普及給 6,490 萬人、Lovable 讓小公司擁有客製軟體——',
        '原本「資產破億」才享有的私人銀行分析能力，正因 AI 抹平邊際成本而開始向下普惠！接下來進入第三層：全新 Frontier！',
      ],
      fontSize: 22,
      lineHeight: 33,
      fill: THEME.ink,
      fontWeight: 700,
      anchor: 'middle',
    });

    const brandDots = createBrandDots(svg, { id: 'slide10-dots', x: 142, y: 952, r: 7, gap: 22 });
    brandDots.setAttribute('data-morph-id', 'brand-dots');
    brandDots.setAttribute('data-morph-type', 'group');

    // === 動畫設定 ===
    gsap.set([duolGroup, lcGroup, footerGroup], { autoAlpha: 0, y: 20 });
    gsap.set([lovBar25, lovBar26, curBar25, curBar26], { scaleX: 0, transformOrigin: 'left center' });
    gsap.set(lovLbls, { autoAlpha: 0 });

    const tl = gsap.timeline({ paused: true });
    tl.addLabel('step-0', 0);

    tl.to(duolGroup, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'back.out(1.15)' }).addLabel('step-1');

    tl.to(lcGroup, { autoAlpha: 1, y: 0, duration: 0.36, ease: 'power2.out' })
      .to([lovBar25, lovBar26, curBar25, curBar26], { scaleX: 1, duration: 0.48, stagger: 0.1, ease: 'power2.out' })
      .to(lovLbls, { autoAlpha: 1, duration: 0.25 }, '-=0.18')
      .to(footerGroup, { autoAlpha: 1, y: 0, duration: 0.34, ease: 'power2.out' }, '-=0.1')
      .addLabel('step-2');

    return {
      timeline: tl,
      labels: ['step-0', 'step-1', 'step-2'],
    };
  },
};
