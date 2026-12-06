import { IMG_BASE, createBoardSlide } from '../../boardSlide.js';

export const slide18 = createBoardSlide({
  id: 'p2-slide-18',
  eyebrow: '18 企業案例 4 · 軟體開發平權',
  eyebrowClass: 'blue',
  time: '2 min',
  title: 'Lovable & Cursor：當開發軟體的門檻大幅下降',
  subtitle: '過去做一個客製小工具往往得外包數十萬元；現在個人用自然語言就能快速做出可用原型',
  source: '市場數據：Lovable ARR 達 $6 億美元、Cursor（Anysphere）ARR 達 $40 億美元（2026）',
  notes:
    '最後一組企業案例是 Lovable 與 Cursor。過去中小企業或個人有很多細碎的數位需求，卻請不起工程師開發；這類工具讓軟體製作門檻大幅下移，讓一人就能快速把想法變成能運行的產品，也因此創造出極快的訂閱營收成長。',
  bodyHtml: `
    <div class="sb-grid-2-biz">
      <div data-step="1" style="display:flex; flex-direction:column; gap:14px; min-height:0;">
        <div class="sb-biz-header">
          <div class="sb-biz-brand">
            <div class="sb-biz-logo"><img src="${IMG_BASE}/logos/lovable.png" alt="Lovable" /></div>
            <div class="sb-biz-logo"><img src="${IMG_BASE}/logos/cursor.svg" alt="Cursor" /></div>
            <div>
              <div class="sb-biz-title">Lovable &amp; Cursor</div>
              <div class="sb-biz-sub">AI 軟體生成與輔助開發工具代表</div>
            </div>
          </div>
        </div>
        <div class="sb-kv red" style="margin:0;">
          <div class="sb-kv-label" style="color:var(--red);">過去的門檻</div>
          <div class="sb-kv-text">中小店家與個人有許多微小的流程痛點（預約、內部表單、分析工具），但外包開發費用高、維護更貴，長期只能靠手工處理。</div>
        </div>
        <div class="sb-kv green" style="margin:0;">
          <div class="sb-kv-label" style="color:var(--green);">Vibe Coding 帶來的改變</div>
          <div class="sb-kv-text">不懂寫程式的人也能透過自然語言描述需求、反覆修改，把開發原型的時間從幾個月壓縮到幾天甚至幾小時。</div>
        </div>
        <div class="sb-card soft" style="padding:18px 24px; margin-top:auto;">
          <div class="sb-hbar-row" style="margin-bottom:14px;">
            <div class="sb-hbar-head" style="font-size:20px;"><span>Lovable（無碼 AI 應用生成）</span><span style="color:var(--blue);">$6 億美元 ARR</span></div>
            <div class="sb-hbar-track" style="height:22px;"><div class="sb-hbar-fill" style="width:18%; background:var(--blue);"></div></div>
          </div>
          <div class="sb-hbar-row" style="margin-bottom:0;">
            <div class="sb-hbar-head" style="font-size:20px;"><span>Cursor（AI 程式開發環境）</span><span style="color:var(--green);">$40 億美元 ARR</span></div>
            <div class="sb-hbar-track" style="height:22px;"><div class="sb-hbar-fill" style="width:100%; background:var(--green);"></div></div>
          </div>
        </div>
      </div>
      <div class="sb-art-frame" data-step="2">
        <img src="${IMG_BASE}/biz/vibe-coding-biz.jpg" alt="Vibe Coding 一人團隊意象圖" style="flex:1; min-height:0;" />
        <div class="sb-art-cap">開發方式轉變：一個人提出構想與規格，由多個 AI 助手分工完成介面與邏輯</div>
      </div>
    </div>
  `,
});
