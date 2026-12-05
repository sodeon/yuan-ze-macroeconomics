import gsap from 'gsap';
import { ShieldAlert, ShieldCheck } from 'lucide';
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
  id: 'slide-07',
  title: '第二層起點：資安的經濟鐵律被 AI 一刀抹平',
  notes: {
    'step-0':
      '進入第二層之前，先看一個大家意想不到的例子：資安（Security）。世界上從來沒有絕對攻不破的保險箱，你家門鎖鎖匠三分鐘就能開，為什麼平常沒人撬？因為「破解的成本遠大於破解後能拿到的經濟利益」！',
    'step-1':
      'AI 把左邊的「認知與攻擊成本」一刀壓到趨近於零！自動找漏洞、寫變形惡意程式、客製化語音釣魚全由機器 24 小時掃射，不等式瞬間翻轉——2026 IBM 報告顯示每 4 起惡意入侵就有 1 起由 AI 驅動，單次外洩平均損失突破 600 萬美元！',
    'step-2':
      '這正是熊彼特（Ch10.1）講的創造性破壞：大技術革命的第一刀就是炸平舊世界的成本假設。現在轉念一想——如果 AI 讓「原本不划算的攻擊」全變划算，把同一個數學公式套到「商業與創業」上呢？我們直接進下一頁拉滑桿！',
  },
  mount(container) {
    const svg = createStageSvg('svg-slide-07');
    container.appendChild(svg);

    createSlideHeader(svg, {
      id: 'slide07-header',
      eyebrow: '06 第二層切入 · Part C 成本牆倒塌',
      eyebrowVariant: 'blue',
      title: '第二層從 Security 切入：資安的原則不是「不可破」，而是經濟門檻',
      subtitle: '過去的安全靠「破解成本遠大於經濟利益」；AI 把認知執行成本壓到零，瞬間炸平這道經濟護城河',
      timeTag: 'Slide 07 · 預估 3 min',
      titleSize: 44,
    });

    // === 左側：傳統時代安全不等式（Step 0） ===
    const leftGroup = createSvgEl('g', { id: 'slide07-pre-ai' });
    svg.appendChild(leftGroup);

    createCardShell(leftGroup, {
      id: 'slide07-pre-box',
      x: 132,
      y: 280,
      width: 750,
      height: 368,
      rx: 24,
      fill: THEME.greenSoft,
      stroke: THEME.green,
      strokeWidth: 4,
      topBarColor: THEME.green,
    });

    createIcon(leftGroup, ShieldCheck, {
      id: 'slide07-icon-safe',
      x: 196,
      y: 356,
      size: 32,
      stroke: THEME.white,
      badgeBg: THEME.green,
      badgeRadius: 30,
    });

    const preTitle = createSvgEl('text', {
      x: 246,
      y: 366,
      fill: THEME.green,
      'font-family': THEME.fontFamily,
      'font-size': 30,
      'font-weight': 800,
    });
    preTitle.textContent = '傳統時代（Pre-AI）：成本牆保護了你';
    leftGroup.appendChild(preTitle);

    // 不等式白框
    createCardShell(leftGroup, {
      id: 'slide07-ineq-safe',
      x: 164,
      y: 406,
      width: 686,
      height: 112,
      rx: 18,
      fill: THEME.white,
      stroke: THEME.green,
      strokeWidth: 3,
      shadow: false,
    });

    const preLeft = createSvgEl('text', {
      x: 332,
      y: 454,
      fill: THEME.green,
      'font-family': THEME.fontFamily,
      'font-size': 28,
      'font-weight': 900,
      'text-anchor': 'middle',
    });
    preLeft.textContent = '高昂破解成本';
    leftGroup.appendChild(preLeft);
    const preLeftSub = createSvgEl('text', {
      x: 332,
      y: 492,
      fill: THEME.gray,
      'font-family': THEME.fontFamily,
      'font-size': 18,
      'font-weight': 600,
      'text-anchor': 'middle',
    });
    preLeftSub.textContent = '頂尖駭客＋數週偵察＋手寫攻擊碼';
    leftGroup.appendChild(preLeftSub);

    const gtSym = createSvgEl('text', {
      x: 507,
      y: 468,
      fill: THEME.green,
      'font-family': THEME.fontFamily,
      'font-size': 56,
      'font-weight': 900,
      'text-anchor': 'middle',
      'dominant-baseline': 'central',
    });
    gtSym.textContent = '>';
    leftGroup.appendChild(gtSym);

    const preRight = createSvgEl('text', {
      x: 682,
      y: 454,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 28,
      'font-weight': 900,
      'text-anchor': 'middle',
    });
    preRight.textContent = '目標經濟利益';
    leftGroup.appendChild(preRight);
    const preRightSub = createSvgEl('text', {
      x: 682,
      y: 492,
      fill: THEME.gray,
      'font-family': THEME.fontFamily,
      'font-size': 18,
      'font-weight': 600,
      'text-anchor': 'middle',
    });
    preRightSub.textContent = '中小企業／一般帳戶價值';
    leftGroup.appendChild(preRightSub);

    addTextLines(leftGroup, {
      x: 168,
      y: 562,
      lines: [
        '• 不是中小企業防禦多神，而是「駭你不划算」',
        '• 稀缺的人類腦力與時間，天然構成一道經濟護城河',
      ],
      fontSize: 23,
      lineHeight: 40,
      fill: THEME.ink,
      fontWeight: 600,
    });

    // 中間翻轉箭頭
    const flipArrow = createArrowPath(svg, {
      id: 'slide07-flip-arrow',
      d: 'M 898 464 L 1018 464',
      headPoints: '1000,451 1020,464 1000,477',
      stroke: THEME.red,
    });
    const flipShaft = prepareDrawPath(flipArrow.shaft);
    const flipHead = prepareDrawPath(flipArrow.head);
    const flipLbl = createSvgEl('text', {
      x: 958,
      y: 440,
      fill: THEME.red,
      'font-family': THEME.fontFamily,
      'font-size': 21,
      'font-weight': 800,
      'text-anchor': 'middle',
    });
    flipLbl.textContent = 'AI 抹平成本';
    svg.appendChild(flipLbl);

    // === 右側：AI 時代不等式翻轉（Step 1） ===
    const rightGroup = createSvgEl('g', { id: 'slide07-ai-era' });
    svg.appendChild(rightGroup);

    createCardShell(rightGroup, {
      id: 'slide07-ai-box',
      x: 1038,
      y: 280,
      width: 750,
      height: 368,
      rx: 24,
      fill: THEME.redSoft,
      stroke: THEME.red,
      strokeWidth: 4,
      topBarColor: THEME.red,
    });

    createIcon(rightGroup, ShieldAlert, {
      id: 'slide07-icon-alert',
      x: 1102,
      y: 356,
      size: 32,
      stroke: THEME.white,
      badgeBg: THEME.red,
      badgeRadius: 30,
    });

    const aiTitle = createSvgEl('text', {
      x: 1152,
      y: 366,
      fill: THEME.red,
      'font-family': THEME.fontFamily,
      'font-size': 30,
      'font-weight': 800,
    });
    aiTitle.textContent = 'AI 時代（2026）：攻擊成本趨近於零';
    rightGroup.appendChild(aiTitle);

    createCardShell(rightGroup, {
      id: 'slide07-ineq-breach',
      x: 1070,
      y: 406,
      width: 686,
      height: 112,
      rx: 18,
      fill: THEME.white,
      stroke: THEME.red,
      strokeWidth: 3,
      shadow: false,
    });

    const aiLeft = createSvgEl('text', {
      x: 1238,
      y: 454,
      fill: THEME.red,
      'font-family': THEME.fontFamily,
      'font-size': 28,
      'font-weight': 900,
      'text-anchor': 'middle',
    });
    aiLeft.textContent = '極低 AI 攻擊成本';
    rightGroup.appendChild(aiLeft);
    const aiLeftSub = createSvgEl('text', {
      x: 1238,
      y: 492,
      fill: THEME.gray,
      'font-family': THEME.fontFamily,
      'font-size': 18,
      'font-weight': 600,
      'text-anchor': 'middle',
    });
    aiLeftSub.textContent = '自動掃漏洞＋寫變形病毒＋語音釣魚';
    rightGroup.appendChild(aiLeftSub);

    const ltSym = createSvgEl('text', {
      x: 1413,
      y: 468,
      fill: THEME.red,
      'font-family': THEME.fontFamily,
      'font-size': 56,
      'font-weight': 900,
      'text-anchor': 'middle',
      'dominant-baseline': 'central',
    });
    ltSym.textContent = '<';
    rightGroup.appendChild(ltSym);

    const aiRight = createSvgEl('text', {
      x: 1588,
      y: 454,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 28,
      'font-weight': 900,
      'text-anchor': 'middle',
    });
    aiRight.textContent = '目標經濟利益';
    rightGroup.appendChild(aiRight);
    const aiRightSub = createSvgEl('text', {
      x: 1588,
      y: 492,
      fill: THEME.gray,
      'font-family': THEME.fontFamily,
      'font-size': 18,
      'font-weight': 600,
      'text-anchor': 'middle',
    });
    aiRightSub.textContent = '哪怕幾萬元也變得「有利可圖」';
    rightGroup.appendChild(aiRightSub);

    addTextLines(rightGroup, {
      x: 1074,
      y: 562,
      lines: [
        '• 原本「駭了不划算」的中小企業長尾目標全面暴露',
        '• 2026 IBM 報告：每 4 起惡意入侵有 1 起由 AI 驅動（均損 $600萬）',
      ],
      fontSize: 22,
      lineHeight: 40,
      fill: THEME.ink,
      fontWeight: 700,
    });

    // === 熊彼特肖像＋商業反轉過渡（Step 2） ===
    const bottomGroup = createSvgEl('g', { id: 'slide07-bottom' });
    svg.appendChild(bottomGroup);

    createPortraitCard(svg, bottomGroup, {
      id: 'slide07-schumpeter',
      x: 132,
      y: 676,
      width: 1656,
      height: 122,
      imageHref: './images/people/joseph-schumpeter.jpg',
      name: 'Joseph Schumpeter（熊彼特）｜創造性破壞（原 Ch10.1）',
      roleLines: [
        '每一輪大技術革命的第一刀，都是把舊世界的「相對成本假設」徹底炸平——凡是建立在「人力太貴所以別人做不到」的防線，都會瞬間失效。',
      ],
      accent: THEME.ink,
      avatarRadius: 42,
    });

    bottomGroup.appendChild(
      createSvgEl('rect', {
        x: 132,
        y: 822,
        width: 1656,
        height: 88,
        rx: 18,
        fill: THEME.blue,
      }),
    );

    const pivotTxt = createSvgEl('text', {
      x: 960,
      y: 866,
      fill: THEME.white,
      'font-family': THEME.fontFamily,
      'font-size': 27,
      'font-weight': 800,
      'text-anchor': 'middle',
      'dominant-baseline': 'central',
    });
    pivotTxt.textContent = '神轉折提問：如果 AI 讓「原本不划算的攻擊」變划算，把同一個數學公式套在「商業創新」上呢？ →';
    bottomGroup.appendChild(pivotTxt);

    const brandDots = createBrandDots(svg, { id: 'slide07-dots', x: 142, y: 952, r: 7, gap: 22 });
    brandDots.setAttribute('data-morph-id', 'brand-dots');
    brandDots.setAttribute('data-morph-type', 'group');

    // === 動畫設定 ===
    gsap.set([flipLbl, rightGroup, bottomGroup], { autoAlpha: 0 });
    gsap.set(rightGroup, { x: 26 });
    gsap.set(bottomGroup, { y: 20 });

    const tl = gsap.timeline({ paused: true });
    tl.addLabel('step-0', 0);

    tl.to(flipShaft.pathEl, { strokeDashoffset: 0, duration: 0.34, ease: 'power2.inOut' })
      .to(flipHead.pathEl, { strokeDashoffset: 0, duration: 0.14 }, '-=0.06')
      .to(flipLbl, { autoAlpha: 1, duration: 0.2 }, '-=0.24')
      .to(rightGroup, { autoAlpha: 1, x: 0, duration: 0.42, ease: 'back.out(1.2)' }, '-=0.1')
      .addLabel('step-1');

    tl.to(bottomGroup, { autoAlpha: 1, y: 0, duration: 0.38, ease: 'power2.out' }).addLabel('step-2');

    return {
      timeline: tl,
      labels: ['step-0', 'step-1', 'step-2'],
    };
  },
};
