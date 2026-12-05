import gsap from 'gsap';
import {
  THEME,
  createBrandDots,
  createCardShell,
  createPillTag,
  createSlideHeader,
  createStageSvg,
  createSvgEl,
} from '../components.js';

const MAPPING_ROWS = [
  {
    topic: '寫程式第一個被革掉、大神不再看 Code',
    theory: 'Schumpeter 創造性破壞（Ch10.1）',
    variant: 'redSoft',
    takeaway: '驗證迴圈最短的白領工作最先洗牌，舊工作流迅速淘汰。',
  },
  {
    topic: 'SF Fed × Indeed 與台灣金融業實證',
    theory: 'Harrod vs. Solow 中性技術（Ch10.3.1）',
    variant: 'blueSoft',
    takeaway: 'AI 對高手與產值擴張是勞動擴增；單純替代則傷及勞動份額。',
  },
  {
    topic: '職涯階梯斷裂與初階實作消失',
    theory: '人力資本 H & 邊做邊學（Ch10.3.1–2）',
    variant: 'yellowSoft',
    takeaway: '初階學徒實作減少，迫使大學與企業重塑人力資本累積路徑。',
  },
  {
    topic: 'Security 倒塌 → 四大長尾真實案例',
    theory: '邊際成本 MC → 0 與 Missing Markets',
    variant: 'greenSoft',
    takeaway: '認知成本跌破門檻，同時改寫攻防平衡並引爆過去不划算的新生意。',
  },
  {
    topic: 'Frontier 1：Isomorphic Labs 科研閉環',
    theory: 'Romer 研發（R&D）內生成長（Ch10.3.2）',
    variant: 'blueSoft',
    takeaway: 'AI 接管新藥與科研閉環，打破研發受限於人類科學家總人數上限。',
  },
  {
    topic: 'Frontier 2–3：Stripe / Cursor × 晶片核電',
    theory: 'Coase 交易成本 × Jevons 悖論 × AK 模型',
    variant: 'redSoft',
    takeaway: '交易成本歸零重組企業人效；效率暴增反推升總算力與電力需求。',
  },
];

export default {
  id: 'slide-15',
  title: '附錄：AI 50 分鐘 vs. 原 Ch10《經濟成長理論》對照表',
  notes: {
    'step-0':
      '這頁是給授課與同學課後複習用的附錄對照表：我們保留了原 Ch10《經濟成長理論》所有核心經濟直覺——從熊彼特創造性破壞、中性技術進步、人力資本邊做邊學、Romer 內生研發到 AK 模型。',
    'step-1':
      '刻意捨棄的只有 Harrod-Domar 刃鋒均衡推導、Peacock/Sato 政府投資微分方程與 Solow Bernoulli 證明，讓大二生把寶貴的 50 分鐘全部放在真實總經數據與未來十年的決策直覺上。',
  },
  mount(container) {
    const svg = createStageSvg('svg-slide-15');
    container.appendChild(svg);

    createSlideHeader(svg, {
      id: 'slide15-header',
      eyebrow: '附錄 · 原 Ch10《經濟成長理論》教學對照',
      eyebrowVariant: 'blue',
      title: '附錄：這 50 分鐘如何無痛對接原 Ch10《經濟成長理論》？',
      subtitle: '保留原教案 100% 總經直覺與核心模型，省去繁瑣微分方程推導，全面結合 2026 全球案例與台灣官方數據',
      timeTag: 'Slide 15 · 課後對照',
      titleSize: 44,
    });

    // === 主對照表外框 ===
    const tableGroup = createSvgEl('g', { id: 'slide15-table' });
    svg.appendChild(tableGroup);

    const tx = 132;
    const ty = 268;
    const tw = 1656;
    const headerH = 56;
    const rowH = 79;
    const totalH = headerH + rowH * MAPPING_ROWS.length;

    createCardShell(tableGroup, {
      id: 'slide15-table-box',
      x: tx,
      y: ty,
      width: tw,
      height: totalH,
      rx: 22,
      fill: THEME.white,
      stroke: THEME.ink,
      strokeWidth: 3.5,
    });

    // 表頭深色條
    tableGroup.appendChild(
      createSvgEl('path', {
        d: `M ${tx} ${ty + 22} Q ${tx} ${ty} ${tx + 22} ${ty} L ${tx + tw - 22} ${ty} Q ${tx + tw} ${ty} ${tx + tw} ${ty + 22} L ${tx + tw} ${ty + headerH} L ${tx} ${ty + headerH} Z`,
        fill: THEME.ink,
      }),
    );

    const colX = [tx + 28, tx + 520, tx + 1018];
    const headers = ['今日 50 分鐘 AI 實務主題', '對應原 Ch10 / 總經核心理論', '給大二生的一句話帶走（省去微積分）'];
    headers.forEach((h, i) => {
      const ht = createSvgEl('text', {
        x: colX[i],
        y: ty + headerH / 2,
        fill: THEME.white,
        'font-family': THEME.fontFamily,
        'font-size': 21,
        'font-weight': 800,
        'dominant-baseline': 'central',
      });
      ht.textContent = h;
      tableGroup.appendChild(ht);
    });

    // 6 列對照內容
    const rowEls = [];
    MAPPING_ROWS.forEach((row, idx) => {
      const ry = ty + headerH + idx * rowH;
      const rg = createSvgEl('g', { id: `slide15-row-${idx + 1}` });
      tableGroup.appendChild(rg);

      if (idx % 2 === 1) {
        const isLast = idx === MAPPING_ROWS.length - 1;
        if (isLast) {
          rg.appendChild(
            createSvgEl('path', {
              d: `M ${tx + 2} ${ry} L ${tx + tw - 2} ${ry} L ${tx + tw - 2} ${ry + rowH - 22} Q ${tx + tw - 2} ${ry + rowH - 2} ${tx + tw - 22} ${ry + rowH - 2} L ${tx + 22} ${ry + rowH - 2} Q ${tx + 2} ${ry + rowH - 2} ${tx + 2} ${ry + rowH - 22} Z`,
              fill: THEME.bgPaper,
            }),
          );
        } else {
          rg.appendChild(
            createSvgEl('rect', {
              x: tx + 2,
              y: ry,
              width: tw - 4,
              height: rowH,
              fill: THEME.bgPaper,
            }),
          );
        }
      }

      if (idx > 0) {
        rg.appendChild(
          createSvgEl('line', {
            x1: tx + 2,
            y1: ry,
            x2: tx + tw - 2,
            y2: ry,
            stroke: THEME.border,
            'stroke-width': 1.8,
          }),
        );
      }

      const midY = ry + rowH / 2;

      // 欄 1：主題
      const t1 = createSvgEl('text', {
        x: colX[0],
        y: midY,
        fill: THEME.ink,
        'font-family': THEME.fontFamily,
        'font-size': 20.5,
        'font-weight': 800,
        'dominant-baseline': 'central',
      });
      t1.textContent = `${idx + 1}. ${row.topic}`;
      rg.appendChild(t1);

      // 欄 2：原 Ch10 理論膠囊
      const pill = createPillTag(rg, {
        id: `slide15-theory-${idx + 1}`,
        x: colX[1] + 210,
        y: midY,
        text: row.theory,
        variant: row.variant,
        fontSize: 18,
        height: 40,
        paddingX: 24,
      });
      pill.group.setAttribute('transform', `translate(${colX[1] + pill.width / 2}, ${midY})`);

      // 欄 3：大二生帶走的一句話
      const t3 = createSvgEl('text', {
        x: colX[2],
        y: midY,
        fill: THEME.ink,
        'font-family': THEME.fontFamily,
        'font-size': 19.5,
        'font-weight': 600,
        'dominant-baseline': 'central',
      });
      t3.textContent = row.takeaway;
      rg.appendChild(t3);

      rowEls.push(rg);
    });

    // === 底部：刻意捨棄的純數學證明 ===
    const footerGroup = createSvgEl('g', { id: 'slide15-footer' });
    svg.appendChild(footerGroup);

    createCardShell(footerGroup, {
      id: 'slide15-dropped-box',
      x: 132,
      y: 822,
      width: 1656,
      height: 88,
      rx: 18,
      fill: THEME.yellowSoft,
      stroke: THEME.yellow,
      strokeWidth: 3,
      shadow: false,
    });

    const dropPill = createPillTag(footerGroup, {
      id: 'slide15-drop-pill',
      x: 280,
      y: 866,
      text: '✂️ 刻意捨棄（課本自修）',
      variant: 'ink',
      fontSize: 18.5,
      height: 42,
      paddingX: 24,
    });
    dropPill.group.setAttribute('transform', `translate(${158 + dropPill.width / 2}, 866)`);

    const dt = createSvgEl('text', {
      x: 158 + dropPill.width + 24,
      y: 866,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 20.5,
      'font-weight': 700,
      'dominant-baseline': 'central',
    });
    dt.textContent = 'Harrod-Domar 刃鋒均衡推導、Peacock / Sato 政府投資微分方程、Solow 中性技術 Bernoulli 微分方程證明。';
    footerGroup.appendChild(dt);

    const brandDots = createBrandDots(svg, { id: 'slide15-dots', x: 142, y: 952, r: 7, gap: 22 });
    brandDots.setAttribute('data-morph-id', 'brand-dots');
    brandDots.setAttribute('data-morph-type', 'group');

    // === 動畫設定 ===
    gsap.set(rowEls, { autoAlpha: 0, y: 12 });
    gsap.set(footerGroup, { autoAlpha: 0, y: 18 });

    const tl = gsap.timeline({ paused: true });
    tl.addLabel('step-0', 0);

    tl.to(rowEls, { autoAlpha: 1, y: 0, duration: 0.34, stagger: 0.08, ease: 'power2.out' })
      .to(footerGroup, { autoAlpha: 1, y: 0, duration: 0.36, ease: 'power2.out' }, '-=0.1')
      .addLabel('step-1');

    return {
      timeline: tl,
      labels: ['step-0', 'step-1'],
    };
  },
};
