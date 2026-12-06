import { createBoardSlide } from '../../boardSlide.js';

export const slide03 = createBoardSlide({
  id: 'pt-slide-03',
  title: '互動刃鋒實驗室：拿台灣「高儲蓄 × 少子化」做壓力測試！',
  eyebrow: '03 Harrod-Domar（2/2）· 🎛️ Live 互動實驗室',
  eyebrowClass: 'red',
  badgeRight: '📌 建議嵌入 Part 2 · 超額儲蓄 × 少子化',
  time: '2.5 min',
  subtitle: '拖動滑桿或點選台灣情境，看懂為什麼「超額儲蓄高」不代表自動繁榮，反而考驗資本替代',
  source: '對照台灣 2025–2026 實況：超額儲蓄近 9.37 兆（高 s）、工作年齡人口轉負成長（n < 0）',
  notes: {
    'step-0':
      '這頁是課堂互動亮點！先讓學生看左側即時刃鋒天平模擬器（按 R 可隨時重設回台灣 2026 情境）。',
    'step-1':
      '點「課本刃鋒均衡」讓學生看到天平水平；接著點「台灣 2026 情境」：儲蓄率 s 拉到 40%、勞動成長率 n 降到 -0.5%！天平瞬間劇烈右傾——在 Harrod-Domar 的固定比例世界裡，這代表嚴重缺工＋資金氾濫。',
    'step-2':
      '現實中台灣靠的是 AI 自動化替代人力與資金外溢到台股／海外資產來化解，順勢帶出為什麼下一頁 Solow 必須放寬「固定比例」假設！',
  },
  bodyHtml: `
    <div class="sb-grid-2-wide" style="align-items:stretch;">
      <div class="sb-card" data-interactive="true" data-step="1" style="justify-content:space-between; padding:20px 26px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
          <h3 style="margin:0; font-size:26px;">🎛️ 即時刃鋒天平模擬（拖動下方參數）</h3>
          <span data-hd="status-pill" class="sb-tag red">右傾失衡：儲蓄過剩 × 缺工</span>
        </div>

        <svg data-hd="svg" viewBox="0 0 620 206" style="width:100%; max-height:255px; height:auto; display:block;">
          <!-- Fulcrum -->
          <polygon points="310,122 276,184 344,184" fill="#1A1A1A" />
          <line x1="160" y1="184" x2="460" y2="184" stroke="#1A1A1A" stroke-width="3" stroke-linecap="round" />
          <!-- Rotating Beam Group -->
          <g data-hd="beam" transform="rotate(14, 310, 122)">
            <line x1="100" y1="122" x2="520" y2="122" stroke="#1A1A1A" stroke-width="6" stroke-linecap="round" />
            <!-- Left pan: gn -->
            <rect x="64" y="58" width="122" height="54" rx="12" fill="#EAF1FC" stroke="#1E64D8" stroke-width="2.5" />
            <text x="125" y="80" text-anchor="middle" font-size="13" font-weight="800" fill="#1E64D8">自然成長 g_n</text>
            <text data-hd="gn-txt" x="125" y="102" text-anchor="middle" font-size="18" font-weight="900" fill="#1A1A1A">-0.5%</text>
            <!-- Right pan: gw -->
            <rect x="434" y="58" width="122" height="54" rx="12" fill="#FDECEC" stroke="#E53935" stroke-width="2.5" />
            <text x="495" y="80" text-anchor="middle" font-size="13" font-weight="800" fill="#E53935">保證成長 g_w</text>
            <text data-hd="gw-txt" x="495" y="102" text-anchor="middle" font-size="18" font-weight="900" fill="#1A1A1A">+10.0%</text>
          </g>
          <circle cx="310" cy="122" r="9" fill="#F4B400" stroke="#1A1A1A" stroke-width="3" />
          <text data-hd="gap-txt" x="310" y="201" text-anchor="middle" font-size="13.5" font-weight="900" fill="#E53935">失衡缺口 (g_w − g_n)：+10.5 個百分點</text>
        </svg>

        <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:18px; background:var(--bg-paper); padding:14px 18px; border-radius:16px; border:2px solid var(--border);">
          <div class="sb-sim-ctrl">
            <div class="sb-sim-head"><span>儲蓄率 s</span><span class="sb-sim-val" data-hd="s-val">40%</span></div>
            <input data-hd="s" class="sb-slider" type="range" min="10" max="45" step="1" value="40" />
          </div>
          <div class="sb-sim-ctrl">
            <div class="sb-sim-head"><span>資本產出比 v</span><span class="sb-sim-val" data-hd="v-val">4.0</span></div>
            <input data-hd="v" class="sb-slider" type="range" min="2.0" max="6.0" step="0.2" value="4.0" />
          </div>
          <div class="sb-sim-ctrl">
            <div class="sb-sim-head"><span>勞動成長 n</span><span class="sb-sim-val" data-hd="n-val">-0.5%</span></div>
            <input data-hd="n" class="sb-slider" type="range" min="-1.0" max="4.0" step="0.1" value="-0.5" />
          </div>
        </div>

        <div class="sb-preset-row">
          <button type="button" class="sb-preset-btn active" data-hd-preset="tw" style="font-size:19px; padding:7px 14px;">🇹🇼 台灣 2026（s=40%, v=4, n=-0.5%）</button>
          <button type="button" class="sb-preset-btn" data-hd-preset="eq" style="font-size:19px; padding:7px 14px;">⚖️ 課本刃鋒均衡（s=12%, v=4, n=3.0%）</button>
          <button type="button" class="sb-preset-btn" data-hd-preset="dev" style="font-size:19px; padding:7px 14px;">🌏 高人口開發中國家（s=14%, v=5, n=3.8%）</button>
        </div>
      </div>

      <div data-step="2" style="display:flex; flex-direction:column; gap:18px; min-height:0;">
        <div class="sb-card red" style="padding:20px 24px;">
          <h3 style="font-size:25px; color:var(--red);">🔍 總經即時診斷</h3>
          <p data-hd="diag" style="font-size:20.5px; line-height:1.54;">
            <b>儲蓄過剩 × 少子化夾擊！</b>g<sub>w</sub> 遠高於 g<sub>n</sub>：龐大資金找不到足夠新增勞工配對，現實中若未導入 <b>AI／自動化替代</b>，資金就會外溢推升股房資產價格（呼應 Part 2 台灣 9.37 兆超額儲蓄）。
          </p>
        </div>

        <div class="sb-card blue" style="flex:1; justify-content:center; padding:20px 24px;">
          <h3 style="font-size:25px; color:var(--blue);">🔄 交棒給 Solow 的關鍵一步</h3>
          <ul style="gap:10px;">
            <li style="font-size:20.5px;"><b>Harrod-Domar 的死穴</b>：假設 v = K/Y 寫死不變，機器不能取代人。</li>
            <li style="font-size:20.5px;"><b>現實世界的解方</b>：當缺工時，企業改用「更多機器＋更少人」（資本深化），v 會自動調整！</li>
            <li style="font-size:20.5px;"><b>下一頁看 Solow</b>：放寬固定比例後，刃鋒消失了，卻出現新的天花板——<b>報酬遞減</b>。</li>
          </ul>
        </div>
      </div>
    </div>
  `,
  onMount(board) {
    const sEl = board.querySelector('[data-hd="s"]');
    const vEl = board.querySelector('[data-hd="v"]');
    const nEl = board.querySelector('[data-hd="n"]');
    const beam = board.querySelector('[data-hd="beam"]');
    const gnTxt = board.querySelector('[data-hd="gn-txt"]');
    const gwTxt = board.querySelector('[data-hd="gw-txt"]');
    const gapTxt = board.querySelector('[data-hd="gap-txt"]');
    const pill = board.querySelector('[data-hd="status-pill"]');
    const diag = board.querySelector('[data-hd="diag"]');
    const sVal = board.querySelector('[data-hd="s-val"]');
    const vVal = board.querySelector('[data-hd="v-val"]');
    const nVal = board.querySelector('[data-hd="n-val"]');
    const presetBtns = [...board.querySelectorAll('[data-hd-preset]')];

    const presets = {
      tw: [40, 4.0, -0.5],
      eq: [12, 4.0, 3.0],
      dev: [14, 5.0, 3.8],
    };

    function render() {
      const s = Number(sEl.value);
      const v = Number(vEl.value);
      const n = Number(nEl.value);
      const gw = s / v;
      const gap = gw - n;

      sVal.textContent = `${s}%`;
      vVal.textContent = v.toFixed(1);
      nVal.textContent = `${n >= 0 ? '+' : ''}${n.toFixed(1)}%`;
      gnTxt.textContent = `${n >= 0 ? '+' : ''}${n.toFixed(1)}%`;
      gwTxt.textContent = `+${gw.toFixed(1)}%`;

      const deg = Math.max(-16, Math.min(16, gap * 1.8));
      beam.setAttribute('transform', `rotate(${deg.toFixed(1)}, 310, 122)`);
      gapTxt.textContent = `失衡缺口 (g_w − g_n)：${gap >= 0 ? '+' : ''}${gap.toFixed(1)} 個百分點`;

      if (Math.abs(gap) <= 0.35) {
        pill.className = 'sb-tag green';
        pill.textContent = '⚖️ 命中刀鋒均衡：g_w ≈ g_n';
        gapTxt.setAttribute('fill', '#1B8A5A');
        diag.innerHTML =
          '<b>奇蹟般的刃鋒均衡！</b>儲蓄轉化的產能增速剛好接住所有新增勞工，經濟滿載運行——但只要儲蓄率或生育率微調 0.5%，平衡立刻瓦解。';
      } else if (gap > 0.35) {
        pill.className = 'sb-tag red';
        pill.textContent = '右傾失衡：儲蓄過剩 × 缺工';
        gapTxt.setAttribute('fill', '#E53935');
        diag.innerHTML =
          '<b>儲蓄過剩 × 少子化夾擊！</b>g<sub>w</sub> 遠高於 g<sub>n</sub>：龐大資金找不到足夠新增勞工配對，現實中若未導入 <b>AI／自動化替代</b>，資金就會外溢推升股房資產價格（呼應 Part 2 台灣 9.37 兆超額儲蓄）。';
      } else {
        pill.className = 'sb-tag blue';
        pill.textContent = '左傾失衡：資本不足 × 結構失業';
        gapTxt.setAttribute('fill', '#1E64D8');
        diag.innerHTML =
          '<b>資本累積追不上人口增速！</b>g<sub>w</sub> &lt; g<sub>n</sub>：儲蓄與機器設備不夠消化年輕勞動力，造成長期結構性失業（常見於高生育率、低儲蓄的開發中國家）。';
      }
    }

    function applyPreset(key) {
      const [s, v, n] = presets[key] || presets.tw;
      sEl.value = s;
      vEl.value = v;
      nEl.value = n;
      presetBtns.forEach((b) => b.classList.toggle('active', b.dataset.hdPreset === key));
      render();
    }

    [sEl, vEl, nEl].forEach((el) => {
      el.addEventListener('pointerdown', (e) => e.stopPropagation());
      el.addEventListener('input', () => {
        presetBtns.forEach((b) => b.classList.remove('active'));
        render();
      });
    });

    presetBtns.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        applyPreset(btn.dataset.hdPreset);
      });
    });

    applyPreset('tw');

    return () => {
      applyPreset('tw');
    };
  },
});
