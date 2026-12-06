import { createBoardSlide } from '../../boardSlide.js';

export const slide11 = createBoardSlide({
  id: 'p2-slide-11',
  eyebrow: '11 Part C · 缺失市場（Missing Markets）',
  eyebrowClass: 'green',
  time: '2 min',
  title: '第二層的商業機會：點子早就存在，只是過去不划算',
  subtitle: '當認知與執行的邊際成本（MC）跌破市場願付價格，原本空白的長尾需求開始浮現',
  source: '經濟學原理：邊際成本曲線大幅下移，使原本 MC > P 的缺失市場開始出現正利潤',
  notes:
    '很多未來的機會並不是憑空發明的新點子，而是大家十年前就想過、但過去雇用人力來做完全不划算的生意。接下來我們不喊口號，而是仔細看四家真實企業：看他們怎麼賺錢，也誠實看他們的估值爭議與回檔風險。',
  bodyHtml: `
    <div class="sb-card" data-step="1" style="flex:1; justify-content:center; padding:30px 36px;">
      <div style="display:grid; grid-template-columns:1fr 160px 1fr; gap:26px; align-items:center;">
        <div class="sb-card soft" style="background:var(--bg-paper);">
          <div class="sb-tag red" style="align-self:flex-start; margin-bottom:12px;">過去（人工執行成本高）</div>
          <h3 style="margin-bottom:14px;">需求存在，但算盤打不平</h3>
          <ul style="gap:12px;">
            <li>替企業量身串接所有內部資料：顧問費太高</li>
            <li>針對億級手遊玩家即時出價：人工顧不來</li>
            <li>給每位學習者 1 對 1 外師口說：收費太貴</li>
            <li>替小店家客製專屬小工具：外包太耗時</li>
          </ul>
        </div>
        <div style="text-align:center;">
          <div style="font-size:20px; font-weight:900; color:var(--green); margin-bottom:8px;">邊際成本下移</div>
          <div style="font-size:48px; font-weight:900; color:var(--green); line-height:1.15;">MC<br/>↓<br/>P</div>
        </div>
        <div class="sb-card green" style="background:var(--green-soft);">
          <div class="sb-tag green" style="align-self:flex-start; margin-bottom:12px;">現在（逐一檢視正反面）</div>
          <h3 style="color:var(--green); margin-bottom:14px;">四家值得細看的真實案例</h3>
          <ul style="gap:12px;">
            <li><b>Palantir</b>：企業資料軟體化 × 散戶熱潮</li>
            <li><b>AppLovin</b>：手遊廣告競價 × 近期大跌原因</li>
            <li><b>Duolingo</b>：AI 課程與家教 × 轉型代價</li>
            <li><b>Lovable / Cursor</b>：軟體開發門檻下降</li>
          </ul>
        </div>
      </div>
    </div>
    <div class="sb-takeaway" data-step="2">
      接下來我們不只看成功數字，也一起看這些公司面臨的爭議、競爭與回檔風險。
    </div>
  `,
});
