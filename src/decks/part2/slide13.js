import { createBoardSlide, renderStockSvg } from '../../boardSlide.js';

const PLTR_CHART = renderStockSvg(
  [
    { y: '2023底', v: 17.2, l: '$17.2', rev: 22.3, revLabel: '營收 $22.3億' },
    { y: '2024底', v: 75.6, l: '$75.6', rev: 28.7, revLabel: '營收 $28.7億' },
    { y: '2025底', v: 177.8, l: '$177.8', rev: 44.8, revLabel: '營收 $44.8億' },
    { y: '2026.12', v: 173, l: '~$173', rev: 85.3, revLabel: '財測 ~$85.3億' },
  ],
  {
    maxVal: 215,
    maxRev: 98,
    color: '#1E64D8',
    revColor: '#1B8A5A',
    stockLegend: 'PLTR 股價（美元）',
    revLegend: '年營收（美元）',
    highlightIdx: 2,
    height: 292,
  },
);

export const slide13 = createBoardSlide({
  id: 'p2-slide-13',
  eyebrow: '13 企業案例 1（下）· 市場定價與韓國散戶現象',
  eyebrowClass: 'blue',
  time: '2 min',
  title: 'Palantir 的另一面：股價十倍上漲與韓國散戶的狂熱',
  subtitle: '一家偏 B2B 與國防的企業軟體公司，竟在首爾開潮牌快閃店、讓韓國散戶投入逾 58 億美元',
  source: '資料來源：韓國預託結算院（KSD / SEIBro）、Korea Herald、Palantir 官方公告（2025–2026）',
  notes:
    '看股票不能只看商業模式，也要看籌碼與市場情緒。Palantir 股價從 2023 底的 17 美元漲到 170 美元以上，背後有一股非常有意思的力量——韓國散戶（西學螞蟻）。根據韓國預託結算院 KSD 統計，韓國散戶持有 PLTR 金額突破 58.5 億美元，每逢回檔反而大舉逢低買進；Palantir 甚至兩度在首爾聖水洞、漢南洞開周邊快閃店，限量外套幾小時完售。這提醒我們：股價裡同時包含基本面，也包含極高的信仰溢價。',
  bodyHtml: `
    <div class="sb-grid-2" style="align-items:stretch;">
      <div class="sb-card" data-step="1" style="justify-content:space-between;">
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <h3 style="margin:0;">PLTR 股價 × 年營收（2023–2026）</h3>
            <span class="sb-stat-pill">股價 10x · 營收 3.8x</span>
          </div>
          <div style="font-size:19px; color:var(--muted); font-weight:600; margin-bottom:6px;">2025 股價先行暴漲 10 倍，2026 營收倍增追上消化高估值</div>
        </div>
        ${PLTR_CHART}
        <div class="sb-kv yellow" style="margin-top:12px; margin-bottom:0;">
          <div class="sb-kv-label" style="color:var(--yellow);">投資思考</div>
          <div class="sb-kv-text">好公司不等於任何價格都便宜：當股價高度仰賴市場期待，估值波動風險也隨之放大。</div>
        </div>
      </div>
      <div class="sb-card blue" data-step="2" style="justify-content:space-between;">
        <h3 style="color:var(--blue); margin-bottom:10px;">🇰🇷 韓國散戶「西學螞蟻」的具體證據</h3>
        <div style="display:flex; flex-direction:column; gap:14px; flex:1; justify-content:center;">
          <div class="sb-kv blue" style="margin:0;">
            <div class="sb-kv-label" style="color:var(--blue);">① KSD 持股金額突破 58.5 億美元</div>
            <div class="sb-kv-text">據韓國預託結算院（KSD）統計，韓國個人投資人持有 Palantir 規模躍居海外熱門美股前段班，與 Tesla、Nvidia 並列核心愛股，每次拉回皆見大舉逢低承接。</div>
          </div>
          <div class="sb-kv green" style="margin:0;">
            <div class="sb-kv-label" style="color:var(--green);">② 首爾聖水洞快閃店（2025.10）</div>
            <div class="sb-kv-text">Palantir 在首爾開設首間海外周邊快閃店，兩天吸引近 <b>5,000 人</b>朝聖，CEO Alex Karp 親自現身；韓國迅速成為美國以外第二大周邊市場。</div>
          </div>
          <div class="sb-kv purple" style="margin:0;">
            <div class="sb-kv-label" style="color:var(--purple);">③ 漢南洞二度快閃（2026.10）</div>
            <div class="sb-kv-text">以「Sovereign AI」為題推出韓國限定外套與高爾夫風格周邊，開賣數小時即完售——罕見地把 B2B 軟體做成了粉絲經濟。</div>
          </div>
        </div>
      </div>
    </div>
  `,
});
