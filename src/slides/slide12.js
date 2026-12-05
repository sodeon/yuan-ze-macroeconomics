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

const STRIPE_VAL = [
  { year: '2023', val: 500, label: '$500億' },
  { year: '2025初', val: 915, label: '$915億' },
  { year: '2026初', val: 1590, label: '$1,590億' },
  { year: '2026底', val: 2000, label: '~$2,000億' },
];

export default {
  id: 'slide-12',
  title: 'Frontier 2：A2A 機器經濟與「寇斯奇點」（Stripe × 超級人效鐵證）',
  notes: {
    'step-0':
      '第二個全新物種：Agent-to-Agent（A2A）機器經濟。過去五千年，市場裡 100% 的買家、賣家與簽約者都是人類；但 2026 年底層金融協議已經讓 AI 代理人擁有了自己的錢包！',
    'step-1':
      '看左邊 Stripe 的真實動作：與 OpenAI 共同推出 Agentic Commerce Protocol（ACP），並收購穩定幣軌道 Bridge 與模型路由 OpenRouter，把「金流＋算力流」合而為一！資本市場怎麼回應？Stripe 私募估值從 2023 年低谷 500 億美元一路反彈逼近 2,000 億美元！',
    'step-2':
      '右邊對接諾貝爾獎得主 Ronald Coase《廠商的本質》：公司存在是因為去外部找人簽約的「交易成本」太高；當 AI 把交易成本壓到趨近於零，企業走向極端兩極化——看人均產值鐵證：傳統財星 500 強人均約 50 萬美元，Cursor 只用 300 人做到 40 億美元 ARR，人均 1,330 萬美元、足足是 26 倍！以前做 40 億營收要養 15,000 人，現在只要 300 人！',
  },
  mount(container) {
    const svg = createStageSvg('svg-slide-12');
    container.appendChild(svg);

    createSlideHeader(svg, {
      id: 'slide12-header',
      eyebrow: '11 全新物種 2 · Part D 第三層 Frontier',
      eyebrowVariant: 'green',
      title: '第三層 Frontier 2：A2A 機器經濟 × 「寇斯奇點」的企業重組鐵證',
      subtitle: '當 AI 代理擁有了獨立錢包與支付協議，交易成本趨近於零——傳統大公司的組織邏輯正被徹底改寫',
      timeTag: 'Slide 12 · 預估 3 min',
      titleSize: 44,
    });

    // === 左卡：Stripe 估值反彈與 A2A 基建（Step 1） ===
    const stripeGroup = createSvgEl('g', { id: 'slide12-stripe' });
    svg.appendChild(stripeGroup);

    createCardShell(stripeGroup, {
      id: 'slide12-stripe-box',
      x: 132,
      y: 280,
      width: 804,
      height: 518,
      rx: 24,
      fill: THEME.white,
      stroke: '#635BFF',
      strokeWidth: 3.5,
      topBarColor: '#635BFF',
    });

    const stripeLogo = createLogoBadge(stripeGroup, {
      id: 'slide12-stripe-logo',
      x: 164,
      y: 314,
      size: 62,
      href: './images/logos/stripe.svg',
    });
    stripeLogo.querySelector('image').setAttribute('style', 'filter: invert(36%) sepia(87%) saturate(2200%) hue-rotate(228deg);');

    const sName = createSvgEl('text', {
      x: 244,
      y: 342,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 30,
      'font-weight': 800,
    });
    sName.textContent = 'Stripe';
    stripeGroup.appendChild(sName);

    const sSub = createSvgEl('text', {
      x: 244,
      y: 372,
      fill: THEME.gray,
      'font-family': THEME.fontFamily,
      'font-size': 19,
      'font-weight': 700,
    });
    sSub.textContent = '全球金流巨頭｜打造 AI 代理人的金融底層';
    stripeGroup.appendChild(sSub);

    const sPill = createPillTag(stripeGroup, {
      id: 'slide12-stripe-pill',
      x: 800,
      y: 344,
      text: '估值逼近 $2,000 億',
      variant: 'blue',
      fontSize: 18,
      height: 40,
      paddingX: 26,
    });
    sPill.rect.setAttribute('fill', '#635BFF');
    sPill.group.setAttribute('transform', `translate(${906 - sPill.width / 2}, 344)`);

    addTextLines(stripeGroup, {
      x: 164,
      y: 416,
      lines: [
        '• 與 OpenAI 共推 Agentic Commerce Protocol（ACP），讓 AI 代理人',
        '  擁有獨立錢包與支付權限，0.3 秒自動比價、買算力、發包與結算',
        '• 收購穩定幣基建 Bridge ＋ 模型路由 OpenRouter，打通金流與算力流',
      ],
      fontSize: 20.5,
      lineHeight: 33,
      fill: THEME.ink,
      fontWeight: 600,
    });

    // Stripe 估值走勢圖
    const sx = 164;
    const sy = 532;
    const sw = 740;
    const sh = 240;
    createCardShell(stripeGroup, {
      id: 'slide12-s-chart-bg',
      x: sx,
      y: sy,
      width: sw,
      height: sh,
      rx: 18,
      fill: THEME.bgPaper,
      stroke: THEME.border,
      strokeWidth: 2,
      shadow: false,
    });

    const st1 = createSvgEl('text', { x: sx + 22, y: sy + 32, fill: THEME.gray, 'font-family': THEME.fontFamily, 'font-size': 18, 'font-weight': 700 });
    st1.textContent = 'Stripe 私募估值反彈軌跡（億美元）';
    stripeGroup.appendChild(st1);
    const st2 = createSvgEl('text', { x: sx + sw - 22, y: sy + 32, fill: '#635BFF', 'font-family': THEME.fontFamily, 'font-size': 18, 'font-weight': 800, 'text-anchor': 'end' });
    st2.textContent = 'AI 金流＋穩定幣雙引擎（4x）';
    stripeGroup.appendChild(st2);

    const pL = sx + 68;
    const pR = sx + sw - 68;
    const pT = sy + 68;
    const pB = sy + sh - 44;
    const toX = (i) => pL + ((pR - pL) * i) / (STRIPE_VAL.length - 1);
    const toY = (v) => pB - (v / 2200) * (pB - pT);

    stripeGroup.appendChild(createSvgEl('line', { x1: pL - 26, y1: pB, x2: pR + 26, y2: pB, stroke: THEME.ink, 'stroke-width': 2.5 }));

    const sAreaPts = [
      `${toX(0).toFixed(1)},${pB}`,
      ...STRIPE_VAL.map((d, i) => `${toX(i).toFixed(1)},${toY(d.val).toFixed(1)}`),
      `${toX(3).toFixed(1)},${pB}`,
    ].join(' ');
    const sArea = createSvgEl('polygon', { points: sAreaPts, fill: 'rgba(99, 91, 255, 0.14)' });
    stripeGroup.appendChild(sArea);

    const sLineD = STRIPE_VAL.map((d, i) => `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toY(d.val).toFixed(1)}`).join(' ');
    const sPath = createSvgEl('path', { d: sLineD, fill: 'none', stroke: '#635BFF', 'stroke-width': 4.8, 'stroke-linecap': 'round' });
    stripeGroup.appendChild(sPath);
    const sDraw = prepareDrawPath(sPath);

    const sDots = createSvgEl('g', { id: 'slide12-stripe-dots' });
    stripeGroup.appendChild(sDots);
    STRIPE_VAL.forEach((d, i) => {
      const px = toX(i);
      const py = toY(d.val);
      sDots.appendChild(createSvgEl('circle', { cx: px, cy: py, r: 7.5, fill: i === 3 ? THEME.green : '#635BFF', stroke: THEME.white, 'stroke-width': 2.5 }));
      const lt = createSvgEl('text', {
        x: i === 3 ? px - 8 : px,
        y: py - 15,
        fill: i === 3 ? THEME.green : '#635BFF',
        'font-family': THEME.fontFamily,
        'font-size': 20,
        'font-weight': 800,
        'text-anchor': 'middle',
      });
      lt.textContent = d.label;
      sDots.appendChild(lt);

      const yr = createSvgEl('text', {
        x: px,
        y: pB + 28,
        fill: i === 3 ? THEME.ink : THEME.gray,
        'font-family': THEME.fontFamily,
        'font-size': 18,
        'font-weight': i === 3 ? 800 : 600,
        'text-anchor': 'middle',
      });
      yr.textContent = d.year;
      stripeGroup.appendChild(yr);
    });

    // === 右卡：寇斯奇點 × 26 倍人均產值鐵證（Step 2） ===
    const coaseGroup = createSvgEl('g', { id: 'slide12-coase' });
    svg.appendChild(coaseGroup);

    createCardShell(coaseGroup, {
      id: 'slide12-coase-box',
      x: 984,
      y: 280,
      width: 804,
      height: 518,
      rx: 24,
      fill: THEME.white,
      stroke: THEME.green,
      strokeWidth: 3.5,
      topBarColor: THEME.green,
    });

    createPortraitCard(svg, coaseGroup, {
      id: 'slide12-coase-portrait',
      x: 1012,
      y: 312,
      width: 748,
      height: 122,
      imageHref: './images/people/ronald-coase.jpg',
      name: 'Ronald Coase（寇斯）｜1991 諾獎《廠商的本質》',
      roleLines: [
        '公司存在是因為外部找人簽約的「交易成本」太高；',
        'AI 把交易成本壓向零，企業裂成巨頭 vs. 超精悍小團隊！',
      ],
      accent: THEME.green,
      avatarRadius: 40,
    });

    // 人均產值 26 倍橫條圖
    const rx = 1012;
    const ry = 458;
    const rw = 748;
    const rh = 314;
    createCardShell(coaseGroup, {
      id: 'slide12-rpe-bg',
      x: rx,
      y: ry,
      width: rw,
      height: rh,
      rx: 18,
      fill: THEME.bgPaper,
      stroke: THEME.border,
      strokeWidth: 2,
      shadow: false,
    });

    const rpeH = createSvgEl('text', { x: rx + 24, y: ry + 36, fill: THEME.ink, 'font-family': THEME.fontFamily, 'font-size': 22, 'font-weight': 800 });
    rpeH.textContent = '📊 企業規模重組鐵證：人均年產值比較（每位員工）';
    coaseGroup.appendChild(rpeH);

    const rows = [
      { name: '傳統財星 500 強平均', val: '~$50 萬美元', w: 28, color: THEME.gray, y: ry + 82 },
      { name: 'Lovable（~146 人創 $4 億階段）', val: '~$270 萬美元（5.4x）', w: 146, color: THEME.blue, y: ry + 162 },
      { name: 'Cursor（~300 人創 $40 億 ARR）', val: '~$1,330 萬美元（26x！）', w: 696, color: THEME.green, y: ry + 242 },
    ];
    const rpeBars = [];
    rows.forEach((r) => {
      const nl = createSvgEl('text', { x: rx + 24, y: r.y, fill: THEME.ink, 'font-family': THEME.fontFamily, 'font-size': 20, 'font-weight': 700 });
      nl.textContent = r.name;
      coaseGroup.appendChild(nl);

      const vl = createSvgEl('text', { x: rx + rw - 24, y: r.y, fill: r.color, 'font-family': THEME.fontFamily, 'font-size': 21, 'font-weight': 900, 'text-anchor': 'end' });
      vl.textContent = r.val;
      coaseGroup.appendChild(vl);

      coaseGroup.appendChild(createSvgEl('rect', { x: rx + 24, y: r.y + 12, width: 696, height: 24, rx: 12, fill: '#E8E5DD' }));
      const bar = createSvgEl('rect', { x: rx + 24, y: r.y + 12, width: r.w, height: 24, rx: 12, fill: r.color });
      coaseGroup.appendChild(bar);
      rpeBars.push(bar);
    });

    // === 底部震撼連結 ===
    const footerGroup = createSvgEl('g', { id: 'slide12-footer' });
    svg.appendChild(footerGroup);
    footerGroup.appendChild(
      createSvgEl('rect', {
        x: 132,
        y: 824,
        width: 1656,
        height: 88,
        rx: 18,
        fill: THEME.ink,
      }),
    );
    const ft = createSvgEl('text', {
      x: 960,
      y: 868,
      fill: THEME.white,
      'font-family': THEME.fontFamily,
      'font-size': 26,
      'font-weight': 800,
      'text-anchor': 'middle',
      'dominant-baseline': 'central',
    });
    ft.textContent = '震撼對比：過去做 40 億美元營收要養 15,000 名員工；AI 時代 Cursor 只用 300 人——這就是寇斯奇點的真實威力！';
    footerGroup.appendChild(ft);

    const brandDots = createBrandDots(svg, { id: 'slide12-dots', x: 142, y: 952, r: 7, gap: 22 });
    brandDots.setAttribute('data-morph-id', 'brand-dots');
    brandDots.setAttribute('data-morph-type', 'group');

    // === 動畫設定 ===
    gsap.set([stripeGroup, coaseGroup, footerGroup], { autoAlpha: 0, y: 20 });
    gsap.set([sArea, sDots], { autoAlpha: 0 });
    gsap.set(rpeBars, { scaleX: 0, transformOrigin: 'left center' });

    const tl = gsap.timeline({ paused: true });
    tl.addLabel('step-0', 0);

    tl.to(stripeGroup, { autoAlpha: 1, y: 0, duration: 0.36, ease: 'power2.out' })
      .to(sDraw.pathEl, { strokeDashoffset: 0, duration: 0.65, ease: 'power2.inOut' })
      .to([sArea, sDots], { autoAlpha: 1, duration: 0.28 }, '-=0.2')
      .addLabel('step-1');

    tl.to(coaseGroup, { autoAlpha: 1, y: 0, duration: 0.36, ease: 'power2.out' })
      .to(rpeBars, { scaleX: 1, duration: 0.55, stagger: 0.14, ease: 'power2.out' })
      .to(footerGroup, { autoAlpha: 1, y: 0, duration: 0.34, ease: 'power2.out' }, '-=0.12')
      .addLabel('step-2');

    return {
      timeline: tl,
      labels: ['step-0', 'step-1', 'step-2'],
    };
  },
};
