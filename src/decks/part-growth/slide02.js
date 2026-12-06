import { IMG_BASE, createBoardSlide } from '../../boardSlide.js';

export const slide02 = createBoardSlide({
  id: 'pt-slide-02',
  title: 'Harrod-Domar：高儲蓄衝成長，為何像走在「刀鋒」上？',
  eyebrow: '02 Harrod-Domar（1/2）· 課本 10.1',
  eyebrowClass: 'red',
  badgeRight: '📌 建議嵌入 Part 2 · 台灣超額儲蓄',
  time: '2.5 min',
  subtitle: '把凱因斯短期均衡推向長期：當機器與勞工固定比例，經濟只要偏離一絲就會失控',
  source: '對齊課本 Ch10.1（Slides 03–09）：Leontief 固定比例生產函數、保證成長率 gw 與自然成長率 gn',
  notes: {
    'step-0':
      '二戰前後，Harrod（1939）與 Domar（1946）各自獨立推出同一條著名公式：保證成長率 gw = s / v。',
    'step-1':
      '儲蓄率 s 越高、資本產出比 v 越低，資本就能長越快；但經濟要維持充分就業，必須「剛好」等於勞動人口成長率 gn = n。',
    'step-2':
      '因為假設資本與勞動無法互相替代（Leontief 生產函數，像 1 台挖土機配 1 個司機），只要 gw ≠ gn，經濟就會像走在刀鋒上直接翻車——左傾失業、右傾缺工過熱！',
  },
  bodyHtml: `
    <div class="sb-grid-2-left" style="align-items:stretch;">
      <div data-step="1" style="display:flex; flex-direction:column; gap:16px; min-height:0;">
        <div class="sb-formula red">
          g<sub>w</sub> = s / v &nbsp;=&nbsp; n = g<sub>n</sub>
          <div class="sb-formula-sub">s：儲蓄率 ｜ v = K/Y：資本產出比 ｜ n：勞動成長率</div>
        </div>

        <div class="sb-card soft" style="background:#FFFFFF; flex:1; justify-content:center; padding:18px 24px;">
          <h3 style="font-size:25px; margin-bottom:10px;">核心直覺：兩條速度必須「精準咬合」</h3>
          <ul style="gap:9px;">
            <li style="font-size:21px;"><b>保證成長率 g<sub>w</sub> = s / v</b>：靠儲蓄累積新機器，讓所有產能剛好滿載的成長速度。</li>
            <li style="font-size:21px;"><b>自然成長率 g<sub>n</sub> = n</b>：人口與勞動力自然增加的速度上限。</li>
            <li style="font-size:21px;"><b>致命假設（Leontief）</b>：1 台機器死綁 1 個勞工，不能互相替代！</li>
          </ul>
        </div>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:14px;">
          <div class="sb-portrait red" style="padding:11px 14px; gap:12px;">
            <img src="${IMG_BASE}/people/roy-harrod.jpg" alt="Sir Roy Harrod" style="width:96px; height:96px;" />
            <div>
              <div class="sb-portrait-name" style="font-size:21px;">Roy Harrod</div>
              <div class="sb-portrait-desc" style="font-size:19px; line-height:1.35;">牛津大學｜1939 提出 g<sub>w</sub> 與動態不穩定</div>
            </div>
          </div>
          <div class="sb-portrait red" style="padding:11px 14px; gap:12px;">
            <img src="${IMG_BASE}/people/evsey-domar.jpg" alt="Evsey Domar" style="width:96px; height:96px;" />
            <div>
              <div class="sb-portrait-name" style="font-size:21px;">Evsey Domar</div>
              <div class="sb-portrait-desc" style="font-size:19px; line-height:1.35;">MIT｜1946 指出投資具需求與產能雙效</div>
            </div>
          </div>
        </div>
      </div>

      <div class="sb-card" data-step="2" style="justify-content:space-between; padding:22px 26px;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <h3 style="margin:0; font-size:27px;">⚖️ 刃鋒平衡（Knife-Edge Problem）三種結局</h3>
          <span class="sb-tag red">無法自動修正！</span>
        </div>

        <svg viewBox="0 0 600 245" style="width:100%; max-height:385px; height:auto; margin:6px 0; display:block;">
          <!-- Knife-Edge Triangle -->
          <polygon points="300,118 258,205 342,205" fill="#1A1A1A" />
          <text x="300" y="186" text-anchor="middle" font-size="13" font-weight="900" fill="#FFFFFF">刀鋒均衡</text>
          <text x="300" y="226" text-anchor="middle" font-size="14" font-weight="900" fill="#1B8A5A">g_w = g_n（s/v = n）：極度脆弱的滿載點</text>
          <!-- Balance Beam -->
          <line x1="88" y1="114" x2="512" y2="114" stroke="#1A1A1A" stroke-width="5" stroke-linecap="round" />
          <circle cx="300" cy="114" r="9" fill="#F4B400" stroke="#1A1A1A" stroke-width="3" />
          <!-- Left Box (gw < gn) -->
          <rect x="20" y="16" width="215" height="82" rx="14" fill="#EAF1FC" stroke="#1E64D8" stroke-width="2.5" />
          <text x="127" y="42" text-anchor="middle" font-size="15" font-weight="900" fill="#1E64D8">左傾：g_w &lt; g_n</text>
          <text x="127" y="64" text-anchor="middle" font-size="13" font-weight="700" fill="#1A1A1A">儲蓄投資追不上人口增加</text>
          <text x="127" y="84" text-anchor="middle" font-size="13" font-weight="900" fill="#E53935">→ 長期結構性失業擴大</text>
          <path d="M 127 98 L 127 110" stroke="#1E64D8" stroke-width="2.5" stroke-dasharray="4 3" />
          <!-- Right Box (gw > gn) -->
          <rect x="365" y="16" width="215" height="82" rx="14" fill="#FDECEC" stroke="#E53935" stroke-width="2.5" />
          <text x="472" y="42" text-anchor="middle" font-size="15" font-weight="900" fill="#E53935">右傾：g_w &gt; g_n</text>
          <text x="472" y="64" text-anchor="middle" font-size="13" font-weight="700" fill="#1A1A1A">資本累積衝破勞動力天花板</text>
          <text x="472" y="84" text-anchor="middle" font-size="13" font-weight="900" fill="#E53935">→ 缺工通膨或產能閒置</text>
          <path d="M 472 98 L 472 110" stroke="#E53935" stroke-width="2.5" stroke-dasharray="4 3" />
        </svg>

        <div class="sb-kv yellow" style="margin:0;">
          <div class="sb-kv-label" style="color:var(--yellow);">💡 為什麼這是成長理論的起點？</div>
          <div class="sb-kv-text">它第一次點破「<b>儲蓄率 s 決定投資與成長上限</b>」，但也因無法解釋為何資本主義沒天天崩潰，逼出 1956 年的 Solow 革命！</div>
        </div>
      </div>
    </div>
  `,
});
