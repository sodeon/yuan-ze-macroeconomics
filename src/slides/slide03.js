import gsap from 'gsap';
import { Code2, Cpu } from 'lucide';
import {
  THEME,
  addTextLines,
  createArrowPath,
  createBrandDots,
  createCardShell,
  createIcon,
  createPortraitCard,
  createSlideHeader,
  createStageSvg,
  createSvgEl,
  prepareDrawPath,
} from '../components.js';

export default {
  id: 'slide-03',
  title: '寫程式第一個被革掉：一年之間，大神從看 Code 到不看 Code',
  notes: {
    'step-0':
      '很多商管與經濟系同學以為「以後轉碼就安全了」，其實恰恰相反——連寫出 AI 的頂尖工程師自己，工作方式在短短 12 個月內就被徹底翻轉。',
    'step-1':
      '一年前，大神們仍是 80% 手寫程式碼、對 AI 產出的每一行逐行 Code Review；但到了今天，Claude Code 之父 Boris Cherny 公開說已數個月沒手寫一行 code，Andrej Karpathy 一年內也翻轉成 80% 交給 Agent 執行，矽谷更出現「關燈軟體工廠（Dark Factory）」，只寫規格與自動化測試、不再逐行看 code！',
    'step-2':
      '為什麼是寫程式最先被革掉？因為它有最短的「驗證迴圈（Verification Loop）」——程式碼一秒編譯跑測試就知道對錯，AI 可以無限自我修正。記住這個通用法則：凡是純數位、規則清楚、驗證極快的工作最先被 AI 接管；同時切記，沒做好驗證就不看 Code，反而會累積沒人敢修的黑盒災難！',
  },
  mount(container) {
    const svg = createStageSvg('svg-slide-03');
    container.appendChild(svg);

    createSlideHeader(svg, {
      id: 'slide03-header',
      eyebrow: '02 典範翻轉 · Part A 開場引爆',
      eyebrowVariant: 'red',
      title: '寫程式第一個被革掉：一年之間，大神已不再看 Code',
      subtitle: '不是寫程式最簡單，恰恰相反——因為它「驗證迴圈最短」，成了 AI 全面接管的第一張骨牌',
      timeTag: 'Slide 03 · 預估 4 min',
      titleSize: 48,
    });

    // === 左卡：1 年前（2025） ===
    const leftGroup = createSvgEl('g', { id: 'slide03-before' });
    svg.appendChild(leftGroup);

    createCardShell(leftGroup, {
      id: 'slide03-before-box',
      x: 132,
      y: 286,
      width: 750,
      height: 318,
      rx: 24,
      fill: THEME.white,
      stroke: THEME.ink,
      topBarColor: THEME.gray,
    });

    createIcon(leftGroup, Code2, {
      id: 'slide03-icon-before',
      x: 196,
      y: 364,
      size: 32,
      stroke: THEME.white,
      badgeBg: THEME.gray,
      badgeRadius: 30,
    });

    const leftTitle = createSvgEl('text', {
      x: 246,
      y: 374,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 32,
      'font-weight': 800,
    });
    leftTitle.textContent = '1 年前（2025）：AI 是「副駕駛」';
    leftGroup.appendChild(leftTitle);

    addTextLines(leftGroup, {
      x: 174,
      y: 440,
      lines: [
        '• 工程師手寫 80% 程式碼，AI 幫忙自動補完 20%',
        '• AI 產出的每一段 Code，大神都還會逐行 Code Review',
        '• 核心壁壘：語法熟練度、刷題速度、手寫除錯功力',
      ],
      fontSize: 24,
      lineHeight: 48,
      fill: THEME.ink,
      fontWeight: 600,
    });

    // 中間翻轉箭頭
    const flipArrow = createArrowPath(svg, {
      id: 'slide03-flip-arrow',
      d: 'M 898 445 L 1018 445',
      headPoints: '1000,432 1020,445 1000,458',
      stroke: THEME.red,
    });
    const flipShaft = prepareDrawPath(flipArrow.shaft);
    const flipHead = prepareDrawPath(flipArrow.head);

    const flipLbl = createSvgEl('text', {
      x: 958,
      y: 422,
      fill: THEME.red,
      'font-family': THEME.fontFamily,
      'font-size': 21,
      'font-weight': 800,
      'text-anchor': 'middle',
    });
    flipLbl.textContent = '僅 12 個月';
    svg.appendChild(flipLbl);

    // === 右卡：今天（2026）Dark Software Factory ===
    const rightGroup = createSvgEl('g', { id: 'slide03-after' });
    svg.appendChild(rightGroup);

    createCardShell(rightGroup, {
      id: 'slide03-after-box',
      x: 1038,
      y: 286,
      width: 750,
      height: 318,
      rx: 24,
      fill: THEME.redSoft,
      stroke: THEME.red,
      strokeWidth: 4,
      topBarColor: THEME.red,
    });

    createIcon(rightGroup, Cpu, {
      id: 'slide03-icon-after',
      x: 1102,
      y: 364,
      size: 32,
      stroke: THEME.white,
      badgeBg: THEME.red,
      badgeRadius: 30,
    });

    const rightTitle = createSvgEl('text', {
      x: 1152,
      y: 374,
      fill: THEME.red,
      'font-family': THEME.fontFamily,
      'font-size': 32,
      'font-weight': 800,
    });
    rightTitle.textContent = '今天（2026）：關燈軟體工廠';
    rightGroup.appendChild(rightTitle);

    addTextLines(rightGroup, {
      x: 1080,
      y: 440,
      lines: [
        '• 比例徹底倒轉：80%~100% 由 AI Agent 自主撰寫修正',
        '• 大神不再逐行讀 Code，改寫「規格、約束與自動測試」',
        '• 核心壁壘：意圖定義（Intent）＋ 系統驗收架構',
      ],
      fontSize: 24,
      lineHeight: 48,
      fill: THEME.ink,
      fontWeight: 700,
    });

    // === 雙大神肖像對比（Step 1） ===
    const peopleGroup = createSvgEl('g', { id: 'slide03-people' });
    svg.appendChild(peopleGroup);

    createPortraitCard(svg, peopleGroup, {
      id: 'slide03-boris',
      x: 132,
      y: 636,
      width: 810,
      height: 146,
      imageHref: './images/people/boris-cherny.jpg',
      name: 'Boris Cherny｜Anthropic Claude Code 創造者',
      roleLines: [
        '公開表示已數個月「未手寫過一行程式碼」，100% 由 AI Agent 產出，',
        '自己轉型為設計多代理協作與自動化驗證迴圈的指揮官。',
      ],
      accent: THEME.red,
      avatarRadius: 46,
    });

    createPortraitCard(svg, peopleGroup, {
      id: 'slide03-karpathy',
      x: 978,
      y: 636,
      width: 810,
      height: 146,
      imageHref: './images/people/andrej-karpathy.jpg',
      name: 'Andrej Karpathy｜前 Tesla AI 總監 / OpenAI 共同創辦人',
      roleLines: [
        '短短一年內從 80% 手寫徹底翻轉為 80% Agent 自主執行，',
        '直言「自電腦發明以來一行行敲進編輯器的時代已經結束」。',
      ],
      accent: THEME.blue,
      avatarRadius: 46,
    });

    // === 底部驗證迴圈定律橫幅（Step 2） ===
    const lawGroup = createSvgEl('g', { id: 'slide03-law' });
    svg.appendChild(lawGroup);

    lawGroup.appendChild(
      createSvgEl('rect', {
        x: 132,
        y: 814,
        width: 1656,
        height: 102,
        rx: 18,
        fill: THEME.ink,
      }),
    );

    addTextLines(lawGroup, {
      x: 960,
      y: 854,
      lines: [
        '通用判別法則（驗證迴圈定律）：凡是「純數位、規則清楚、1 秒測試就知道對錯」的工作最先被 AI 接管',
        '關鍵但書：沒做好自動化驗證就不看 Code，只會累積沒人敢修的黑盒維護災難！（對應 Ch10.1 熊彼特創造性破壞）',
      ],
      fontSize: 23,
      lineHeight: 34,
      fill: THEME.white,
      fontWeight: 700,
      anchor: 'middle',
    });

    const brandDots = createBrandDots(svg, { id: 'slide03-dots', x: 142, y: 952, r: 7, gap: 22 });
    brandDots.setAttribute('data-morph-id', 'brand-dots');
    brandDots.setAttribute('data-morph-type', 'group');

    // === 動畫設定 ===
    gsap.set([flipLbl, rightGroup, peopleGroup], { autoAlpha: 0 });
    gsap.set(rightGroup, { x: 26 });
    gsap.set(peopleGroup, { y: 20 });
    gsap.set(lawGroup, { autoAlpha: 0, y: 20 });

    const tl = gsap.timeline({ paused: true });
    tl.addLabel('step-0', 0);

    tl.to(flipShaft.pathEl, { strokeDashoffset: 0, duration: 0.35, ease: 'power2.inOut' })
      .to(flipHead.pathEl, { strokeDashoffset: 0, duration: 0.14 }, '-=0.06')
      .to(flipLbl, { autoAlpha: 1, duration: 0.2 }, '-=0.25')
      .to(rightGroup, { autoAlpha: 1, x: 0, duration: 0.42, ease: 'back.out(1.2)' }, '-=0.1')
      .to(peopleGroup, { autoAlpha: 1, y: 0, duration: 0.38, ease: 'power2.out' }, '-=0.15')
      .addLabel('step-1');

    tl.to(lawGroup, { autoAlpha: 1, y: 0, duration: 0.38, ease: 'power2.out' }).addLabel('step-2');

    return {
      timeline: tl,
      labels: ['step-0', 'step-1', 'step-2'],
    };
  },
};
