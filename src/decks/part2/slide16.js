import { IMG_BASE, createBoardSlide } from '../../boardSlide.js';

export const slide16 = createBoardSlide({
  id: 'p2-slide-16',
  eyebrow: '16 企業案例 3（上）· Duolingo 具體 AI 產品',
  eyebrowClass: 'green',
  time: '2 min',
  title: 'Duolingo（DUOL）：AI 實際改寫了哪些學習體驗？',
  subtitle: '過去 12 年人工做出 100 門課，導入生成式 AI 後不到 1 年就建出 148 門新課程，並推出即時視訊口說',
  source: '資料來源：Duolingo 產品發布與公開財報資料（2025–2026）',
  notes:
    '第三家來看大家手機裡可能裝過的 Duolingo。我們講具體一點：它的 AI 應用不只是一個抽象口號，而是落在三個具體產品功能——跟角色 Lily 即時視訊練口說、答錯時即時拆解文法原因、以及用生成式 AI 在一年內做出 148 門過去根本回不了本的小語種課程。',
  bodyHtml: `
    <div class="sb-grid-2-biz">
      <div data-step="1" style="display:flex; flex-direction:column; gap:14px; min-height:0;">
        <div class="sb-biz-header">
          <div class="sb-biz-brand">
            <div class="sb-biz-logo"><img src="${IMG_BASE}/logos/duolingo.svg" alt="Duolingo" /></div>
            <div>
              <div class="sb-biz-title">Duolingo 多鄰國</div>
              <div class="sb-biz-sub">NASDAQ: DUOL｜語言學習平台</div>
            </div>
          </div>
          <span class="sb-stat-pill green">1 年新增 148 門課</span>
        </div>
        <div class="sb-kv green" style="margin:0;">
          <div class="sb-kv-label" style="color:var(--green);">① Video Call with Lily（AI 即時視訊口說）</div>
          <div class="sb-kv-text">Duolingo Max 旗艦功能：讓用戶與經典角色 Lily 進行即時語音視訊對話，系統會依你的 CEFR 語言程度自然調整語速與難度。</div>
        </div>
        <div class="sb-kv blue" style="margin:0;">
          <div class="sb-kv-label" style="color:var(--blue);">② Explain My Answer（即時文法拆解）</div>
          <div class="sb-kv-text">過去練習答錯只能看標準答案；導入 LLM 後，點一下就能針對你的具體錯句解釋背後語法邏輯，接近私人助教的回饋。</div>
        </div>
        <div class="sb-kv yellow" style="margin-top:auto; margin-bottom:0;">
          <div class="sb-kv-label" style="color:var(--yellow);">③ 148 門長尾課程量產</div>
          <div class="sb-kv-text">過去 <b>12 年</b>靠人工團隊才累積 100 門課；改用 AI 生成題庫、翻譯與語音流程後，<b>不到 1 年就推出 148 門</b>新語種組合課程。</div>
        </div>
      </div>
      <div class="sb-art-frame" data-step="2">
        <img src="${IMG_BASE}/biz/duolingo-biz.jpg" alt="Duolingo AI 家教意象圖" style="flex:1; min-height:0;" />
        <div class="sb-art-cap">產品演進意象：從單向選擇題 App，走向 1 對 1 口說互動與大量長尾課程生成</div>
      </div>
    </div>
  `,
});
