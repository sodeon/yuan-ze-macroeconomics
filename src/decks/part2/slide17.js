import { createBoardSlide } from '../../boardSlide.js';

export const slide17 = createBoardSlide({
  id: 'p2-slide-17',
  eyebrow: '17 企業案例 3（下）· Duolingo 財務表現與轉型代價',
  eyebrowClass: 'green',
  time: '2 min',
  title: 'Duolingo 的另一面：營收破 10 億美元背後的成本與公關風波',
  subtitle: 'AI 確實推高了營收與高階訂閱，但也同步帶來算力毛利壓力與用戶反彈——這才是真實的企業轉型',
  source: '資料來源：Duolingo 公開財報、TechCrunch 報導（2025.04 AI-First 內部信爭議與毛利率變動）',
  notes:
    '同樣我們看 Duolingo 的正反兩面。正面來看，營收突破 10.4 億美元、日活用戶 6,490 萬、付費訂戶 1,310 萬，高階方案 Max 拉高了客單價。但反面代價也很真實：第一，即時語音視訊的 AI 推論非常吃算力，讓毛利率一度從 73% 掉到 71.1%；第二，2025 年 4 月執行長發出 AI-first 宣言、宣布縮減外包人力與限制徵才，引發不少忠實用戶反感甚至退訂抗議。轉型從來不是只有好消息。',
  bodyHtml: `
    <div style="display:flex; flex-direction:column; gap:24px; flex:1; min-height:0;">
      <div class="sb-kpi-grid" data-step="1" style="margin-top:0;">
        <div class="sb-kpi-tile" style="background:#FFFFFF; border:3px solid var(--green); padding:24px 18px;">
          <div class="sb-kpi-val" style="font-size:48px;">$10.4 億</div>
          <div class="sb-kpi-lbl" style="font-size:20px; margin-top:6px;">年營收規模（美元）</div>
        </div>
        <div class="sb-kpi-tile" style="background:#FFFFFF; border:3px solid var(--blue); padding:24px 18px;">
          <div class="sb-kpi-val" style="font-size:48px; color:var(--blue);">6,490 萬</div>
          <div class="sb-kpi-lbl" style="font-size:20px; margin-top:6px;">每日活躍用戶（DAU）</div>
        </div>
        <div class="sb-kpi-tile" style="background:#FFFFFF; border:3px solid var(--yzu-yellow); padding:24px 18px;">
          <div class="sb-kpi-val" style="font-size:48px; color:var(--yellow);">1,310 萬</div>
          <div class="sb-kpi-lbl" style="font-size:20px; margin-top:6px;">付費訂閱用戶（含 Max 高階方案）</div>
        </div>
      </div>
      <div class="sb-grid-2" data-step="2">
        <div class="sb-card yellow" style="justify-content:center;">
          <h3 style="color:var(--yellow); margin-bottom:16px;">代價 ①：AI 推論成本壓抑短期毛利</h3>
          <ul style="gap:14px;">
            <li>傳統選擇題 App 的邊際伺服器成本極低；但 <b>Video Call with Lily</b> 涉及即時語音辨識、模型對話與動畫生成，算力消耗明顯提高。</li>
            <li>財報顯示，Duolingo 毛利率曾由 <b>73.0% 短期下滑至 71.1%</b>，直到模型最佳化與降價後才逐步緩解。</li>
          </ul>
        </div>
        <div class="sb-card red" style="justify-content:center;">
          <h3 style="color:var(--red); margin-bottom:16px;">代價 ②：「AI-First」宣言引發用戶反彈</h3>
          <ul style="gap:14px;">
            <li>2025 年 4 月執行長 Luis von Ahn 公開宣布轉型「AI-first」，逐步以 AI 取代外包課程編寫並收緊增員。</li>
            <li>公告引發社群強烈批評，許多忠實用戶刻意中斷多年的連勝紀錄（Streak）並退訂抗議，公司事後也坦言溝通方式欠缺同理心。</li>
          </ul>
        </div>
      </div>
    </div>
  `,
});
