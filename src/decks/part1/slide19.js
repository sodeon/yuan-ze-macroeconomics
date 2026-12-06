import { createBoardSlide } from '../../boardSlide.js';

export const slide19 = createBoardSlide({
  id: 'p1-slide-19',
  eyebrow: '17 總經引擎 I',
  eyebrowClass: 'green',
  title: '從個體到總體：高資產如何驅動「股市」與「GDP 消費」？',
  subtitle:
    '人數不到 10%，卻透過「估值底盤」與「財富效果」兩條總經管線，深刻左右整個國家的景氣循環。',
  source:
    "資料來源：Moody's Analytics、Federal Reserve｜總經延伸：現代消費函數 C = C(Yd, W)",
  notes: {
    'step-0':
      '現在把視角從個人與家族，一口氣拉高到整個國家的總體經濟！',
    'step-1':
      '【兩條總經管線】一、股市定價權：私行與家辦是 IPO 與增資核心買家，央行降息時資金從債市外溢股市推升 P/E，大跌時紀律 Rebalancing 逢低承接；二、財富效果與 K 型消費：大家大一都背過 Y = C + I + G + NX，美國民間消費 C 佔 GDP 近 70%，而 Moody\'s 與 Fed 統計顯示美國前 10% 高收入家庭竟然貢獻近 50% 的全國總消費！',
    'step-2':
      '【現代消費函數 C(Yd, W)】這解釋了為什麼近幾年美國利率這麼高、通膨這麼痛，新聞卻說 GDP 依然強勁：因為美股與房市在高檔，財富效果撐住了頂端消費，卻讓底層完全無感（K 型經濟）。現代總經消費函數必須把資產存量 W 寫進 C(Yd, W)！',
  },
  bodyHtml: `
    <div class="sb-grid-2" data-step="1" style="flex:1;">
      <div class="sb-card blue" style="justify-content:space-between;">
        <div>
          <h3 style="color:var(--blue); font-size:27px;">📈 管道一：股市的長線底盤與定價權</h3>
          <ul style="gap:12px; margin-top:8px;">
            <li style="font-size:22px;">
              <strong>IPO 與增資核心買家：</strong>企業上市募資背後最大的長線承接力，正是私行、家辦與機構資金。
            </li>
            <li style="font-size:22px;">
              <strong>利率傳導與估值推手：</strong>央行降息時，龐大資金外溢至股市 → <strong style="color:var(--blue);">直接推升本益比（P/E）</strong>。
            </li>
            <li style="font-size:22px;">
              <strong>紀律再平衡（Rebalancing）：</strong>股災導致股債失衡時，系統性逢低承接成為股市穩定底盤。
            </li>
          </ul>
        </div>

        <div class="sb-kv blue" style="margin:12px 0 0;">
          <div class="sb-kv-text" style="font-size:21.5px;">
            <strong>關鍵角色：</strong>高資產與機構資金決定市場的邊際定價權與長期資金成本。
          </div>
        </div>
      </div>

      <div class="sb-card green" style="justify-content:space-between;">
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <h3 style="color:var(--green); margin:0; font-size:27px;">🛍️ 管道二：財富效果與 K 型消費</h3>
            <span class="sb-tag green">Y = C + I + G + NX</span>
          </div>
          <ul style="gap:8px;">
            <li style="font-size:22px;">
              美國消費 <strong>C 佔 GDP 近 70%</strong>，其中 <strong style="color:var(--red);">Top 10% 家庭貢獻近 50% 全國總消費！</strong>
            </li>
            <li style="font-size:22px;">
              股房創高透過財富效果撐住高端消費，卻形成基層無感的 <strong>K 型經濟</strong>。
            </li>
          </ul>
        </div>

        <div style="background:var(--bg-paper); border:2px solid var(--border); border-radius:16px; padding:10px 16px; margin-top:10px;">
          <svg viewBox="0 0 640 132" style="width:100%; height:132px; display:block;">
            <line x1="36" y1="68" x2="604" y2="68" stroke="#D4D0C8" stroke-width="2" stroke-dasharray="6 6" />
            <path d="M 44 68 L 220 68 L 580 18" data-draw="1" fill="none" stroke="#1B8A5A" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M 220 68 L 580 112" data-draw="1" fill="none" stroke="#E53935" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
            <circle cx="220" cy="68" r="7" fill="#1A1A1A" />
            <text x="580" y="14" text-anchor="end" font-size="18.5" font-weight="900" fill="#1B8A5A">Top 10%（享資產增值，貢獻 ~50% 消費）</text>
            <text x="580" y="128" text-anchor="end" font-size="18.5" font-weight="900" fill="#E53935">底層受薪族（受高通膨與高利率擠壓）</text>
            <text x="44" y="54" font-size="18" font-weight="800" fill="#66635C">通膨／升息衝擊點</text>
          </svg>
        </div>
      </div>
    </div>

    <div
      class="sb-formula green"
      data-step="2"
      style="margin-top:16px; padding:14px 26px; display:flex; align-items:center; justify-content:space-between; gap:24px; text-align:left; flex-shrink:0;"
    >
      <div style="font-size:30px; font-weight:900; flex-shrink:0;">C = C(Yd, W)</div>
      <div style="font-family:var(--font-sans); font-size:21.5px; font-weight:700; color:var(--ink); line-height:1.4;">
        在財富高度集中的現代經濟中，消費不再只取決於可支配所得 <strong>Yd</strong>，資產價格存量 <strong>W</strong> 的漲跌會直接透過頂端消費左右整體 GDP 榮枯。
      </div>
    </div>
  `,
});
