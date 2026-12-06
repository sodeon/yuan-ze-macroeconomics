import { createBoardSlide, IMG_BASE } from '../../boardSlide.js';

export const slide02 = createBoardSlide({
  id: 'p3-slide-02',
  eyebrow: '二、台日龍頭對決 · 02 / 07',
  eyebrowClass: 'blue',
  badgeRight: '三強實證比較圖',
  time: '3 min',
  title: '台日對手正面對決：霖宏 vs. 欣興 vs. Ibiden',
  subtitle: '把台灣龍頭欣興（3037）、日本龍頭 Ibiden（4062.T）與霖宏（5464）並排對照營收、毛利與 2026 股價，百倍差距一目了然。',
  source: '資料來源：各公司公開財報、法說財測與收盤價（截至 2026/12/04；1 JPY ≈ 0.21 TWD）｜原 Ch10：10.3.2 AK 模型與規模報酬遞增',
  notes: {
    'step-0':
      '投資永遠不要只看單一公司的財報，一定要把「國際龍頭」和「本土龍頭」抓來排排站。今天我們請出日本全球霸主 Ibiden、台灣載板一哥欣興，跟復盤主角霖宏三強正面對決。',
    'step-1':
      '先看左圖營收規模：欣興今年挑戰 1,850 億、日本 Ibiden 換算台幣約 1,185 億，而霖宏全年約 12.5 億，連欣興的 1% 都不到。再看中圖獲利底氣：Ibiden 毛利率 31.6%、淨利估近台幣 187 億；欣興 Q3 毛利率衝上 28.9%、前三季 EPS 已賺 18.09 元；霖宏毛利率卻一直在 3%~8% 掙扎，前三季還在虧損（EPS -0.59）。',
    'step-2':
      '最後看右圖 2026 歸一化股價走勢：上半年三檔一起搭上 AI 狂飆，但 11 月急殺之後，有 30% 毛利與百億獲利撐腰的欣興與 Ibiden 很快止血反彈，霖宏卻從 109 元直接摔回 34.45 元，幾乎打回原形。',
  },
  bodyHtml: `
    <!-- Top 3 Brand Chips -->
    <div class="sb-grid-3" data-step="1" style="flex:0 0 auto; gap:18px; margin-bottom:12px;">
      <div style="display:flex; align-items:center; gap:14px; background:#FFFFFF; border:2.5px solid #B4E2CB; border-radius:16px; padding:8px 14px;">
        <div style="width:94px; height:42px; display:flex; align-items:center; justify-content:center; flex-shrink:0;">
          <img src="${IMG_BASE}/logos/ibiden.svg" alt="Ibiden" style="max-width:100%; max-height:100%; object-fit:contain;" />
        </div>
        <div>
          <div style="font-size:20.5px; font-weight:900; color:#1B8A5A;">日本龍頭｜Ibiden (4062.T)</div>
          <div style="font-size:19px; font-weight:600; color:#66635C;">頂級 AI GPU 載板霸主 · 市值 ~7,500 億</div>
        </div>
      </div>

      <div style="display:flex; align-items:center; gap:14px; background:#FFFFFF; border:2.5px solid #BBD3F8; border-radius:16px; padding:8px 14px;">
        <div style="width:94px; height:42px; display:flex; align-items:center; justify-content:center; flex-shrink:0;">
          <img src="${IMG_BASE}/logos/unimicron.svg" alt="欣興" style="max-width:100%; max-height:100%; object-fit:contain;" />
        </div>
        <div>
          <div style="font-size:20.5px; font-weight:900; color:#1E64D8;">台灣龍頭｜欣興 (3037.TW)</div>
          <div style="font-size:19px; font-weight:600; color:#66635C;">全球 ABF 載板一哥 · AI 占比逼近 70%</div>
        </div>
      </div>

      <div style="display:flex; align-items:center; gap:14px; background:#FFF9F9; border:3px solid #E53935; border-radius:16px; padding:8px 14px;">
        <div style="width:72px; height:42px; display:flex; align-items:center; justify-content:center; flex-shrink:0;">
          <img src="${IMG_BASE}/logos/linhorn.jpg" alt="霖宏" style="max-width:100%; max-height:100%; object-fit:contain;" />
        </div>
        <div>
          <div style="font-size:20.5px; font-weight:900; color:#E53935;">復盤主角｜霖宏 (5464.TWO)</div>
          <div style="font-size:19px; font-weight:700; color:#8A2422;">中小型硬板廠 · 市值僅 ~NT$ 27 億</div>
        </div>
      </div>
    </div>

    <!-- 3-Panel Comparison SVG Charts -->
    <div class="sb-grid-3" style="gap:20px; flex:1; min-height:0;">
      <!-- Chart 1: Revenue Scale -->
      <div class="sb-card" data-step="1" style="padding:16px 20px 12px; justify-content:space-between;">
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
            <span style="font-size:22px; font-weight:900; color:#1A1A1A;">① 2026E 年營收規模</span>
            <span class="sb-tag" style="background:#EFECE6; color:#55524B; font-size:19px; padding:3px 12px;">台幣億元</span>
          </div>
          <div style="font-size:19px; color:#66635C; margin-top:4px; font-weight:600; line-height:1.35;">Ibiden 採 FY26E 財測 ¥5,650 億換算</div>
        </div>
        <svg viewBox="0 0 460 300" style="width:100%; max-height:305px; height:auto; display:block;">
          <line x1="62" y1="30" x2="62" y2="232" stroke="#D4D0C8" stroke-width="2.2"/>
          <line x1="62" y1="232" x2="442" y2="232" stroke="#1A1A1A" stroke-width="3" stroke-linecap="round"/>
          <line x1="62" y1="166" x2="442" y2="166" stroke="#EFECE6" stroke-width="1.8" stroke-dasharray="5,4"/>
          <line x1="62" y1="100" x2="442" y2="100" stroke="#EFECE6" stroke-width="1.8" stroke-dasharray="5,4"/>
          <line x1="62" y1="34" x2="442" y2="34" stroke="#EFECE6" stroke-width="1.8" stroke-dasharray="5,4"/>
          <text x="53" y="238" text-anchor="end" font-size="15" font-weight="600" fill="#757575">0</text>
          <text x="53" y="172" text-anchor="end" font-size="15" font-weight="600" fill="#757575">600</text>
          <text x="53" y="106" text-anchor="end" font-size="15" font-weight="600" fill="#757575">1200</text>
          <text x="53" y="40" text-anchor="end" font-size="15" font-weight="600" fill="#757575">1800</text>

          <!-- Unimicron: 1850 -->
          <rect x="96" y="34" width="76" height="198" rx="9" fill="#1E64D8"/>
          <text x="134" y="24" text-anchor="middle" font-size="19" font-weight="900" fill="#1E64D8">~1,850億</text>
          <text x="134" y="260" text-anchor="middle" font-size="19" font-weight="800" fill="#1A1A1A">欣興</text>
          <text x="134" y="284" text-anchor="middle" font-size="15.5" font-weight="700" fill="#66635C">YoY +41%</text>

          <!-- Ibiden: 1185 -->
          <rect x="216" y="105" width="76" height="127" rx="9" fill="#1B8A5A"/>
          <text x="254" y="95" text-anchor="middle" font-size="19" font-weight="900" fill="#1B8A5A">~1,185億</text>
          <text x="254" y="260" text-anchor="middle" font-size="19" font-weight="800" fill="#1A1A1A">Ibiden</text>
          <text x="254" y="284" text-anchor="middle" font-size="15.5" font-weight="700" fill="#66635C">YoY +36%</text>

          <!-- Lin Horn: 12.5 -->
          <rect x="336" y="224" width="76" height="8" rx="3" fill="#E53935"/>
          <text x="374" y="196" text-anchor="middle" font-size="19" font-weight="900" fill="#E53935">12.5億</text>
          <text x="374" y="216" text-anchor="middle" font-size="15" font-weight="800" fill="#E53935">(僅欣興 0.7%)</text>
          <text x="374" y="260" text-anchor="middle" font-size="19" font-weight="900" fill="#E53935">霖宏</text>
          <text x="374" y="284" text-anchor="middle" font-size="15.5" font-weight="800" fill="#E53935">YoY +31%</text>
        </svg>
      </div>

      <!-- Chart 2: Gross Margin & EPS -->
      <div class="sb-card" data-step="1" style="padding:16px 20px 12px; justify-content:space-between;">
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
            <span style="font-size:22px; font-weight:900; color:#1A1A1A;">② 獲利底氣：毛利率與淨利</span>
            <span class="sb-tag" style="background:#EFECE6; color:#55524B; font-size:19px; padding:3px 12px;">2026 最新</span>
          </div>
          <div style="font-size:19px; color:#66635C; margin-top:4px; font-weight:600; line-height:1.35;">龍頭毛利率近 30% 且獲利暴衝；霖宏仍虧損</div>
        </div>
        <svg viewBox="0 0 460 300" style="width:100%; max-height:305px; height:auto; display:block;">
          <line x1="62" y1="30" x2="62" y2="232" stroke="#D4D0C8" stroke-width="2.2"/>
          <line x1="62" y1="232" x2="442" y2="232" stroke="#1A1A1A" stroke-width="3" stroke-linecap="round"/>
          <line x1="62" y1="169" x2="442" y2="169" stroke="#EFECE6" stroke-width="1.8" stroke-dasharray="5,4"/>
          <line x1="62" y1="106" x2="442" y2="106" stroke="#EFECE6" stroke-width="1.8" stroke-dasharray="5,4"/>
          <line x1="62" y1="43" x2="442" y2="43" stroke="#EFECE6" stroke-width="1.8" stroke-dasharray="5,4"/>
          <text x="53" y="238" text-anchor="end" font-size="15" font-weight="600" fill="#757575">0%</text>
          <text x="53" y="175" text-anchor="end" font-size="15" font-weight="600" fill="#757575">10%</text>
          <text x="53" y="112" text-anchor="end" font-size="15" font-weight="600" fill="#757575">20%</text>
          <text x="53" y="49" text-anchor="end" font-size="15" font-weight="600" fill="#757575">30%</text>

          <!-- Ibiden GM 31.6% -> h = 199 -->
          <rect x="92" y="33" width="78" height="199" rx="9" fill="#1B8A5A"/>
          <text x="131" y="24" text-anchor="middle" font-size="19" font-weight="900" fill="#1B8A5A">31.6%</text>
          <text x="131" y="260" text-anchor="middle" font-size="18.5" font-weight="800" fill="#1A1A1A">Ibiden</text>
          <text x="131" y="284" text-anchor="middle" font-size="15.5" font-weight="800" fill="#1B8A5A">淨利 ~187億</text>

          <!-- Unimicron 26Q3 GM 28.9% -> h = 182 -->
          <rect x="214" y="50" width="78" height="182" rx="9" fill="#1E64D8"/>
          <text x="253" y="40" text-anchor="middle" font-size="19" font-weight="900" fill="#1E64D8">28.9%</text>
          <text x="253" y="260" text-anchor="middle" font-size="18.5" font-weight="800" fill="#1A1A1A">欣興 (Q3)</text>
          <text x="253" y="284" text-anchor="middle" font-size="15.5" font-weight="800" fill="#1E64D8">前三季 EPS 18.1</text>

          <!-- Lin Horn 26Q3 GM 3.1% -> h = 20 -->
          <rect x="336" y="212" width="78" height="20" rx="5" fill="#E53935"/>
          <text x="375" y="203" text-anchor="middle" font-size="19" font-weight="900" fill="#E53935">3.1%</text>
          <text x="375" y="182" text-anchor="middle" font-size="14.5" font-weight="700" fill="#66635C">(Q1~Q3: 3~8%)</text>
          <text x="375" y="260" text-anchor="middle" font-size="18.5" font-weight="900" fill="#E53935">霖宏 (Q3)</text>
          <text x="375" y="284" text-anchor="middle" font-size="15.5" font-weight="900" fill="#E53935">前三季 EPS -0.59</text>
        </svg>
      </div>

      <!-- Chart 3: Normalized 2026 Stock Price (GSAP data-draw="1") -->
      <div class="sb-card" data-step="1" style="padding:16px 20px 12px; justify-content:space-between;">
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
            <span style="font-size:22px; font-weight:900; color:#1A1A1A;">③ 2026 歸一化股價走勢</span>
            <span class="sb-tag" style="background:#EFECE6; color:#55524B; font-size:19px; padding:3px 12px;">年初=100</span>
          </div>
          <div style="font-size:19px; color:#66635C; margin-top:4px; font-weight:600; line-height:1.35;">上半年同飆，11 月急殺後龍頭強彈、霖宏打回原形</div>
        </div>
        <svg viewBox="0 0 460 300" style="width:100%; max-height:305px; height:auto; display:block;">
          <line x1="56" y1="26" x2="56" y2="232" stroke="#D4D0C8" stroke-width="2.2"/>
          <line x1="56" y1="232" x2="444" y2="232" stroke="#1A1A1A" stroke-width="3" stroke-linecap="round"/>
          <!-- Y scale: 0..700 -> y = 232 - val*0.294 -->
          <line x1="56" y1="203" x2="444" y2="203" stroke="#D4D0C8" stroke-width="1.8" stroke-dasharray="5,4"/>
          <line x1="56" y1="144" x2="444" y2="144" stroke="#EFECE6" stroke-width="1.8" stroke-dasharray="5,4"/>
          <line x1="56" y1="85" x2="444" y2="85" stroke="#EFECE6" stroke-width="1.8" stroke-dasharray="5,4"/>
          <text x="48" y="208" text-anchor="end" font-size="14.5" font-weight="600" fill="#757575">100</text>
          <text x="48" y="149" text-anchor="end" font-size="14.5" font-weight="600" fill="#757575">300</text>
          <text x="48" y="90" text-anchor="end" font-size="14.5" font-weight="600" fill="#757575">500</text>
          <text x="48" y="34" text-anchor="end" font-size="14.5" font-weight="600" fill="#757575">700</text>

          <!-- X labels: 74, 174, 270, 350, 426 -->
          <text x="74" y="255" text-anchor="middle" font-size="14.5" font-weight="600" fill="#66635C">1月</text>
          <text x="174" y="255" text-anchor="middle" font-size="14.5" font-weight="600" fill="#66635C">6月高</text>
          <text x="270" y="255" text-anchor="middle" font-size="14.5" font-weight="600" fill="#66635C">10月</text>
          <text x="350" y="255" text-anchor="middle" font-size="14.5" font-weight="800" fill="#E53935">11月殺</text>
          <text x="426" y="255" text-anchor="middle" font-size="14.5" font-weight="800" fill="#1A1A1A">12/4</text>

          <!-- Unimicron (Blue): 100(203) -> 489(88) -> 648(41) -> 221(167) -> 360(126) -->
          <path d="M 74 203 L 174 88 L 270 41 L 350 167 L 426 126" data-draw="1" fill="none" stroke="#1E64D8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="270" cy="41" r="5" fill="#1E64D8"/>
          <circle cx="426" cy="126" r="5.5" fill="#1E64D8" stroke="#FFFFFF" stroke-width="2"/>
          <text x="426" y="112" text-anchor="end" font-size="15.5" font-weight="900" fill="#1E64D8" paint-order="stroke" stroke="#FFFFFF" stroke-width="4">欣興 360</text>

          <!-- Ibiden (Green): 100(203) -> 498(86) -> 373(122) -> 160(185) -> 219(168) -->
          <path d="M 74 203 L 174 86 L 270 122 L 350 185 L 426 168" data-draw="1" fill="none" stroke="#1B8A5A" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="174" cy="86" r="4.5" fill="#1B8A5A"/>
          <circle cx="426" cy="168" r="5.2" fill="#1B8A5A" stroke="#FFFFFF" stroke-width="2"/>
          <text x="426" y="155" text-anchor="end" font-size="15.5" font-weight="900" fill="#1B8A5A" paint-order="stroke" stroke="#FFFFFF" stroke-width="4">Ibiden 219</text>

          <!-- Lin Horn (Red): 100(203) -> 450(100) -> 225(166) -> 126(195) -> 142(190) -->
          <path d="M 74 203 L 174 100 L 270 166 L 350 195 L 426 190" data-draw="1" fill="none" stroke="#E53935" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="174" cy="100" r="5.5" fill="#E53935"/>
          <circle cx="426" cy="190" r="6" fill="#E53935" stroke="#FFFFFF" stroke-width="2"/>
          <text x="176" y="127" text-anchor="middle" font-size="14.5" font-weight="900" fill="#E53935" paint-order="stroke" stroke="#FFFFFF" stroke-width="4">109元</text>
          <text x="426" y="218" text-anchor="end" font-size="15.5" font-weight="900" fill="#E53935" paint-order="stroke" stroke="#FFFFFF" stroke-width="4">霖宏 142 (34.45元)</text>

          <!-- Legend -->
          <text x="58" y="286" font-size="14" font-weight="800" fill="#1E64D8">━ 欣興(219→1420→788)</text>
          <text x="248" y="286" font-size="14" font-weight="800" fill="#E53935">━ 霖宏(24→109→34)</text>
        </svg>
      </div>
    </div>

    <!-- Bottom Takeaway -->
    <div class="sb-takeaway blue" data-step="2" style="margin-top:16px; padding:14px 26px; font-size:21px;">
      💡 一眼看穿的真相：上半年三檔一起飆；但 <strong>Ibiden 與欣興靠 30% 毛利率與百億實質獲利撐腰</strong>，霖宏營收僅龍頭不到 1% 且前三季仍虧損——這決定了 11 月退潮後的命運分叉！
    </div>
  `,
});
