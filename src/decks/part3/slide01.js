import { createBoardSlide, IMG_BASE } from '../../boardSlide.js';

export const slide01 = createBoardSlide({
  id: 'p3-slide-01',
  isCover: true,
  eyebrow: 'Part 3｜收尾實戰復盤 · 01 / 07',
  eyebrowClass: 'ink',
  badgeRight: '數據截止：2026/12/04',
  time: '2 min',
  title: '最後 15 分鐘不講童話：霖宏（5464）真實股價復盤',
  subtitle: '先從「PCB（印刷電路板）族群」認識霖宏——同樣貼著 AI / PCB 標籤，金字塔頂端與底層卻是兩個完全不同的世界。',
  source: '資料來源：公開資訊觀測站、櫃買中心（截至 2026/12/04 收盤）｜原 Ch10 銜接：10.3.1 知識經濟與技術門檻',
  notes: {
    'step-0':
      '前面兩節課我們聊了高資產世界、貧富差距，也聊了 AI 如何改寫未來經濟。最後這 15 分鐘，老師不想只講光鮮亮麗的大道理，我想拿一檔最近真實發生的台股——霖宏（5464）——當著全班的面，誠實做一次「看錯後的實戰復盤」。',
    'step-1':
      '第一步，先認識霖宏是做什麼的：它屬於 PCB（印刷電路板）族群，也就是所有電子產品裡承載晶片與電路的板子。但大家看右邊這個金字塔：最頂端做 AI GPU 載板的日本 Ibiden 與台灣欣興，毛利率高達 28%~32%；而做傳統多層硬板、雙面板的霖宏在中下層，毛利率只有個位數。',
    'step-2':
      '投資最大的盲點，就是看到股票都貼著「PCB / AI 概念股」的標籤，卻忘了先看它站在產業金字塔的哪一層。記住這個金字塔，接下來所有數字的秘密都在裡面。',
  },
  bodyHtml: `
    <div class="sb-grid-2-biz" style="gap: 28px;">
      <!-- Left: Lin Horn Quick Profile -->
      <div class="sb-card red" data-step="1" style="padding: 22px 26px; justify-content: space-between;">
        <div>
          <div style="display:flex; align-items:center; justify-content:space-between; gap:16px; margin-bottom:16px;">
            <h3 style="margin:0; font-size:28px;">📌 霖宏科技（5464.TWO）快速檔案</h3>
            <div style="width:94px; height:54px; background:#FFFFFF; border:2.5px solid #DCD8CE; border-radius:14px; padding:5px 8px; display:flex; align-items:center; justify-content:center; flex-shrink:0;">
              <img src="${IMG_BASE}/logos/linhorn.jpg" alt="霖宏科技" style="max-width:100%; max-height:100%; object-fit:contain;" />
            </div>
          </div>
          <ul style="gap:14px;">
            <li style="font-size:21.5px; line-height:1.5;">
              <strong>族群歸屬：</strong>台股上櫃（OTC）中小型 <strong>PCB（印刷電路板）硬板廠</strong>，目前市值僅約 <strong style="color:#E53935;">27 億元</strong>（2026/12 初）。
            </li>
            <li style="font-size:21.5px; line-height:1.5;">
              <strong>主力產品：</strong><strong>多層硬板 ~80%</strong>（2~22 層）＋ <strong>雙面板 ~20%</strong>；傳統應用偏消費電子、車用與工控，2025–26 切入 AI 伺服器周邊與高速網通板。
            </li>
            <li style="font-size:21.5px; line-height:1.5;">
              <strong>2026 雲霄飛車股價：</strong>年初 <strong>24.2 元</strong> → 6 月底飆至歷史高點 <strong style="color:#1E64D8;">109.0 元（+350%）</strong> → 11 月底重摔至 <strong style="color:#E53935;">30.5 元</strong> → 12/4 收 <strong>34.45 元</strong>。
            </li>
          </ul>
        </div>

        <div class="sb-kv red" data-step="2" style="margin: 16px 0 0; border-left: 6px solid #E53935; padding: 15px 20px;">
          <div class="sb-kv-label" style="color:#B91C1C; font-size:20px;">🔥 今天最後 15 分鐘的任務</div>
          <div class="sb-kv-text" style="font-size:20px; line-height:1.48;">
            不包裝、不護短——直接拆解霖宏在 PCB 產業鏈的位置、為什麼漲、為什麼跌得比龍頭慘，並公開復盤「<strong style="color:#B91C1C;">為什麼在大盤不佳時推薦這檔是錯誤選擇</strong>」。
          </div>
        </div>
      </div>

      <!-- Right: PCB 3-Layer Value Pyramid -->
      <div class="sb-card" data-step="1" style="padding: 22px 26px; justify-content: space-between;">
        <h3 style="margin:0 0 10px; font-size:28px;">🏛️ PCB 產業價值金字塔（電子產品之母）</h3>

        <div style="display:flex; flex-direction:column; align-items:center; gap:13px; flex:1; justify-content:center;">
          <!-- Tier 1 -->
          <div style="width:78%; background:#EAF1FC; border:3px solid #1E64D8; border-radius:18px; padding:14px 20px; display:flex; align-items:center; justify-content:space-between; gap:14px;">
            <div>
              <div style="font-size:18.5px; font-weight:900; color:#1E64D8;">頂層｜AI 算力核心（毛利率 28%~32%）</div>
              <div style="font-size:20px; font-weight:700; color:#1A1A1A; margin-top:3px;">高階 ABF / FC-BGA 載板、30+ 層 AI 伺服器主板</div>
              <div style="font-size:17.5px; font-weight:600; color:#55524B; margin-top:2px;">賣方定價權 · 資本與技術壁壘極高</div>
            </div>
            <div style="display:flex; flex-direction:column; gap:7px; flex-shrink:0;">
              <div style="width:104px; height:36px; background:#FFFFFF; border:2px solid #B7D0F7; border-radius:9px; padding:4px 8px; display:flex; align-items:center; justify-content:center;">
                <img src="${IMG_BASE}/logos/ibiden.svg" alt="Ibiden" style="max-width:100%; max-height:100%; object-fit:contain;" />
              </div>
              <div style="width:104px; height:36px; background:#FFFFFF; border:2px solid #B7D0F7; border-radius:9px; padding:4px 8px; display:flex; align-items:center; justify-content:center;">
                <img src="${IMG_BASE}/logos/unimicron.svg" alt="欣興" style="max-width:100%; max-height:100%; object-fit:contain;" />
              </div>
            </div>
          </div>

          <!-- Tier 2 -->
          <div style="width:90%; background:#F5F4F0; border:2.5px solid #CFCBC1; border-radius:18px; padding:13px 20px; display:flex; align-items:center; justify-content:space-between; gap:14px;">
            <div>
              <div style="font-size:18.5px; font-weight:900; color:#55524B;">中層｜高速傳輸升級（毛利率 18%~25%）</div>
              <div style="font-size:20px; font-weight:700; color:#1A1A1A; margin-top:3px;">高階 HDI、800G / 1.6T 網通交換器板、AI 一般板</div>
            </div>
            <span class="sb-tag" style="background:#E6E3DB; color:#4A4740; flex-shrink:0;">進階賽道</span>
          </div>

          <!-- Tier 3 -->
          <div style="width:100%; background:#FDECEC; border:3.5px solid #E53935; border-radius:18px; padding:14px 20px; display:flex; align-items:center; justify-content:space-between; gap:14px;">
            <div>
              <div style="font-size:18.5px; font-weight:900; color:#E53935;">中下層｜成熟競爭與外溢區（毛利率 3%~12%）</div>
              <div style="font-size:20px; font-weight:700; color:#1A1A1A; margin-top:3px;">傳統多層硬板（2~22 層）、雙面板、周邊與車用板</div>
              <div style="font-size:17.5px; font-weight:800; color:#9C1A18; margin-top:2px;">霖宏（5464）所處位置 · 價格敏感、易受景氣波動</div>
            </div>
            <div style="width:86px; height:52px; background:#FFFFFF; border:2.5px solid #F4A8A5; border-radius:10px; padding:4px 6px; display:flex; align-items:center; justify-content:center; flex-shrink:0;">
              <img src="${IMG_BASE}/logos/linhorn.jpg" alt="霖宏" style="max-width:100%; max-height:100%; object-fit:contain;" />
            </div>
          </div>
        </div>

        <div data-step="2" style="margin-top:12px; background:#1A1A1A; color:#FFFFFF; border-radius:14px; padding:11px 18px; font-size:19px; font-weight:800; text-align:center;">
          💡 核心盲點：同樣貼著「PCB / AI 概念股」標籤，頂層與底層的毛利與護城河相差十倍！
        </div>
      </div>
    </div>
  `,
});
