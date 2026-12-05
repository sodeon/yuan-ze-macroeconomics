import gsap from 'gsap';
import {
  THEME,
  addTextLines,
  createBrandDots,
  createCardShell,
  createPillTag,
  createSlideHeader,
  createStageSvg,
  createSvgEl,
} from '../components.js';

export default {
  id: 'slide-05',
  title: '職涯階梯斷裂 × 矽谷「自我蒸餾」悖論',
  notes: {
    'step-0':
      '為什麼初階工作縮減（−4%）比數字看起來更嚴重？看左邊的職涯階梯：第 3 階資深架構師需求大增，但原本讓大學畢業生「練功」的第 1 階與第 2 階正在被 AI 抽走——沒有新人階梯，五年後的資深專家從哪裡來？',
    'step-1':
      '更諷刺的是右邊的「矽谷自我蒸餾（Self-Distillation）」現象：許多資深工程師每天下 Prompt、修正 AI 輸出，等於免費把自己的隱性判斷與除錯經驗蒸餾進下一代模型裡。',
    'step-2':
      '最後花 1 分鐘跟全班互動舉手：想一想你原本打算畢業後做的第一份工作，有多少比例是規則明確的第 1 階標準實作？如果 AI 已經能做掉 70%，你的差異化在哪裡？',
  },
  mount(container) {
    const svg = createStageSvg('svg-slide-05');
    container.appendChild(svg);

    createSlideHeader(svg, {
      id: 'slide05-header',
      eyebrow: '04 結構危機 · Part B 存量替代',
      eyebrowVariant: 'red',
      title: '職涯階梯斷裂 × 矽谷「自我蒸餾」悖論',
      subtitle: '當底層「邊做邊學」的初階實作被抽走，人力資本累積的起點正被迫徹底改寫',
      timeTag: 'Slide 05 · 預估 3 min',
      titleSize: 48,
    });

    // === 左側：職涯階梯斷裂（Step 1） ===
    const leftGroup = createSvgEl('g', { id: 'slide05-ladder-panel' });
    svg.appendChild(leftGroup);

    createCardShell(leftGroup, {
      id: 'slide05-ladder-box',
      x: 132,
      y: 284,
      width: 800,
      height: 492,
      rx: 24,
      fill: THEME.white,
      stroke: THEME.ink,
      topBarColor: THEME.red,
    });

    const ladderH = createSvgEl('text', {
      x: 170,
      y: 342,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 28,
      'font-weight': 900,
    });
    ladderH.textContent = '🪜 職涯階梯斷裂（Career Ladder Crisis）';
    leftGroup.appendChild(ladderH);

    // 第 3 階
    const rung3 = createCardShell(leftGroup, {
      id: 'slide05-rung-3',
      x: 170,
      y: 374,
      width: 724,
      height: 88,
      rx: 18,
      fill: THEME.greenSoft,
      stroke: THEME.green,
      strokeWidth: 3,
      shadow: false,
    }).group;
    const r3Txt = createSvgEl('text', {
      x: 196,
      y: 418,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 23,
      'font-weight': 800,
      'dominant-baseline': 'central',
    });
    r3Txt.textContent = '第 3 階｜資深專家 / 架構師（品味與把關）';
    rung3.appendChild(r3Txt);
    const r3Pill = createPillTag(rung3, {
      id: 'slide05-r3-pill',
      x: 780,
      y: 418,
      text: '需求 +20~25% ↑',
      variant: 'green',
      fontSize: 18,
      height: 38,
      paddingX: 24,
    });
    r3Pill.group.setAttribute('transform', `translate(${870 - r3Pill.width / 2}, 418)`);

    // 第 2 階
    const rung2 = createCardShell(leftGroup, {
      id: 'slide05-rung-2',
      x: 170,
      y: 480,
      width: 724,
      height: 88,
      rx: 18,
      fill: THEME.redSoft,
      stroke: THEME.red,
      strokeWidth: 3,
      shadow: false,
      dashed: true,
    }).group;
    const r2Txt = createSvgEl('text', {
      x: 196,
      y: 524,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 23,
      'font-weight': 700,
      'dominant-baseline': 'central',
    });
    r2Txt.textContent = '第 2 階｜中階工程師 / 分析師（模組整合）';
    rung2.appendChild(r2Txt);
    const r2Pill = createPillTag(rung2, {
      id: 'slide05-r2-pill',
      x: 780,
      y: 524,
      text: '職缺壓縮 −4% ↓',
      variant: 'red',
      fontSize: 18,
      height: 38,
      paddingX: 24,
    });
    r2Pill.group.setAttribute('transform', `translate(${870 - r2Pill.width / 2}, 524)`);

    // 第 1 階
    const rung1 = createCardShell(leftGroup, {
      id: 'slide05-rung-1',
      x: 170,
      y: 586,
      width: 724,
      height: 88,
      rx: 18,
      fill: THEME.bgPaper,
      stroke: THEME.red,
      strokeWidth: 3,
      shadow: false,
      dashed: true,
    }).group;
    const r1Txt = createSvgEl('text', {
      x: 196,
      y: 630,
      fill: THEME.gray,
      'font-family': THEME.fontFamily,
      'font-size': 23,
      'font-weight': 700,
      'dominant-baseline': 'central',
    });
    r1Txt.textContent = '第 1 階｜初階實作 / 新鮮人練功區（被抽空）';
    rung1.appendChild(r1Txt);
    const r1Pill = createPillTag(rung1, {
      id: 'slide05-r1-pill',
      x: 780,
      y: 630,
      text: 'AI 優先替代',
      variant: 'redSoft',
      fontSize: 18,
      height: 38,
      paddingX: 24,
    });
    r1Pill.group.setAttribute('transform', `translate(${870 - r1Pill.width / 2}, 630)`);

    const ladderNote = createSvgEl('text', {
      x: 170,
      y: 726,
      fill: THEME.red,
      'font-family': THEME.fontFamily,
      'font-size': 19.5,
      'font-weight': 800,
    });
    ladderNote.textContent = '總經警訊：對應原 Ch10 人力資本 H —— 若無初階練功階梯，未來專家何來？';
    leftGroup.appendChild(ladderNote);

    // === 右側：矽谷自我蒸餾悖論（Step 2） ===
    const rightGroup = createSvgEl('g', { id: 'slide05-distill-panel' });
    svg.appendChild(rightGroup);

    createCardShell(rightGroup, {
      id: 'slide05-distill-box',
      x: 968,
      y: 284,
      width: 820,
      height: 492,
      rx: 24,
      fill: THEME.white,
      stroke: THEME.blue,
      topBarColor: THEME.blue,
    });

    const dTitle = createSvgEl('text', {
      x: 1008,
      y: 342,
      fill: THEME.blue,
      'font-family': THEME.fontFamily,
      'font-size': 28,
      'font-weight': 900,
    });
    dTitle.textContent = '🔄 矽谷最新現象：「自我蒸餾（Self-Distillation）」';
    rightGroup.appendChild(dTitle);

    addTextLines(rightGroup, {
      x: 1008,
      y: 396,
      lines: [
        '• 每天指揮 AI 寫程式、修 Bug、改簡報的資深專家，其實正在把',
        '  自己十年的「隱性判斷與工作流程」持續餵回給下一代模型。',
        '• 結果：AI 不只取代規則明確的初階工作，更加速把「中階經驗」',
        '  壓縮進模型權重裡，讓單純靠年資堆疊的護城河快速蒸發！',
      ],
      fontSize: 23,
      lineHeight: 40,
      fill: THEME.ink,
      fontWeight: 600,
    });

    createCardShell(rightGroup, {
      id: 'slide05-distill-callout',
      x: 1008,
      y: 590,
      width: 740,
      height: 150,
      rx: 18,
      fill: THEME.yellowSoft,
      stroke: THEME.yellow,
      strokeWidth: 2.5,
      shadow: false,
    });
    const qHead = createSvgEl('text', {
      x: 1036,
      y: 634,
      fill: '#9A6E00',
      'font-family': THEME.fontFamily,
      'font-size': 23,
      'font-weight': 900,
    });
    qHead.textContent = '✋ 現場 1 分鐘舉手思考';
    rightGroup.appendChild(qHead);

    addTextLines(rightGroup, {
      x: 1036,
      y: 674,
      lines: [
        '想一想你原本打算畢業後做的第一份工作：有多少比例屬於',
        '「規則明確、可被快速驗收」的第 1 階工作？你的不可替代性在哪？',
      ],
      fontSize: 21,
      lineHeight: 34,
      fill: THEME.ink,
      fontWeight: 700,
    });

    // === 底部收束 ===
    const footerGroup = createSvgEl('g', { id: 'slide05-footer' });
    svg.appendChild(footerGroup);
    footerGroup.appendChild(
      createSvgEl('rect', {
        x: 132,
        y: 804,
        width: 1656,
        height: 92,
        rx: 20,
        fill: THEME.ink,
      }),
    );
    const ft = createSvgEl('text', {
      x: 960,
      y: 850,
      fill: THEME.white,
      'font-family': THEME.fontFamily,
      'font-size': 27,
      'font-weight': 800,
      'text-anchor': 'middle',
      'dominant-baseline': 'central',
    });
    ft.textContent = '核心結論：AI 並不是平均淘汰所有人，而是先抽走「底層練功階梯」——逼大學生提早跨入定義與驗收層！';
    footerGroup.appendChild(ft);

    const brandDots = createBrandDots(svg, { id: 'slide05-dots', x: 142, y: 952, r: 7, gap: 22 });
    brandDots.setAttribute('data-morph-id', 'brand-dots');
    brandDots.setAttribute('data-morph-type', 'group');

    gsap.set([leftGroup, rightGroup, footerGroup], { autoAlpha: 0, y: 20 });

    const tl = gsap.timeline({ paused: true });
    tl.addLabel('step-0', 0);

    tl.to(leftGroup, { autoAlpha: 1, y: 0, duration: 0.42, ease: 'power2.out' })
      .addLabel('step-1');

    tl.to(rightGroup, { autoAlpha: 1, y: 0, duration: 0.42, ease: 'power2.out' })
      .to(footerGroup, { autoAlpha: 1, y: 0, duration: 0.36, ease: 'power2.out' }, '-=0.12')
      .addLabel('step-2');

    return {
      timeline: tl,
      labels: ['step-0', 'step-1', 'step-2'],
    };
  },
};
