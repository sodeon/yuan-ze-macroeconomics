import { createBoardSlide } from '../../boardSlide.js';

export const slide06 = createBoardSlide({
  id: 'p1-slide-06',
  eyebrow: '05 服務架構',
  eyebrowClass: 'blue',
  time: '5 min',
  title: '服務高資產的核心：全收斂在「成長・防禦・傳承」三大支柱',
  subtitle:
    '大眾理財只問「買哪支會漲？」；私人銀行是用三根頂層支柱，替家族蓋一座 30 年不倒的財務堡壘。',
  source: '私人銀行與家族辦公室核心服務架構｜對照原 Ch10：壓低家族資本之制度性折舊率 δ',
  notes: {
    'step-0':
      '很多同學以為私人銀行就是幫有錢人選飆股，其實完全不是！把所有頂級財富管理服務整理起來，就只有三大頂層支柱：成長、防禦、傳承。',
    'step-1':
      '【三根支柱】一、成長（Growth）：不只是買股票，還包括用 Lombard Loan 質借活化資產（不用賣公司股票就能借錢）、拿到散戶買不到的 PE/VC 私募門票；二、防禦（Defense）：搞定跨國稅務、市場與匯率 Hedge，並用信託法律防火牆隔開企業負債與訴訟；三、傳承（Legacy）：閉鎖控股與家族憲法、二代接班陪跑，以及教育人脈與慈善基金會。',
    'step-2':
      '【一句話點破】大眾理財只做了第一欄「成長」的 10%；私人銀行真正的護城河，八成藏在「防禦（稅＋Hedge）」與「傳承」裡！從總經看，這是在壓低資本折舊率 δ，避免複利被單一事件中斷。',
  },
  bodyHtml: `
    <div class="sb-grid-3" data-step="1">
      <div class="sb-card green">
        <div style="margin-bottom:12px;">
          <h3 style="color:var(--green); margin-bottom:8px;">📈 一、成長（Growth）</h3>
          <span class="sb-tag green">讓資本有效複利與活化</span>
        </div>
        <ul>
          <li><strong>全球多元資產配置：</strong>跨股、債、私募與另類資產，追求長期風險調整後報酬。</li>
          <li><strong>專屬金融通路（Access）：</strong>取得散戶買不到的機構級 PE、VC、私募信貸與 IPO 基石配額。</li>
          <li><strong>信用槓桿活化（Lombard Loan）：</strong>不賣掉核心公司股票，抵押金融資產借低利資金再投資或週轉。</li>
        </ul>
      </div>

      <div class="sb-card blue">
        <div style="margin-bottom:12px;">
          <h3 style="color:var(--blue); margin-bottom:8px;">🛡️ 二、防禦（Defense）</h3>
          <span class="sb-tag blue">稅務優化與風險 Hedge</span>
        </div>
        <ul>
          <li><strong>下檔與匯率對沖（Hedge）：</strong>多幣別避險、結構性下檔保護，黑天鵝來襲時絕不傷筋動骨。</li>
          <li><strong>跨國稅務規劃：</strong>合法優化所得稅、遺產稅、贈與稅、資本利得稅與雙重課稅。</li>
          <li><strong>信託法律防火牆（Trust）：</strong>隔離企業經營負債、商業訴訟、婚姻變故與地緣政治風險。</li>
        </ul>
      </div>

      <div class="sb-card yellow">
        <div style="margin-bottom:12px;">
          <h3 style="color:#8A5D00; margin-bottom:8px;">🏛️ 三、傳承（Legacy）</h3>
          <span class="sb-tag yellow">讓財富與價值跨代延續</span>
        </div>
        <ul>
          <li><strong>家族治理與股權設計：</strong>閉鎖型控股公司、家族憲法與遺囑分權，防止「兄弟鬩牆分家」。</li>
          <li><strong>二代接班與財商陪跑：</strong>協助下一代理解資產責任，或安排專業經理人銜接企業轉型。</li>
          <li><strong>圈層與慈善延續：</strong>頂級教育醫療資源、高資產同溫層人脈與家族慈善基金會。</li>
        </ul>
      </div>
    </div>

    <div class="sb-takeaway" data-step="2">
      一句話點破真相：大眾理財只做了第一欄「成長」的 10%；私人銀行與家族辦公室真正的護城河，<span style="color:#F4B400;">八成藏在「防禦（稅＋Hedge）」與「傳承」裡！</span>
    </div>
  `,
});
