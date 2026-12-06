import { IMG_BASE, createBoardSlide } from '../../boardSlide.js';

export const slide08 = createBoardSlide({
  id: 'pt-slide-08',
  title: '為什麼知識能打破遞減？傳統經濟 vs. 知識經濟',
  eyebrow: '08 知識經濟（1/2）· 課本圖 10-7 × 表 10-1',
  eyebrowClass: 'green',
  badgeRight: '📌 建議嵌入 Part 2 成本牆 / Part 3 金字塔',
  time: '2.5 min',
  subtitle: '從「賣一碗少一碗的有形資源」，跨越到「越用越值錢的無形知識與人力資本 H」',
  source: '對齊課本 Ch10.3.1（Slides 32–34）：圖 10-7 知識價值回饋鏈、表 10-1 特質對照與熊彼特創造性破壞',
  notes: {
    'step-0':
      '剛剛 AK 模型告訴我們「報酬不遞減就會起飛」，但底層原因到底是什麼？課本 10.3.1 直接拆開答案：知識經濟！',
    'step-1':
      '上方是課本圖 10-7 的向量重繪——基礎知識透過「研究與發展」轉成應用技術，再透過「創新與商品」變現市場價值，賺到的利潤與資料又回饋基礎研發，形成愈用愈強的正回饋循環！',
    'step-2':
      '下方對照課本表 10-1 最關鍵的四個維度，並加上人力資本 H 與熊彼特的「創造性破壞」，讓同學秒懂為什麼寫軟體、做 AI 跟開傳統工廠是完全不同的經濟法則。',
  },
  bodyHtml: `
    <div class="sb-card soft" data-step="1" style="background:#FFFFFF; padding:14px 24px; margin-bottom:18px; flex:0 0 auto;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
        <span style="font-size:21px; font-weight:900; color:var(--green);">🔁 課本圖 10-7 重繪：基礎知識、應用技術與市場價值的正回饋循環</span>
        <span class="sb-tag green">知識愈用愈強・報酬遞增</span>
      </div>

      <svg viewBox="0 0 1100 112" style="width:100%; max-height:160px; height:auto; display:block;">
        <defs>
          <marker id="pt08-arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#1A1A1A" />
          </marker>
          <marker id="pt08-arr-grn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#1B8A5A" />
          </marker>
        </defs>
        <!-- Main top pills (wide pills perfected for CJK legibility) -->
        <rect x="14" y="10" width="268" height="46" rx="23" fill="#EAF1FC" stroke="#1E64D8" stroke-width="2.5" />
        <text x="148" y="39" text-anchor="middle" font-size="16" font-weight="900" fill="#004080">① 基礎知識（科學／演算法）</text>

        <line x1="286" y1="33" x2="410" y2="33" stroke="#1A1A1A" stroke-width="2.8" marker-end="url(#pt08-arr-g)" />
        <rect x="297" y="19" width="96" height="28" rx="14" fill="#FFFFFF" stroke="#1A1A1A" stroke-width="1.8" />
        <text x="345" y="38" text-anchor="middle" font-size="12.5" font-weight="900" fill="#1A1A1A">研究與發展</text>

        <rect x="416" y="10" width="268" height="46" rx="23" fill="#F1F0FF" stroke="#635BFF" stroke-width="2.5" />
        <text x="550" y="39" text-anchor="middle" font-size="16" font-weight="900" fill="#3D35B8">② 應用技術（專利／模型）</text>

        <line x1="688" y1="33" x2="812" y2="33" stroke="#1A1A1A" stroke-width="2.8" marker-end="url(#pt08-arr-g)" />
        <rect x="699" y="19" width="96" height="28" rx="14" fill="#FFFFFF" stroke="#1A1A1A" stroke-width="1.8" />
        <text x="747" y="38" text-anchor="middle" font-size="12.5" font-weight="900" fill="#1A1A1A">創新與商品</text>

        <rect x="818" y="10" width="268" height="46" rx="23" fill="#E7F5EE" stroke="#1B8A5A" stroke-width="2.5" />
        <text x="952" y="39" text-anchor="middle" font-size="16" font-weight="900" fill="#105A3B">③ 市場價值（全球變現）</text>

        <!-- Feedback loop along bottom -->
        <path d="M 952 58 L 952 94 L 148 94 L 148 62" fill="none" stroke="#1B8A5A" stroke-width="2.6" stroke-dasharray="6 4" marker-end="url(#pt08-arr-grn)" />
        <line x1="550" y1="94" x2="550" y2="62" stroke="#1B8A5A" stroke-width="2.4" stroke-dasharray="6 4" marker-end="url(#pt08-arr-grn)" />
        <rect x="372" y="80" width="356" height="26" rx="13" fill="#E7F5EE" stroke="#1B8A5A" stroke-width="1.8" />
        <text x="550" y="98" text-anchor="middle" font-size="13" font-weight="900" fill="#105A3B">市場利潤與資料回饋 → 擴大投入下一輪基礎研發與應用</text>
      </svg>
    </div>

    <div class="sb-grid-2-wide" data-step="2" style="align-items:stretch; flex:1; min-height:0;">
      <table class="sb-table" style="font-size:19.5px; height:100%;">
        <thead>
          <tr>
            <th style="width:18%; padding:11px 16px;">課本表 10-1</th>
            <th style="width:37%; padding:11px 16px;">傳統實體經濟</th>
            <th style="width:45%; padding:11px 16px; background:var(--green);">知識經濟（＋AI 時代）</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style="padding:11px 16px;"><b>生產因素</b></td>
            <td style="padding:11px 16px;">土地、廠房、機器、體力等有形投入</td>
            <td style="padding:11px 16px; color:#105A3B; font-weight:800;">知識、演算法與人力資本 H 等無形投入</td>
          </tr>
          <tr>
            <td style="padding:11px 16px;"><b>因素報酬</b></td>
            <td style="padding:11px 16px;">受「報酬遞減法則」限制</td>
            <td style="padding:11px 16px; color:#105A3B; font-weight:800;">出現「規模報酬遞增」現象（邊際複製趨近 0）</td>
          </tr>
          <tr>
            <td style="padding:11px 16px;"><b>市場範圍</b></td>
            <td style="padding:11px 16px;">受限國界、地域與時間，不易全球化</td>
            <td style="padding:11px 16px; color:#105A3B; font-weight:800;">透過網路與雲端超越時空，無限延伸至全球</td>
          </tr>
          <tr>
            <td style="padding:11px 16px;"><b>利潤來源</b></td>
            <td style="padding:11px 16px;">削價競爭，瓜分既有有限市場</td>
            <td style="padding:11px 16px; color:#105A3B; font-weight:800;">開發新市場藍海（創新性壟斷與高附加價值）</td>
          </tr>
        </tbody>
      </table>

      <div style="display:flex; flex-direction:column; gap:14px; min-height:0;">
        <div class="sb-card green" style="flex:1; justify-content:center; padding:18px 22px;">
          <h3 style="font-size:24px; color:var(--green); margin-bottom:8px;">🏛️ 課本加碼：人力資本 H ＋ 制度</h3>
          <p style="font-size:20.5px; line-height:1.52;">
            生產函數升級為 <b>Y = A·F(K, L, H)</b>！除了高階人才 H，<b>自由市場體系、政府決策與基建、地理位置</b>決定知識能否順利變現。
          </p>
        </div>

        <div class="sb-portrait green" style="padding:13px 18px;">
          <img src="${IMG_BASE}/people/joseph-schumpeter.jpg" alt="Joseph Schumpeter" />
          <div>
            <div class="sb-portrait-name">Joseph Schumpeter（熊彼特）</div>
            <div class="sb-portrait-desc">「創造性破壞」與「創新性壟斷」——知識經濟的利潤來自用新範式改寫舊市場！</div>
          </div>
        </div>
      </div>
    </div>
  `,
});
