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
  id: 'slide-08',
  title: '互動模擬：一把滑桿同時翻轉資安防線與長尾商機',
  notes: {
    'step-0':
      '這頁是我們課堂的現場互動模擬！目前上方「AI 認知執行成本」滑桿停在 100%（傳統純人力時代）：左邊中小企業資安是綠燈安全（破解成本 50 萬 > 利益 15 萬）；右邊「幫普通人配專屬理財＋法務＋客製軟體」則是灰燈封存（成本 20 萬 > 願付 2 萬）。',
    'step-1':
      '現在把滑桿慢慢往左拉（或按一下自動滑到 5%）！你會親眼看到：當認知執行成本跌破 30%，左邊資安先拉紅燈警報（攻擊預期淨利轉正 +12.5 萬）；跌破 10% 時，右邊原本封存十年的長尾點子瞬間亮綠燈變正報酬！同一個技術力，在黑帽眼裡是攻擊套利，在創業者眼裡就是百億藍海！',
  },
  mount(container) {
    const svg = createStageSvg('svg-slide-08');
    container.appendChild(svg);

    createSlideHeader(svg, {
      id: 'slide08-header',
      eyebrow: '07 Live 互動模擬 · Part C 成本牆倒塌',
      eyebrowVariant: 'blue',
      title: '同一把滑桿翻轉兩件事：以前「不划算」的點子全活了！',
      subtitle: '現場拖曳下方「AI 認知執行成本」滑桿（或按 → 展示自動壓縮至 5%），見證兩條損益線同時翻轉',
      timeTag: 'Slide 08 · 預估 3 min',
      titleSize: 46,
    });

    // === 上方深色互動滑桿外框（SVG 底板） ===
    const simBg = createSvgEl('g', { id: 'slide08-sim-bg' });
    svg.appendChild(simBg);

    simBg.appendChild(
      createSvgEl('rect', {
        x: 132,
        y: 280,
        width: 1656,
        height: 126,
        rx: 22,
        fill: THEME.ink,
      }),
    );

    const simTag = createSvgEl('text', {
      x: 172,
      y: 318,
      fill: '#86EFAC',
      'font-family': THEME.fontFamily,
      'font-size': 18,
      'font-weight': 800,
    });
    simTag.textContent = 'LIVE 課堂互動模擬（可用滑鼠自由拖曳 · 按 R 重置回 100%）';
    simBg.appendChild(simTag);

    const simValTxt = createSvgEl('text', {
      x: 172,
      y: 368,
      fill: THEME.white,
      'font-family': THEME.fontFamily,
      'font-size': 34,
      'font-weight': 900,
    });
    simValTxt.textContent = 'AI 認知執行成本：100%（傳統純人力）';
    simBg.appendChild(simValTxt);

    // === 左卡：視角 A 中小企業資安防線 ===
    const secGroup = createSvgEl('g', { id: 'slide08-sec-card' });
    svg.appendChild(secGroup);
    const secShell = createCardShell(secGroup, {
      id: 'slide08-sec-box',
      x: 132,
      y: 438,
      width: 804,
      height: 342,
      rx: 24,
      fill: THEME.greenSoft,
      stroke: THEME.green,
      strokeWidth: 4,
    });

    const secTitle = createSvgEl('text', {
      x: 168,
      y: 494,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 30,
      'font-weight': 800,
    });
    secTitle.textContent = '🔒 視角 A：中小企業資安防線';
    secGroup.appendChild(secTitle);

    const secPill = createPillTag(secGroup, {
      id: 'slide08-sec-pill',
      x: 750,
      y: 484,
      text: '🛡️ 安全（駭了不划算）',
      variant: 'green',
      fontSize: 19,
      height: 42,
      paddingX: 28,
    });

    const secNum = createSvgEl('text', {
      x: 168,
      y: 590,
      fill: THEME.green,
      'font-family': THEME.fontFamily,
      'font-size': 62,
      'font-weight': 900,
    });
    secNum.textContent = '預期淨利 −35 萬元';
    secGroup.appendChild(secNum);

    const secDesc1 = createSvgEl('text', {
      x: 168,
      y: 652,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 23,
      'font-weight': 600,
    });
    secGroup.appendChild(secDesc1);

    const secDesc2 = createSvgEl('text', {
      x: 168,
      y: 694,
      fill: THEME.gray,
      'font-family': THEME.fontFamily,
      'font-size': 21,
      'font-weight': 600,
    });
    secGroup.appendChild(secDesc2);

    // 臨界條提示
    const secTip = createSvgEl('text', {
      x: 168,
      y: 748,
      fill: THEME.gray,
      'font-family': THEME.fontFamily,
      'font-size': 19,
      'font-weight': 700,
    });
    secTip.textContent = '翻轉門檻：當 AI 讓破解成本跌破 30%（15 萬元），長尾中小企業全面曝險！';
    secGroup.appendChild(secTip);

    // === 右卡：視角 B 沉睡的長尾商業點子 ===
    const bizGroup = createSvgEl('g', { id: 'slide08-biz-card' });
    svg.appendChild(bizGroup);
    const bizShell = createCardShell(bizGroup, {
      id: 'slide08-biz-box',
      x: 984,
      y: 438,
      width: 804,
      height: 342,
      rx: 24,
      fill: THEME.bgPaper,
      stroke: THEME.gray,
      strokeWidth: 4,
    });

    const bizTitle = createSvgEl('text', {
      x: 1020,
      y: 494,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 30,
      'font-weight': 800,
    });
    bizTitle.textContent = '💡 視角 B：沉睡的長尾商業點子';
    bizGroup.appendChild(bizTitle);

    const bizPill = createPillTag(bizGroup, {
      id: 'slide08-biz-pill',
      x: 1600,
      y: 484,
      text: '封存（做起來虧錢）',
      variant: 'outline',
      fontSize: 19,
      height: 42,
      paddingX: 28,
    });

    const bizNum = createSvgEl('text', {
      x: 1020,
      y: 590,
      fill: THEME.gray,
      'font-family': THEME.fontFamily,
      'font-size': 62,
      'font-weight': 900,
    });
    bizNum.textContent = '單客淨利 −18 萬/年';
    bizGroup.appendChild(bizNum);

    const bizDesc1 = createSvgEl('text', {
      x: 1020,
      y: 652,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 23,
      'font-weight': 600,
    });
    bizGroup.appendChild(bizDesc1);

    const bizDesc2 = createSvgEl('text', {
      x: 1020,
      y: 694,
      fill: THEME.gray,
      'font-family': THEME.fontFamily,
      'font-size': 21,
      'font-weight': 600,
    });
    bizGroup.appendChild(bizDesc2);

    const bizTip = createSvgEl('text', {
      x: 1020,
      y: 748,
      fill: THEME.gray,
      'font-family': THEME.fontFamily,
      'font-size': 19,
      'font-weight': 700,
    });
    bizTip.textContent = '翻轉門檻：當 AI 讓客製成本跌破 10%（2 萬元/年），過去沒人做的市場瞬間爆發！';
    bizGroup.appendChild(bizTip);

    // === 底部第二層公式橫幅 ===
    const footerGroup = createSvgEl('g', { id: 'slide08-footer' });
    svg.appendChild(footerGroup);
    footerGroup.appendChild(
      createSvgEl('rect', {
        x: 132,
        y: 814,
        width: 1656,
        height: 98,
        rx: 18,
        fill: THEME.blueSoft,
        stroke: THEME.blue,
        'stroke-width': 3,
      }),
    );
    addTextLines(footerGroup, {
      x: 960,
      y: 854,
      lines: [
        '第二層的核心機會公式：翻開過去十年「點子早就存在、人人都想要，但因為人力／客製成本太貴而做不起來」的清單',
        '總經視角：當邊際成本曲線 MC 大幅下移，過去不存在的「遺失市場（Missing Markets）」大量湧現並推升實質 GDP！',
      ],
      fontSize: 22,
      lineHeight: 33,
      fill: THEME.ink,
      fontWeight: 700,
      anchor: 'middle',
    });

    const brandDots = createBrandDots(svg, { id: 'slide08-dots', x: 142, y: 952, r: 7, gap: 22 });
    brandDots.setAttribute('data-morph-id', 'brand-dots');
    brandDots.setAttribute('data-morph-type', 'group');

    // === HTML 互動滑桿疊層（.interactive-layer，1920x1080 鎖定座標） ===
    const layer = document.createElement('div');
    layer.className = 'interactive-layer';
    layer.innerHTML = `
      <div data-interactive="true" style="position:absolute; left:920px; top:306px; width:828px; display:flex; flex-direction:column; gap:10px;">
        <input id="slide08-range" data-interactive="true" type="range" min="5" max="100" step="1" value="100"
          style="width:100%; height:14px; accent-color:#22C55E; cursor:pointer;" />
        <div style="display:flex; justify-content:space-between; font-size:18px; font-weight:700; color:#D1D5DB; font-family:${THEME.fontFamily};">
          <span>← 5%（AI 邊際成本趨近於零）</span>
          <span>30% 資安臨界</span>
          <span>100% 傳統純人力 →</span>
        </div>
      </div>
    `;
    container.appendChild(layer);
    const rangeInput = layer.querySelector('#slide08-range');

    function updatePill(pillObj, text, bgFill, strokeColor, textColor, rightEdgeX, centerY) {
      pillObj.textEl.textContent = text;
      const w = Math.ceil(pillObj.textEl.getBBox().width + 30);
      pillObj.rect.setAttribute('width', String(w));
      pillObj.rect.setAttribute('x', String(-w / 2));
      pillObj.rect.setAttribute('fill', bgFill);
      pillObj.rect.setAttribute('stroke', strokeColor);
      pillObj.rect.setAttribute('stroke-width', strokeColor === 'none' ? '0' : '3');
      pillObj.textEl.setAttribute('fill', textColor);
      pillObj.group.setAttribute('transform', `translate(${rightEdgeX - w / 2}, ${centerY})`);
    }

    function applyCost(pct) {
      const p = Math.round(pct);
      rangeInput.value = String(p);
      const ratio = p / 100;
      const atkCost = Math.round(50 * ratio * 10) / 10;
      const atkNet = Math.round((15 - atkCost) * 10) / 10;
      const bizCost = Math.round(20 * ratio * 10) / 10;
      const bizNet = Math.round((2 - bizCost) * 10) / 10;

      let era = '傳統純人力時代';
      if (p <= 12) era = 'AI 邊際成本趨近於零';
      else if (p <= 40) era = 'AI 代理普及期';
      else if (p <= 80) era = 'AI 輔助過渡期';
      simValTxt.textContent = `AI 認知執行成本：${p}%（${era}）`;

      // Security side
      if (atkNet > 0) {
        secShell.rect.setAttribute('fill', THEME.redSoft);
        secShell.rect.setAttribute('stroke', THEME.red);
        updatePill(secPill, '⚠️ 防線失守（有利可圖！）', THEME.red, 'none', THEME.white, 908, 484);
        secNum.setAttribute('fill', THEME.red);
        secNum.textContent = `預期淨利 +${atkNet} 萬元`;
        secDesc1.textContent = `AI 自動化攻擊成本降至 ${atkCost} 萬元 ＜ 目標利益 15 萬元`;
        secDesc2.textContent = '結果：攻擊者 24 小時自動掃射原本不值得駭的中小企業！';
      } else {
        secShell.rect.setAttribute('fill', THEME.greenSoft);
        secShell.rect.setAttribute('stroke', THEME.green);
        updatePill(secPill, '🛡️ 安全（駭了不划算）', THEME.green, 'none', THEME.white, 908, 484);
        secNum.setAttribute('fill', THEME.green);
        secNum.textContent = `預期淨利 ${atkNet} 萬元`;
        secDesc1.textContent = `雇頂尖駭客攻擊成本 ${atkCost} 萬元 ≥ 目標利益 15 萬元`;
        secDesc2.textContent = '結果：淨利為負，攻擊者理性放棄，系統維持安全。';
      }

      // Business side
      if (bizNet > 0) {
        bizShell.rect.setAttribute('fill', THEME.greenSoft);
        bizShell.rect.setAttribute('stroke', THEME.green);
        updatePill(bizPill, '🚀 商業解鎖（變賺錢！）', THEME.green, 'none', THEME.white, 1760, 484);
        bizNum.setAttribute('fill', THEME.green);
        bizNum.textContent = `單客淨利 +${bizNet} 萬/年`;
        bizDesc1.textContent = `1 對 1 專屬理財＋法務＋客製軟體成本降至 ${bizCost} 萬/年 ＜ 願付 2 萬`;
        bizDesc2.textContent = '結果：沉睡十年的長尾需求跨過損益線，引爆百億新市場！';
      } else {
        bizShell.rect.setAttribute('fill', THEME.bgPaper);
        bizShell.rect.setAttribute('stroke', THEME.gray);
        updatePill(bizPill, '封存（做起來虧錢）', THEME.white, THEME.gray, THEME.gray, 1760, 484);
        bizNum.setAttribute('fill', THEME.gray);
        bizNum.textContent = `單客淨利 ${bizNet} 萬/年`;
        bizDesc1.textContent = `專屬理財＋法務＋客製軟體成本 ${bizCost} 萬/年 ≥ 願付價格 2 萬/年`;
        bizDesc2.textContent = '結果：經濟價值不夠，過去根本沒人願意做這門生意。';
      }
    }

    rangeInput.addEventListener('pointerdown', (e) => e.stopPropagation());
    rangeInput.addEventListener('click', (e) => e.stopPropagation());
    rangeInput.addEventListener('keydown', (e) => e.stopPropagation());
    rangeInput.addEventListener('input', (e) => {
      e.stopPropagation();
      applyCost(Number(e.target.value));
    });

    const simProxy = { pct: 100 };
    applyCost(100);

    const tl = gsap.timeline({ paused: true });
    tl.addLabel('step-0', 0);

    tl.to(simProxy, {
      pct: 5,
      duration: 1.35,
      ease: 'power2.inOut',
      onUpdate: () => applyCost(simProxy.pct),
    }).addLabel('step-1');

    return {
      timeline: tl,
      labels: ['step-0', 'step-1'],
      reset: () => {
        simProxy.pct = 100;
        applyCost(100);
      },
    };
  },
};
