import { createBoardSlide } from '../../boardSlide.js';

export const slide24 = createBoardSlide({
  id: 'p2-slide-24',
  eyebrow: '24 台灣結構觀察（三）· 製造與軟體的落差',
  eyebrowClass: 'green',
  time: '2 min',
  title: '台灣的結構反差：製造業占 GDP 38.5%，但軟體案例多在歐美',
  subtitle: '台灣在物理製造做到世界一流，而我們這堂課討論的 AI 應用與軟體企業，幾乎全數來自海外',
  source: '資料來源：主計總處（台灣製造業占 GDP 約 38.5%，相較美、英、法等國均低於 12%）',
  notes:
    '把今天的觀察做個對照：台灣製造業占 GDP 高達 38.5%，在已開發經濟體裡非常罕見，這是上一代累積下來的深厚實力。但回頭看今天聊的 Palantir、AppLovin、Duolingo、Lovable、Cursor，沒有一家在台灣。這正好指出了你們這一代可以著力的互補空間。',
  bodyHtml: `
    <div class="sb-grid-2" data-step="1" style="align-items:stretch;">
      <div class="sb-card blue" style="justify-content:space-between;">
        <div>
          <div class="sb-tag blue" style="margin-bottom:14px;">台灣累積三十年的強項</div>
          <h3>製造業占 GDP 約 38.5%</h3>
          <p style="margin-top:12px;">美、英、法等經濟體的製造業占比多低於 <b>12%</b>；台灣靠著極高的工程紀律與資本投入，成為全球 AI 硬體供應鏈不可或缺的一環。</p>
        </div>
        <div class="sb-kv blue" style="margin-bottom:0;">
          <div class="sb-kv-label" style="color:var(--blue);">結構上的限制</div>
          <div class="sb-kv-text">重資本製造高度仰賴廠房、電力與少數高階工程師，較難直接轉化為內需服務業的廣泛升級。</div>
        </div>
      </div>
      <div class="sb-card green" style="justify-content:space-between;">
        <div>
          <div class="sb-tag green" style="margin-bottom:14px;">歐美吃下的另一塊拼圖</div>
          <h3>第二層 AI 應用與軟體溢價</h3>
          <p style="margin-top:12px;">Palantir、AppLovin、Duolingo、Lovable 與 Cursor 賺取的是「低邊際成本、面向全球用戶」的軟體與商業設計溢價。</p>
        </div>
        <div class="sb-kv green" style="margin-bottom:0;">
          <div class="sb-kv-label" style="color:var(--green);">留給下一代的空間</div>
          <div class="sb-kv-text">當 AI 降低了寫程式與跨語言的門檻，台灣年輕人有機會在「產業理解、產品品味與服務業應用」走出第二條成長曲線。</div>
        </div>
      </div>
    </div>
    <div class="sb-takeaway" data-step="2">
      上一代把實體製造做到極致；下一代的課題，是把 AI 應用帶進服務業與全球軟體市場。
    </div>
  `,
});
