import { IMG_BASE, createBoardSlide } from '../../boardSlide.js';

export const slide12 = createBoardSlide({
  id: 'p2-slide-12',
  eyebrow: '12 企業案例 1（上）· Palantir 商業模式',
  eyebrowClass: 'blue',
  time: '2 min',
  title: 'Palantir（PLTR）：把高門檻的企業資料顧問軟體化',
  subtitle: '透過 AIP Ontology 將企業零散的工廠、物流與醫療資料轉成 AI 可理解的模型，縮短導入週期',
  source: '企業業務整理：Palantir AIP（Artificial Intelligence Platform）與 Ontology 語意架構',
  notes:
    '第一家看 Palantir。過去大企業或政府單位內部資料各自為政，想建立即時決策系統往往要養顧問團隊駐點半年。Palantir 把這套經驗抽象成 Ontology 語意層，讓 AI 代理能直接理解企業流程，透過幾天期的 Bootcamp 協助客戶上線，逐步從高人力服務轉向高毛利軟體平台。',
  bodyHtml: `
    <div class="sb-grid-2-biz">
      <div data-step="1" style="display:flex; flex-direction:column; gap:14px; min-height:0;">
        <div class="sb-biz-header">
          <div class="sb-biz-brand">
            <div class="sb-biz-logo"><img src="${IMG_BASE}/logos/palantir.svg" alt="Palantir" /></div>
            <div>
              <div class="sb-biz-title">Palantir Technologies</div>
              <div class="sb-biz-sub">NASDAQ: PLTR｜企業與政府資料決策平台</div>
            </div>
          </div>
        </div>
        <div class="sb-kv red" style="margin:0;">
          <div class="sb-kv-label" style="color:var(--red);">過去的瓶頸</div>
          <div class="sb-kv-text">企業的 ERP、工廠機台、倉儲與客服資料格式彼此不相通，想做跨部門自動決策，過去得靠昂貴的客製專案與駐點工程師花數月串接。</div>
        </div>
        <div class="sb-kv green" style="margin:0;">
          <div class="sb-kv-label" style="color:var(--green);">AIP 如何改變成本結構？</div>
          <div class="sb-kv-text">先用 <b>Ontology（本體論模型）</b> 定義公司裡的「訂單、庫存、產線」關係，再讓 AI 代理在權限範圍內即時分析與建議行動，大幅縮短部署時間。</div>
        </div>
        <div class="sb-kv blue" style="margin-top:auto; margin-bottom:0;">
          <div class="sb-kv-label" style="color:var(--blue);">主要客戶群</div>
          <div class="sb-kv-text">早期以美國國防與情報機構起家，近年快速拓展至美國商業客戶（航空製造、醫療體系、能源與大型零售供應鏈）。</div>
        </div>
      </div>
      <div class="sb-art-frame" data-step="2">
        <img src="${IMG_BASE}/biz/palantir-biz.jpg" alt="Palantir AIP 架構圖" style="flex:1; min-height:0;" />
        <div class="sb-art-cap">商業架構示意：分散的企業資料 → AIP Ontology 語意核心 → 協助即時決策</div>
      </div>
    </div>
  `,
});
