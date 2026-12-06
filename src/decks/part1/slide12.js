import { createBoardSlide } from '../../boardSlide.js';

export const slide12 = createBoardSlide({
  id: 'p1-slide-12',
  eyebrow: '10 服務架構',
  eyebrowClass: 'blue',
  title: '服務高資產的核心：全收斂在「成長・防禦・傳承」三大支柱',
  subtitle:
    '大眾理財只問「買哪支會漲？」；私人銀行是用三根頂層支柱，替家族蓋一座 30 年不倒的財務堡壘。',
  source:
    '私人銀行與家族辦公室核心服務架構｜對照原 Ch10：壓低家族資本之制度性折舊率 δ',
  notes: {
    'step-0':
      '很多同學以為私人銀行就是幫有錢人選飆股，其實完全不是！把所有頂級財富管理服務整理起來，就只有三大頂層支柱：成長、防禦、傳承。',
    'step-1':
      '【三根支柱】一、成長（Growth）：不只是買股票，還包括用 Lombard Loan 質借活化資產（不用賣公司股票就能借錢）、拿到散戶買不到的 PE/VC 私募門票；二、防禦（Defense）：搞定跨國稅務、市場與匯率 Hedge，並用信託法律防火牆隔開企業負債與訴訟；三、傳承（Legacy）：閉鎖控股與家族憲法、二代接班陪跑，以及教育人脈與慈善基金會。',
    'step-2':
      '【結構比較】大眾理財只做了第一欄「成長」的一小部分；私人銀行真正的護城河，八成藏在「防禦（稅＋Hedge）」與「傳承」裡！從總經看，這是在壓低資本折舊率 δ，避免複利被單一事件中斷。',
  },
  bodyHtml: `
    <div class="sb-grid-3" data-step="1">
      <div class="sb-card green">
        <div style="margin-bottom:10px;">
          <h3 style="color:var(--green); margin-bottom:8px;">📈 一、成長（Growth）</h3>
          <span class="sb-tag green">資本複利與資產活化</span>
        </div>
        <ul>
          <li><strong>全球多元配置：</strong>跨股、債、私募與另類資產，追求風險調整後報酬。</li>
          <li><strong>專屬通路（Access）：</strong>取得機構級 PE、VC、私募信貸與 IPO 配額。</li>
          <li><strong>質借活化（Lombard Loan）：</strong>不賣核心股票，抵押借低利資金運用。</li>
        </ul>
      </div>

      <div class="sb-card blue">
        <div style="margin-bottom:10px;">
          <h3 style="color:var(--blue); margin-bottom:8px;">🛡️ 二、防禦（Defense）</h3>
          <span class="sb-tag blue">稅務優化與風險 Hedge</span>
        </div>
        <ul>
          <li><strong>下檔與匯率對沖：</strong>多幣別避險與下檔保護，黑天鵝來襲不傷筋動骨。</li>
          <li><strong>跨國稅務規劃：</strong>合法優化所得稅、遺贈稅、資本利得稅與雙重課稅。</li>
          <li><strong>信託法律防火牆：</strong>隔離企業負債、商業訴訟、婚姻變故與地緣風險。</li>
        </ul>
      </div>

      <div class="sb-card yellow">
        <div style="margin-bottom:10px;">
          <h3 style="color:#8A5D00; margin-bottom:8px;">🏛️ 三、傳承（Legacy）</h3>
          <span class="sb-tag yellow">財富與價值跨代延續</span>
        </div>
        <ul>
          <li><strong>家族治理與股權：</strong>閉鎖控股公司、家族憲法與遺囑分權，防止分家。</li>
          <li><strong>二代接班陪跑：</strong>培養資產責任，或安排專業經理人銜接轉型。</li>
          <li><strong>圈層與慈善延續：</strong>頂級教育醫療資源、同溫層人脈與慈善基金會。</li>
        </ul>
      </div>
    </div>

    <div
      data-step="2"
      style="margin-top:16px; display:grid; grid-template-columns:1fr 1.6fr; gap:20px; flex-shrink:0;"
    >
      <div class="sb-kv" style="margin:0; border:3px solid var(--border); padding:14px 22px;">
        <div class="sb-kv-label" style="color:var(--muted); font-size:21px;">🏦 一般大眾理財視角</div>
        <div class="sb-kv-text" style="font-size:22px;">
          九成精力聚焦在第一欄「<strong>成長</strong>」的挑選標的與進出場時點。
        </div>
      </div>

      <div class="sb-kv blue" style="margin:0; border:3px solid var(--blue); padding:14px 22px;">
        <div class="sb-kv-label" style="color:var(--blue); font-size:21px;">🏛️ 私人銀行與家族辦公室真正護城河</div>
        <div class="sb-kv-text" style="font-size:22px;">
          <strong>八成核心價值藏在「防禦（稅務＋Hedge）」與「傳承」</strong>——壓低家族資本的制度性折舊率 <strong>δ</strong>。
        </div>
      </div>
    </div>
  `,
});
