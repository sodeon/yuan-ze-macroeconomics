import { IMG_BASE, createBoardSlide } from '../../boardSlide.js';

export const slide06 = createBoardSlide({
  id: 'p2-slide-06',
  eyebrow: '06 Part B · 聯準會與就業平台實證',
  eyebrowClass: 'blue',
  time: '2.5 min',
  title: '舊金山聯準會 × Indeed：資深與初階職缺的明顯分化',
  subtitle: 'AI 並不是平均地減少所有工作，而是同時拉高資深需求、壓縮中初階職缺',
  source: '資料來源：Federal Reserve Bank of San Francisco × Indeed Hiring Lab 經濟學家對談',
  notes:
    '來看央行與求職平台的實證數據。舊金山聯準會近期與 Indeed 經濟學家對談指出，軟體工程師的招募出現明顯分化：有經驗的資深工程師需求增加 20% 到 25%，但中階與初階職缺反而減少了 4%。',
  bodyHtml: `
    <div class="sb-grid-2-wide" style="align-items:stretch;">
      <div class="sb-card" data-step="1" style="justify-content:center;">
        <h3 style="margin-bottom:28px;">軟體工程職缺年變動（SF Fed × Indeed）</h3>
        <div class="sb-hbar-row">
          <div class="sb-hbar-head">
            <span>資深軟體工程師（Experienced）</span>
            <span style="color:var(--green); font-size:28px;">+20% ～ +25%</span>
          </div>
          <div class="sb-hbar-track"><div class="sb-hbar-fill" style="width:88%; background:var(--green);"></div></div>
        </div>
        <div class="sb-hbar-row" style="margin-top:28px;">
          <div class="sb-hbar-head">
            <span>中階與初階工程師（Intermediate &amp; Beginner）</span>
            <span style="color:var(--red); font-size:28px;">−4%</span>
          </div>
          <div class="sb-hbar-track"><div class="sb-hbar-fill" style="width:20%; background:var(--red);"></div></div>
        </div>
        <div class="sb-kv blue" style="margin-top:24px; margin-bottom:0;">
          <div class="sb-kv-label" style="color:var(--blue);">經濟學解讀（互補 vs. 替代）</div>
          <div class="sb-kv-text">對能定義問題與把關品質的資深者，AI 是放大產出的互補工具；對高度標準化的初階執行工作，AI 則產生明顯的替代壓力。</div>
        </div>
      </div>
      <div class="sb-portrait" data-step="2" style="flex-direction:column; text-align:center; padding:34px 32px; height:100%; justify-content:center; border-color:var(--blue); border-width:3.5px;">
        <img src="${IMG_BASE}/people/erik-brynjolfsson.jpg" alt="Erik Brynjolfsson" style="width:198px; height:198px; border-width:6px;" />
        <div class="sb-portrait-name" style="font-size:28px; margin-top:12px;">Erik Brynjolfsson</div>
        <div style="font-size:20px; font-weight:800; color:var(--blue); margin-bottom:14px;">Stanford 數位經濟實驗室主任</div>
        <div class="sb-portrait-desc" style="font-size:22px; color:var(--ink); line-height:1.58;">
          「技術進步的方向決定了分配結果：當 AI 輔助高階判斷時，高階人才更具槓桿；當它直接取代標準任務時，衝擊最先落在初階職位。」
        </div>
      </div>
    </div>
  `,
});
