import { createBoardSlide } from '../../boardSlide.js';

export const slide04 = createBoardSlide({
  id: 'p3-slide-04',
  eyebrow: '四、風暴與高 Beta · 04 / 07',
  eyebrowClass: 'red',
  badgeRight: '🎛️ Live 互動壓力測試',
  time: '2.5 min',
  title: '11 月板塊急殺：高 Beta 讓霖宏跌更深、反彈更弱',
  subtitle: 'Beta（β）是順風時的渦輪增壓，更是逆風時的重力加速度——沒獲利地板加上高 Beta，跌 70% 要漲 233% 才能回本！',
  source: '資料來源：台灣證交所、櫃買中心、東京證交所（截至 2026/12/04）｜原 Ch10：10.1 Schumpeter 波動性成長 × CAPM 系統性風險',
  notes: {
    'step-0':
      '時間來到剛剛過去的 11 月，市場氣氛急轉直下：台股加權指數單月急殺超過四千點，中小型股集中的櫃買市場殺到融資維持率逼近 120% 斷頭線，整個 PCB 板塊連龍頭欣興和 Ibiden 都重摔。',
    'step-1':
      '但大家看左邊這張對比圖，關鍵不在「跌的時候」，而在「跌完之後」：欣興有前三季 EPS 18.1 元與 28.9% 毛利率撐腰，法人逢低回補馬上強彈 +63%；Ibiden 也反彈 +37%。反觀霖宏，Beta 高達 1.46 加上無獲利地板與小型股流動性折價，從 109 元摔到 30.5 元（-72%），12/4 收盤仍在 34.45 元、幾乎彈不起來。',
    'step-2':
      '我們現場滑動右邊的高 Beta 壓力測試滑桿，感受「不對稱回本數學」：一檔股票跌掉 70%，要漲幾趴才能回本？答案不是 70%，是 +233%！（霖宏最大回檔 -72%，需要漲 +257% 才能解套！）',
  },
  bodyHtml: `
    <!-- Top Context Callout -->
    <div data-step="1" style="background:#F4F2EC; border-left:6px solid #1A1A1A; border-radius:0 16px 16px 0; padding:12px 20px; font-size:19.5px; line-height:1.45; font-weight:600; margin-bottom:16px; flex-shrink:0;">
      <strong>🌪️ 2026 年 11 月系統性風暴背景：</strong>美股科技修正、AI 投資回報率（ROI）雜音與選後監管擔憂 → 台股加權指數單月重挫逾 <strong style="color:#E53935;">4,000 點（-9%~13%）</strong>、櫃買 OTC 中小型股融資維持率逼近 <strong style="color:#E53935;">120% 斷頭線</strong>，PCB 族群（欣興、南電、景碩、金像電）於 11/17–20 連環重挫甚至亮燈跌停。
    </div>

    <!-- Main 2-Column Comparison + Live Simulator -->
    <div class="sb-grid-2" style="gap:26px;">
      <!-- Left: Drawdown & Rebound Comparison SVG -->
      <div class="sb-card" data-step="1" style="padding:18px 24px 14px; justify-content:space-between;">
        <div>
          <h3 style="margin:0 0 4px; font-size:25px;">📉 三檔高點最大回檔 vs. 12/4 尚未收復跌幅</h3>
          <div style="font-size:19.5px; color:#66635C; font-weight:600;">龍頭靠獲利撐腰迅速彈回一半失土；高 Beta 霖宏仍深陷 -68.4% 深淵</div>
        </div>

        <svg viewBox="0 0 740 350" style="width:100%; max-height:330px; height:auto; display:block;">
          <!-- Baseline x=190 (0%) to x=670 (-80%) => 6px per 1% -->
          <line x1="190" y1="22" x2="190" y2="308" stroke="#1A1A1A" stroke-width="3" stroke-linecap="round"/>
          <line x1="310" y1="22" x2="310" y2="308" stroke="#EFECE6" stroke-width="2" stroke-dasharray="5,4"/>
          <line x1="430" y1="22" x2="430" y2="308" stroke="#EFECE6" stroke-width="2" stroke-dasharray="5,4"/>
          <line x1="550" y1="22" x2="550" y2="308" stroke="#EFECE6" stroke-width="2" stroke-dasharray="5,4"/>
          <line x1="670" y1="22" x2="670" y2="308" stroke="#EFECE6" stroke-width="2" stroke-dasharray="5,4"/>

          <text x="190" y="336" text-anchor="middle" font-size="17" font-weight="700" fill="#66635C">0%</text>
          <text x="310" y="336" text-anchor="middle" font-size="17" font-weight="700" fill="#66635C">-20%</text>
          <text x="430" y="336" text-anchor="middle" font-size="17" font-weight="700" fill="#66635C">-40%</text>
          <text x="550" y="336" text-anchor="middle" font-size="17" font-weight="700" fill="#66635C">-60%</text>
          <text x="670" y="336" text-anchor="middle" font-size="17" font-weight="700" fill="#66635C">-80%</text>

          <!-- Row 1: Unimicron: Max -65.9% (395px), Current -44.5% (267px) -->
          <text x="176" y="64" text-anchor="end" font-size="21" font-weight="900" fill="#1E64D8">欣興 (3037)</text>
          <text x="176" y="90" text-anchor="end" font-size="16.5" font-weight="700" fill="#66635C">低點強彈 +63%</text>
          <rect x="190" y="40" width="395" height="25" rx="7" fill="#CBDDFB"/>
          <text x="595" y="59" font-size="16.5" font-weight="700" fill="#4C6FB3">最大 -65.9%</text>
          <rect x="190" y="70" width="267" height="27" rx="7" fill="#1E64D8"/>
          <text x="467" y="90" font-size="18.5" font-weight="900" fill="#1E64D8">-44.5% (788元)</text>

          <!-- Row 2: Ibiden: Max from Oct -57.2% (343px), Current -41.1% (247px) -->
          <text x="176" y="164" text-anchor="end" font-size="21" font-weight="900" fill="#1B8A5A">Ibiden (4062)</text>
          <text x="176" y="190" text-anchor="end" font-size="16.5" font-weight="700" fill="#66635C">低點強彈 +37%</text>
          <rect x="190" y="140" width="343" height="25" rx="7" fill="#C4E8D5"/>
          <text x="543" y="159" font-size="16.5" font-weight="700" fill="#2E7D5A">10月高→低 -57.2%</text>
          <rect x="190" y="170" width="247" height="27" rx="7" fill="#1B8A5A"/>
          <text x="447" y="190" font-size="18.5" font-weight="900" fill="#1B8A5A">-41.1% (¥6,052)</text>

          <!-- Row 3: Lin Horn: Max -72.0% (432px), Current -68.4% (410px) -->
          <text x="176" y="264" text-anchor="end" font-size="21" font-weight="900" fill="#E53935">霖宏 (5464)</text>
          <text x="176" y="290" text-anchor="end" font-size="16.5" font-weight="800" fill="#E53935">β≈1.46 · 僅彈 +13%</text>
          <rect x="190" y="240" width="432" height="25" rx="7" fill="#FAD2D0"/>
          <text x="632" y="259" font-size="17" font-weight="800" fill="#B91C1C">-72.0%</text>
          <rect x="190" y="270" width="410" height="28" rx="7" fill="#E53935"/>
          <text x="610" y="291" font-size="19.5" font-weight="900" fill="#E53935">-68.4%</text>
        </svg>

        <div style="font-size:19px; color:#66635C; font-weight:600; line-height:1.38;">
          淺色條＝11 月盤中最大回檔｜深色條＝截至 12/4 收盤距高點跌幅（Ibiden 採 10 月拆股高點 ¥10,280 起算）
        </div>
      </div>

      <!-- Right: Live Interactive High-Beta Stress Test Slider -->
      <div class="sb-card red" data-step="2" data-interactive="true" style="padding:18px 24px 16px; justify-content:space-between; border-width:3.5px; border-top-width:11px;">
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:6px;">
            <h3 style="margin:0; font-size:25px; color:#E53935;">🎛️ 課堂互動：高 Beta 下行壓力測試</h3>
            <span class="sb-stat-pill red" data-role="mkt-label" style="font-size:19.5px; padding:6px 16px;">大盤回檔：-15%</span>
          </div>
          <p style="font-size:19.5px; color:#66635C; line-height:1.42;">
            拖動滑桿或點選情境，模擬「整體股市轉弱」時高 Beta（β）＋缺乏獲利護城河的跌幅放大與<strong>不對稱回本數學</strong>：
          </p>
        </div>

        <div style="margin:6px 0;">
          <div style="display:flex; align-items:center; gap:14px;">
            <span style="font-size:19.5px; font-weight:800; color:#1A1A1A;">0%</span>
            <input type="range" class="sb-slider" data-role="beta-slider" min="0" max="30" step="1" value="15" style="accent-color:#E53935; height:12px;" />
            <span style="font-size:19.5px; font-weight:900; color:#E53935;">-30%</span>
          </div>
          <div class="sb-preset-row" style="margin-top:8px;">
            <button type="button" class="sb-preset-btn" data-preset="0">平靜期 0%</button>
            <button type="button" class="sb-preset-btn" data-preset="10">溫和修正 -10%</button>
            <button type="button" class="sb-preset-btn active" data-preset="15">11月風暴 -15%</button>
            <button type="button" class="sb-preset-btn" data-preset="28">極端崩盤 -28%</button>
          </div>
        </div>

        <div class="sb-grid-3" style="gap:12px; flex:0 0 auto;">
          <div style="background:#FCFBF9; border:2.5px solid #DCD8CE; border-radius:16px; padding:11px 10px; text-align:center;">
            <div style="font-size:19px; font-weight:800; color:#66635C;">大盤基準 (β=1.0)</div>
            <div data-role="mkt-drop" style="font-size:34px; font-weight:900; color:#1A1A1A; margin:5px 0; font-variant-numeric:tabular-nums;">-15.0%</div>
            <div style="font-size:19px; font-weight:700; color:#66635C;">回本需漲 <strong data-role="mkt-rec" style="color:#1A1A1A;">+17.6%</strong></div>
          </div>

          <div style="background:#EAF1FC; border:2.5px solid #BBD3F8; border-radius:16px; padding:11px 10px; text-align:center;">
            <div style="font-size:19px; font-weight:800; color:#1E64D8;">獲利龍頭 (估值底)</div>
            <div data-role="ldr-drop" style="font-size:34px; font-weight:900; color:#1E64D8; margin:5px 0; font-variant-numeric:tabular-nums;">-24.0%</div>
            <div style="font-size:19px; font-weight:700; color:#1E64D8;">回本需漲 <strong data-role="ldr-rec">+31.6%</strong></div>
          </div>

          <div style="background:#FDECEC; border:3px solid #E53935; border-radius:16px; padding:11px 10px; text-align:center;">
            <div style="font-size:19px; font-weight:900; color:#E53935;">高 Beta 邊際小股</div>
            <div data-role="lh-drop" style="font-size:34px; font-weight:900; color:#E53935; margin:5px 0; font-variant-numeric:tabular-nums;">-39.0%</div>
            <div style="font-size:19px; font-weight:800; color:#E53935;">回本需漲 <strong data-role="lh-rec">+63.9%</strong></div>
          </div>
        </div>

        <div class="sb-kv yellow" data-role="verdict" style="margin:8px 0 0; border-left:6px solid #C98A00; padding:10px 16px; font-size:19.5px; line-height:1.42; font-weight:600; color:#1A1A1A;">
          <strong>不對稱殘酷數學：</strong>大盤跌 -15% 時，高 Beta 無獲利小股跌幅擴大至 <strong>-39%</strong>，必須暴漲 <strong>+63.9%</strong> 才能回到原點！（霖宏實戰最大回檔 -72%，需漲 +257% 解套）
        </div>
      </div>
    </div>
  `,
  onMount(board) {
    const slider = board.querySelector('[data-role="beta-slider"]');
    const mktLabel = board.querySelector('[data-role="mkt-label"]');
    const mktDropEl = board.querySelector('[data-role="mkt-drop"]');
    const mktRecEl = board.querySelector('[data-role="mkt-rec"]');
    const ldrDropEl = board.querySelector('[data-role="ldr-drop"]');
    const ldrRecEl = board.querySelector('[data-role="ldr-rec"]');
    const lhDropEl = board.querySelector('[data-role="lh-drop"]');
    const lhRecEl = board.querySelector('[data-role="lh-rec"]');
    const verdictEl = board.querySelector('[data-role="verdict"]');
    const presetBtns = [...board.querySelectorAll('[data-preset]')];

    if (!slider) return () => {};

    const recPct = (dropPct) => {
      if (dropPct <= 0) return '0.0';
      const rem = Math.max(0.05, 1 - dropPct / 100);
      return (((1 / rem) - 1) * 100).toFixed(1);
    };

    const update = (mktDrop) => {
      const ldrDrop = Math.min(62, mktDrop * 1.6);
      const lhDrop = Math.min(82, mktDrop * 2.6);

      mktLabel.textContent = `大盤回檔：-${mktDrop}%`;
      mktDropEl.textContent = mktDrop === 0 ? '0.0%' : `-${mktDrop.toFixed(1)}%`;
      mktRecEl.textContent = `+${recPct(mktDrop)}%`;

      ldrDropEl.textContent = ldrDrop === 0 ? '0.0%' : `-${ldrDrop.toFixed(1)}%`;
      ldrRecEl.textContent = `+${recPct(ldrDrop)}%`;

      lhDropEl.textContent = lhDrop === 0 ? '0.0%' : `-${lhDrop.toFixed(1)}%`;
      lhRecEl.textContent = `+${recPct(lhDrop)}%`;

      presetBtns.forEach((btn) => {
        btn.classList.toggle('active', Number(btn.dataset.preset) === mktDrop);
      });

      if (mktDrop === 0) {
        verdictEl.innerHTML =
          '<strong>平靜期假象：</strong>當大盤沒跌時，高 Beta 邊際股看起來跟龍頭一樣風光；真正的風險只在「大盤轉弱」時現形！';
      } else if (mktDrop < 12) {
        verdictEl.innerHTML = `<strong>溫和回檔（-${mktDrop}%）：</strong>大盤只是小震盪，高 Beta 外溢小股就已經先賠掉 <strong style="color:#E53935;">-${lhDrop.toFixed(0)}%</strong>，需要漲 <strong style="color:#E53935;">+${recPct(lhDrop)}%</strong> 才能解套。`;
      } else {
        verdictEl.innerHTML = `<strong>不對稱殘酷數學：</strong>大盤跌 -${mktDrop}% 時，高 Beta 無獲利小股跌幅擴大至 <strong style="color:#E53935;">-${lhDrop.toFixed(0)}%</strong>，必須暴漲 <strong style="color:#E53935;">+${recPct(lhDrop)}%</strong> 才能回到原點！（霖宏實戰最大回檔 -72%，需漲 +257% 解套）`;
      }
    };

    slider.addEventListener('input', (e) => {
      e.stopPropagation();
      update(Number(e.target.value));
    });
    slider.addEventListener('pointerdown', (e) => e.stopPropagation());

    presetBtns.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const val = Number(btn.dataset.preset);
        slider.value = String(val);
        update(val);
      });
    });

    update(15);

    return () => {
      slider.value = '15';
      update(15);
    };
  },
});
