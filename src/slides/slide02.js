import gsap from 'gsap';
import { Briefcase, Cpu, Scale } from 'lucide';
import {
  THEME,
  createArrowPath,
  createBrandDots,
  createIcon,
  createPillTag,
  createRoughBox,
  createStageSvg,
  createSvgEl,
  prepareDrawPath,
} from '../components.js';

const PILLARS = [
  {
    id: 'hnw',
    num: '01',
    title: '高資產客戶管理',
    subtitle: '資本如何配置與跨世代保值',
    fill: THEME.blue,
    icon: Briefcase,
    detail: '模組一焦點：從私人銀行實務觀察利率、通膨與資產價格如何影響高資產族群配置。',
  },
  {
    id: 'inequality',
    num: '02',
    title: '貧富差距',
    subtitle: '資本報酬與勞動所得的分化',
    fill: THEME.red,
    icon: Scale,
    detail: '模組二焦點：用吉尼係數、資本所得占比與資產通膨解釋為什麼「體感與 GDP 脫鉤」。',
  },
  {
    id: 'ai-macro',
    num: '03',
    title: 'AI 如何影響經濟',
    subtitle: '新科技是縮小還是放大差距？',
    fill: THEME.green,
    icon: Cpu,
    detail: '模組三焦點：拆解 AI 對全要素生產力（TFP）、白領就業與資本集中度的雙面效應。',
  },
];

export default {
  id: 'slide-02',
  title: '課程總覽：三大議題如何連成一條總體經濟主線',
  notes: {
    'step-0': '進入第二頁前，畫面會以無縫白板平移滑入，並自動展開三大主題的互動關係圖。',
    'step-1':
      '這三個主題看似分散，其實環環相扣：高資產管理是資本端的真實行為，貧富差距是分配端的總體結果，而 AI 則是正在改寫生產函數與分配規則的最大變數。',
    'step-2':
      '整堂課的核心問題只有一個：當 AI 推升資本效率，財富會往哪裡流？現場點擊任一張卡片可預覽該節課的切入點。',
  },
  mount(container) {
    const svg = createStageSvg('svg-slide-02');
    container.appendChild(svg);

    // 頁首區
    const headerGroup = createSvgEl('g', { id: 'slide02-header' });
    svg.appendChild(headerGroup);

    const sectionPill = createPillTag(headerGroup, {
      id: 'slide02-section-pill',
      x: 132,
      y: 128,
      text: '課程主軸 · 系統互動範本頁',
      variant: 'outline',
      fontSize: 20,
      height: 44,
      paddingX: 38,
    });
    sectionPill.group.setAttribute('transform', `translate(${132 + sectionPill.width / 2}, 128)`);

    const title = createSvgEl('text', {
      x: 132,
      y: 214,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 52,
      'font-weight': 800,
    });
    title.textContent = '三個議題，其實是同一條總體經濟主線';
    headerGroup.appendChild(title);

    // 三張主軸卡：x=132..1788 (寬 1656)，每張寬 480，間距 108 (480*3 + 108*2 = 1656)
    const cardW = 480;
    const cardH = 316;
    const cardY = 276;
    const gap = 108;
    const startX = 132;

    const cardsGroup = createSvgEl('g', { id: 'slide02-cards' });
    svg.appendChild(cardsGroup);

    const arrowsDraw = [];
    const cardRefs = [];

    PILLARS.forEach((p, idx) => {
      const x = startX + idx * (cardW + gap);
      const cx = x + cardW / 2;

      const g = createSvgEl('g', {
        id: `slide02-card-${p.id}`,
        style: 'cursor: pointer;',
        'data-interactive': 'true',
      });
      cardsGroup.appendChild(g);

      // 陰影
      g.appendChild(
        createSvgEl('rect', {
          x: x + 7,
          y: cardY + 7,
          width: cardW,
          height: cardH,
          rx: 26,
          fill: THEME.ink,
          opacity: 0.12,
        }),
      );

      // 白底卡片
      g.appendChild(
        createSvgEl('rect', {
          x,
          y: cardY,
          width: cardW,
          height: cardH,
          rx: 26,
          fill: THEME.white,
          stroke: THEME.ink,
          'stroke-width': THEME.strokeWidth,
        }),
      );

      // 頂部語意色條
      g.appendChild(
        createSvgEl('rect', {
          x: x + 16,
          y: cardY + 14,
          width: cardW - 32,
          height: 14,
          rx: 7,
          fill: p.fill,
        }),
      );

      // Lucide 圖示徽章
      createIcon(g, p.icon, {
        id: `slide02-icon-${p.id}`,
        x: x + 72,
        y: cardY + 92,
        size: 36,
        stroke: THEME.white,
        badgeBg: p.fill,
        badgeRadius: 34,
      });

      const numTxt = createSvgEl('text', {
        x: x + cardW - 36,
        y: cardY + 96,
        fill: THEME.dotColor,
        'font-family': THEME.fontFamily,
        'font-size': 44,
        'font-weight': 800,
        'text-anchor': 'end',
        'dominant-baseline': 'central',
      });
      numTxt.textContent = p.num;
      g.appendChild(numTxt);

      const nameTxt = createSvgEl('text', {
        x: x + 36,
        y: cardY + 196,
        fill: THEME.ink,
        'font-family': THEME.fontFamily,
        'font-size': 38,
        'font-weight': 800,
      });
      nameTxt.textContent = p.title;
      g.appendChild(nameTxt);

      const subTxt = createSvgEl('text', {
        x: x + 36,
        y: cardY + 256,
        fill: THEME.gray,
        'font-family': THEME.fontFamily,
        'font-size': 24,
        'font-weight': 600,
      });
      subTxt.textContent = p.subtitle;
      g.appendChild(subTxt);

      cardRefs.push({ pillar: p, group: g, x, cx });

      if (idx < PILLARS.length - 1) {
        const ax1 = x + cardW + 18;
        const ax2 = x + cardW + gap - 18;
        const ay = cardY + cardH / 2;
        const arrow = createArrowPath(cardsGroup, {
          id: `slide02-arrow-${idx + 1}`,
          d: `M ${ax1} ${ay} L ${ax2} ${ay}`,
          headPoints: `${ax2 - 14},${ay - 10} ${ax2},${ay} ${ax2 - 14},${ay + 10}`,
          stroke: THEME.ink,
        });
        arrowsDraw.push({
          shaft: prepareDrawPath(arrow.shaft),
          head: prepareDrawPath(arrow.head),
        });
      }
    });

    // Step 2：手繪重點框＋底部核心提問橫幅＋互動檢視列
    const focusGroup = createSvgEl('g', { id: 'slide02-focus' });
    svg.appendChild(focusGroup);

    createRoughBox(svg, focusGroup, {
      id: 'slide02-rough-ai',
      x: cardRefs[2].x - 10,
      y: cardY - 10,
      width: cardW + 20,
      height: cardH + 20,
      stroke: THEME.green,
      fill: 'none',
      roughness: 1.3,
      seed: 12,
    });

    const coreBanner = createSvgEl('g', { id: 'slide02-core-banner' });
    svg.appendChild(coreBanner);

    coreBanner.appendChild(
      createSvgEl('rect', {
        x: 132,
        y: 636,
        width: 1656,
        height: 122,
        rx: 24,
        fill: THEME.blueSoft,
        stroke: THEME.blue,
        'stroke-width': THEME.strokeWidth,
      }),
    );

    const coreText = createSvgEl('text', {
      x: 960,
      y: 697,
      fill: THEME.blue,
      'font-family': THEME.fontFamily,
      'font-size': 40,
      'font-weight': 800,
      'text-anchor': 'middle',
      'dominant-baseline': 'central',
    });
    coreText.textContent = '核心提問：當 AI 推升生產力，資本與勞動的分配天平會往哪邊傾斜？';
    coreBanner.appendChild(coreText);

    // 底部互動說明條（點擊三張卡片可即時切換重點）
    const detailGroup = createSvgEl('g', { id: 'slide02-detail' });
    svg.appendChild(detailGroup);

    detailGroup.appendChild(
      createSvgEl('rect', {
        x: 132,
        y: 790,
        width: 1656,
        height: 98,
        rx: 20,
        fill: THEME.white,
        stroke: THEME.border,
        'stroke-width': THEME.strokeWidth,
      }),
    );

    const detailPill = createPillTag(detailGroup, {
      id: 'slide02-detail-pill',
      x: 262,
      y: 839,
      text: '模組三 · AI 經濟',
      variant: 'green',
      fontSize: 22,
      height: 48,
      paddingX: 38,
    });

    const detailText = createSvgEl('text', {
      x: 420,
      y: 839,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 26,
      'font-weight': 600,
      'dominant-baseline': 'central',
    });
    detailGroup.appendChild(detailText);

    // 左下識別點（承接 Slide 01 的 Magic Move 滑移）
    const brandDots = createBrandDots(svg, { id: 'slide02-dots', x: 142, y: 946, r: 7, gap: 22 });
    brandDots.setAttribute('data-morph-id', 'brand-dots');
    brandDots.setAttribute('data-morph-type', 'group');

    const selectPillar = (idx) => {
      const target = PILLARS[idx];
      if (!target) return;
      detailPill.textEl.textContent = `${target.num} ${target.title}`;
      const newW = Math.ceil(detailPill.textEl.getBBox().width + 38);
      detailPill.rect.setAttribute('width', String(newW));
      detailPill.rect.setAttribute('x', String(-newW / 2));
      detailPill.rect.setAttribute('fill', target.fill);
      detailPill.group.setAttribute('transform', `translate(${156 + newW / 2}, 839)`);

      detailText.setAttribute('x', String(156 + newW + 26));
      detailText.textContent = target.detail;

      cardRefs.forEach(({ group }, i) => {
        group.style.opacity = i === idx ? '1' : '0.82';
      });
    };

    cardRefs.forEach(({ group }, idx) => {
      group.addEventListener('click', (e) => {
        e.stopPropagation();
        selectPillar(idx);
      });
    });

    selectPillar(2);
    cardRefs.forEach(({ group }) => {
      group.style.opacity = '1';
    });

    // 初始 Step 0
    const cardEls = cardRefs.map((r) => r.group);
    gsap.set(cardEls, { autoAlpha: 0, y: 24 });
    gsap.set([focusGroup, coreBanner, detailGroup], { autoAlpha: 0 });
    gsap.set([coreBanner, detailGroup], { y: 22 });

    const tl = gsap.timeline({ paused: true });
    tl.addLabel('step-0', 0);

    cardEls.forEach((el, idx) => {
      const offset = idx === 0 ? 0 : '-=0.14';
      tl.to(el, { autoAlpha: 1, y: 0, duration: 0.34, ease: 'back.out(1.2)' }, offset);
      if (arrowsDraw[idx]) {
        tl.to(
          arrowsDraw[idx].shaft.pathEl,
          { strokeDashoffset: 0, duration: 0.24, ease: 'power2.out' },
          '-=0.14',
        ).to(
          arrowsDraw[idx].head.pathEl,
          { strokeDashoffset: 0, duration: 0.14, ease: 'power2.out' },
          '-=0.06',
        );
      }
    });
    tl.addLabel('step-1');

    tl.to(focusGroup, { autoAlpha: 1, duration: 0.32, ease: 'power2.out' })
      .to(coreBanner, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'back.out(1.2)' }, '-=0.15')
      .to(detailGroup, { autoAlpha: 1, y: 0, duration: 0.35, ease: 'power2.out' }, '-=0.18')
      .addLabel('step-2');

    return {
      timeline: tl,
      labels: ['step-0', 'step-1', 'step-2'],
      reset: () => {
        selectPillar(2);
        cardRefs.forEach(({ group }) => {
          group.style.opacity = '1';
        });
      },
    };
  },
};
