import { IMG_BASE, createBoardSlide } from '../../boardSlide.js';

export const slide05 = createBoardSlide({
  id: 'p2-slide-05',
  eyebrow: '05 Part A · 軟體開發的轉折',
  eyebrowClass: 'red',
  time: '2 min',
  title: '為什麼「寫程式」最先被改寫？（驗證迴圈定律）',
  subtitle: '短短一年間，許多頂尖工程師已從「逐行審查程式碼」轉為「專注定義規格與驗收測試」',
  source: '核心觀察：凡是能自動測試、客觀判定對錯（驗證迴圈最短）的工作，最容易被 AI 接手',
  notes:
    '過去我們以為高薪的軟體工程師最不容易被取代，結果剛好相反。一年前大神還會逐行看程式碼，今年像 Claude Code 作者 Boris Cherny 與 Karpathy 已經把大量實作交給模型。原因很單純：寫程式有編譯器與單元測試，對錯一跑就知道——驗證迴圈越短的工作，變化來得越早。',
  bodyHtml: `
    <div class="sb-grid-2" data-step="1" style="flex:1; margin-bottom:22px; min-height:0;">
      <div class="sb-card soft" style="background:#FFFFFF; justify-content:center;">
        <div style="font-size:20px; font-weight:800; color:var(--muted); margin-bottom:6px;">約 1 年前（2025）</div>
        <h3 style="margin-bottom:14px;">人類仍是主要撰寫者（Copilot）</h3>
        <ul style="gap:12px;">
          <li>AI 協助補完段落與查詢語法</li>
          <li>資深工程師仍會<b>逐行閱讀並審查（Code Review）</b>每段邏輯</li>
          <li>產出速度主要取決於人類閱讀與修改的節奏</li>
        </ul>
      </div>
      <div class="sb-card red" style="justify-content:center;">
        <div style="font-size:20px; font-weight:800; color:var(--red); margin-bottom:6px;">現在（2026）</div>
        <h3 style="margin-bottom:14px;">規格與測試驅動（Agentic Coding）</h3>
        <ul style="gap:12px;">
          <li>工程師重心轉向<b>架構設計、需求規格與驗收標準</b></li>
          <li>AI 代理可自主撰寫、編譯、修錯並反覆跑測試</li>
          <li><b>關鍵規律</b>：編譯器讓程式具備最短的「驗證迴圈」</li>
        </ul>
      </div>
    </div>
    <div class="sb-grid-2" data-step="2" style="flex:0 0 auto;">
      <div class="sb-portrait">
        <img src="${IMG_BASE}/people/boris-cherny.jpg" alt="Boris Cherny" />
        <div>
          <div class="sb-portrait-name">Boris Cherny｜Claude Code 創造者</div>
          <div class="sb-portrait-desc">分享其近期個人專案幾乎全由 AI 撰寫程式碼，人類專注於系統設計與驗證。</div>
        </div>
      </div>
      <div class="sb-portrait green">
        <img src="${IMG_BASE}/people/andrej-karpathy.jpg" alt="Andrej Karpathy" />
        <div>
          <div class="sb-portrait-name">Andrej Karpathy｜前 Tesla AI 總監</div>
          <div class="sb-portrait-desc">提出「Vibe Coding」概念：以自然語言描述意圖，重點回到問題定義與品味。</div>
        </div>
      </div>
    </div>
  `,
});
