import gsap from 'gsap';
import { TrendingDown, TrendingUp } from 'lucide';
import {
  THEME,
  addTextLines,
  createArrowPath,
  createBrandDots,
  createCardShell,
  createIcon,
  createPillTag,
  createPortraitCard,
  createSlideHeader,
  createStageSvg,
  createSvgEl,
  prepareDrawPath,
} from '../components.js';

export default {
  id: 'slide-04',
  title: '第一層實證：舊金山聯準會 × Indeed 軟體業 K 型分化',
  notes: {
    'step-0':
      '進入第一層：拿 AI 取代現有工作。很多同學問：「為什麼新聞說美國失業率維持低檔，但我找實習卻覺得變難？」答案藏在舊金山聯準會會議與 Indeed 經濟研究團隊的最新對談數據裡。',
    'step-1':
      '看這組央行級實證：資深／有經驗軟體工程師職缺反而大幅增加 20% 到 25%，因為企業急著搶能駕馭多組 AI Agent 的架構高手；但中階與初階（Beginner）職缺卻逆勢下滑 4%！AI 不是讓工程師全滅，而是劇烈的「K 型兩極化」。',
    'step-2':
      'Stanford 的 Erik Brynjolfsson 追蹤全美 ADP 真實薪資也得到相同結論：企業不靠大批裁員，而是在「招募邊際（Hiring Margin）」悄悄關門——22 到 25 歲新鮮人首當其衝！新聞看到的總失業率，只是把「資深 +20~25%」和「新手 -4%」平均掉了！',
  },
  mount(container) {
    const svg = createStageSvg('svg-slide-04');
    container.appendChild(svg);

    createSlideHeader(svg, {
      id: 'slide04-header',
      eyebrow: '03 第一層數據 · Part B 存量替代',
      eyebrowVariant: 'red',
      title: '第一層：拿 AI 取代現有工作——舊金山聯準會 × Indeed 實證',
      subtitle: '總失業率看似平穩，是因為衝擊沒有發生在「全面裁員」，而是發生在「資深大增 vs. 中初階萎縮」的 K 型分化',
      timeTag: 'Slide 04 · 預估 4 min',
      titleSize: 45,
    });

    // === 央行級實證主框 ===
    const fedGroup = createSvgEl('g', { id: 'slide04-fed-panel' });
    svg.appendChild(fedGroup);

    createCardShell(fedGroup, {
      id: 'slide04-fed-bg',
      x: 132,
      y: 280,
      width: 1656,
      height: 360,
      rx: 26,
      fill: THEME.blueSoft,
      stroke: THEME.blue,
      strokeWidth: 3.5,
    });

    const fedHeading = createSvgEl('text', {
      x: 168,
      y: 326,
      fill: THEME.blue,
      'font-family': THEME.fontFamily,
      'font-size': 25,
      'font-weight': 800,
    });
    fedHeading.textContent = '🏛️ 最新央行級實證｜舊金山聯準會（SF Fed）會議 × Indeed 經濟研究團隊對談（軟體工程職缺變化）';
    fedGroup.appendChild(fedHeading);

    // 左子卡：資深 +20%~+25%
    const seniorCard = createSvgEl('g', { id: 'slide04-senior' });
    fedGroup.appendChild(seniorCard);

    createCardShell(seniorCard, {
      id: 'slide04-senior-box',
      x: 168,
      y: 350,
      width: 720,
      height: 262,
      rx: 22,
      fill: THEME.white,
      stroke: THEME.green,
      strokeWidth: 4,
    });

    const seniorPill = createPillTag(seniorCard, {
      id: 'slide04-senior-pill',
      x: 340,
      y: 392,
      text: '資深 / 有經驗（Experienced）',
      variant: 'green',
      fontSize: 20,
      height: 42,
      paddingX: 30,
    });
    seniorPill.group.setAttribute('transform', `translate(${196 + seniorPill.width / 2}, 392)`);

    createIcon(seniorCard, TrendingUp, {
      id: 'slide04-icon-up',
      x: 830,
      y: 416,
      size: 38,
      stroke: THEME.green,
      badgeBg: THEME.greenSoft,
      badgeRadius: 34,
    });

    const seniorNum = createSvgEl('text', {
      x: 196,
      y: 492,
      fill: THEME.green,
      'font-family': THEME.fontFamily,
      'font-size': 72,
      'font-weight': 900,
    });
    seniorNum.textContent = '+20% ~ +25%';
    seniorCard.appendChild(seniorNum);

    addTextLines(seniorCard, {
      x: 196,
      y: 544,
      lines: [
        '資深軟體職缺反而顯著增加！企業更急著搶能定義系統架構、',
        '駕馭多組 AI Agent 並對產出結果簽字負責的高手。',
      ],
      fontSize: 21,
      lineHeight: 32,
      fill: THEME.ink,
      fontWeight: 600,
    });

    // 中間 K 型分叉箭頭
    const kGroup = createSvgEl('g', { id: 'slide04-k-arrows' });
    fedGroup.appendChild(kGroup);
    const kUp = createArrowPath(kGroup, {
      id: 'slide04-k-up',
      d: 'M 912 480 L 976 410',
      headPoints: '962,412 978,408 974,424',
      stroke: THEME.green,
    });
    const kDown = createArrowPath(kGroup, {
      id: 'slide04-k-down',
      d: 'M 912 480 L 976 550',
      headPoints: '974,536 978,552 962,548',
      stroke: THEME.red,
    });
    const kUpShaft = prepareDrawPath(kUp.shaft);
    const kDownShaft = prepareDrawPath(kDown.shaft);

    const kLbl = createSvgEl('text', {
      x: 960,
      y: 486,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 28,
      'font-weight': 900,
      'text-anchor': 'middle',
    });
    kLbl.textContent = 'K 型';
    kGroup.appendChild(kLbl);

    // 右子卡：中階與初階 -4%
    const juniorCard = createSvgEl('g', { id: 'slide04-junior' });
    fedGroup.appendChild(juniorCard);

    createCardShell(juniorCard, {
      id: 'slide04-junior-box',
      x: 1032,
      y: 350,
      width: 720,
      height: 262,
      rx: 22,
      fill: THEME.white,
      stroke: THEME.red,
      strokeWidth: 4,
    });

    const juniorPill = createPillTag(juniorCard, {
      id: 'slide04-junior-pill',
      x: 1240,
      y: 392,
      text: '中階與初階（Intermediate & Beginner）',
      variant: 'red',
      fontSize: 20,
      height: 42,
      paddingX: 30,
    });
    juniorPill.group.setAttribute('transform', `translate(${1060 + juniorPill.width / 2}, 392)`);

    createIcon(juniorCard, TrendingDown, {
      id: 'slide04-icon-down',
      x: 1694,
      y: 416,
      size: 38,
      stroke: THEME.red,
      badgeBg: THEME.redSoft,
      badgeRadius: 34,
    });

    const juniorNum = createSvgEl('text', {
      x: 1060,
      y: 492,
      fill: THEME.red,
      'font-family': THEME.fontFamily,
      'font-size': 72,
      'font-weight': 900,
    });
    juniorNum.textContent = '−4%';
    juniorCard.appendChild(juniorNum);

    addTextLines(juniorCard, {
      x: 1060,
      y: 544,
      lines: [
        '中階與初階軟體職缺逆勢下滑！過去丟給新鮮人練功的常規開發、',
        '單元測試與標準除錯，如今直接交由 AI 代理自動完成。',
      ],
      fontSize: 21,
      lineHeight: 32,
      fill: THEME.ink,
      fontWeight: 600,
    });

    // === 下方：Erik Brynjolfsson 跨產業佐證（Step 2） ===
    const scholarGroup = createPortraitCard(svg, svg, {
      id: 'slide04-brynjolfsson',
      x: 132,
      y: 668,
      width: 1656,
      height: 132,
      imageHref: './images/people/erik-brynjolfsson.jpg',
      name: 'Erik Brynjolfsson｜Stanford 數位經濟實驗室主任（與 ADP 全美薪資實證）',
      roleLines: [
        '企業調整人力不是靠「大批解雇資深員工」，而是在招募邊際（Hiring Margin）悄悄關門——22–25 歲新鮮人在高度 AI 暴露職位',
        '（寫碼、初階分析、法務草擬、客服）的招募需求顯著收縮。',
      ],
      accent: THEME.blue,
      avatarRadius: 46,
    });

    // === 底部盲點橫幅 ===
    const footerGroup = createSvgEl('g', { id: 'slide04-footer' });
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

    const footerTxt = createSvgEl('text', {
      x: 960,
      y: 869,
      fill: THEME.white,
      'font-family': THEME.fontFamily,
      'font-size': 27,
      'font-weight': 800,
      'text-anchor': 'middle',
      'dominant-baseline': 'central',
    });
    footerTxt.textContent = '總經指標盲點：新聞說美國總失業率維持低檔，只是因為總數把「資深 +20~25%」和「新手 −4%」平均掉了！';
    footerGroup.appendChild(footerTxt);

    const brandDots = createBrandDots(svg, { id: 'slide04-dots', x: 142, y: 952, r: 7, gap: 22 });
    brandDots.setAttribute('data-morph-id', 'brand-dots');
    brandDots.setAttribute('data-morph-type', 'group');

    // === 動畫設定 ===
    gsap.set([seniorCard, juniorCard], { autoAlpha: 0, y: 24 });
    gsap.set([kLbl, scholarGroup, footerGroup], { autoAlpha: 0 });
    gsap.set([scholarGroup, footerGroup], { y: 20 });

    const tl = gsap.timeline({ paused: true });
    tl.addLabel('step-0', 0);

    tl.to(seniorCard, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'back.out(1.2)' })
      .to([kUpShaft.pathEl, kDownShaft.pathEl], { strokeDashoffset: 0, duration: 0.32, ease: 'power2.out' }, '-=0.12')
      .to(kLbl, { autoAlpha: 1, duration: 0.2 }, '-=0.2')
      .to(juniorCard, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'back.out(1.2)' }, '-=0.14')
      .addLabel('step-1');

    tl.to(scholarGroup, { autoAlpha: 1, y: 0, duration: 0.36, ease: 'power2.out' })
      .to(footerGroup, { autoAlpha: 1, y: 0, duration: 0.34, ease: 'power2.out' }, '-=0.12')
      .addLabel('step-2');

    return {
      timeline: tl,
      labels: ['step-0', 'step-1', 'step-2'],
    };
  },
};
