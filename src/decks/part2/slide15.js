import { createBoardSlide, renderStockSvg } from '../../boardSlide.js';

const APP_CHART = renderStockSvg(
  [
    { y: '2023底', v: 39.9, l: '$39.9', rev: 18.4, revLabel: '核心 $18.4億' },
    { y: '2024底', v: 323.8, l: '$323.8', rev: 32.2, revLabel: '核心 $32.2億' },
    { y: '2025底', v: 673.8, l: '$673.8', rev: 54.8, revLabel: '營收 $54.8億' },
    { y: '2026.12', v: 400, l: '~$400 ↓', rev: 76.0, revLabel: 'TTM ~$76億' },
  ],
  {
    maxVal: 780,
    maxRev: 88,
    color: '#E53935',
    revColor: '#1B8A5A',
    stockLegend: 'APP 股價（美元）',
    revLegend: '核心廣告／年營收（美元）',
    highlightIdx: 3,
    height: 292,
  },
);

export const slide15 = createBoardSlide({
  id: 'p2-slide-15',
  eyebrow: '15 企業案例 2（下）· AppLovin 近期大幅回檔的真實原因',
  eyebrowClass: 'red',
  time: '2.5 min',
  title: 'AppLovin 為什麼近期大跌？看懂 AI 明星股背後的四重風險',
  subtitle: '股價從 $673.8 高點大幅回落至 ~$400——當一家公司利潤極高時，競爭、法務與信任檢驗也會跟著到來',
  source: '資料來源：公開市場資訊、Muddy Waters 放空報告、舊金山法院裁決與 2025–2026 財經報導',
  notes:
    '既然是大學總經課，我們不能只挑漲的講。AppLovin 從 2025 底的 673.8 美元大幅回落到 400 美元附近，背後有四個具體原因：第一，Meta 與 Unity 兩大對手正面夾擊；第二，AppLovin 控告 Unity 蒐集競價資料，但法院駁回緊急禁制令引發護城河疑慮；第三，先前的 Muddy Waters 放空報告質疑其資料追蹤合規與電商增量成效，加上 SEC 審查與集體訴訟；第四，漲多後的高 Beta 估值修正。',
  bodyHtml: `
    <div class="sb-grid-2" style="align-items:stretch;">
      <div class="sb-card" data-step="1" style="justify-content:space-between;">
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <h3 style="margin:0;">APP 股價 × 年營收（美元）</h3>
            <span class="sb-stat-pill red">營收創高・股價回檔 40%</span>
          </div>
          <div style="font-size:19px; color:var(--muted); font-weight:600; margin-bottom:6px;">核心廣告營收連年高成長，但 2026 年估值倍數遭競爭與合規壓縮</div>
        </div>
        ${APP_CHART}
        <div class="sb-kv" style="margin-top:12px; margin-bottom:0;">
          <div class="sb-kv-label" style="color:var(--ink);">公司方立場</div>
          <div class="sb-kv-text">管理層否認放空指控，強調核心手遊與電商營收及現金流仍維持高成長，多空雙方分歧劇烈。</div>
        </div>
      </div>
      <div class="sb-card red" data-step="2" style="justify-content:space-between;">
        <h3 style="color:var(--red); margin-bottom:10px;">近期股價大幅回檔的四個主因</h3>
        <div style="display:flex; flex-direction:column; gap:11px; flex:1; justify-content:center;">
          <div class="sb-kv red" style="margin:0; padding:11px 16px;">
            <div class="sb-kv-label" style="color:var(--red);">① Meta 與 Unity 正面競爭加劇</div>
            <div class="sb-kv-text" style="font-size:19.5px;">Meta 強化 iOS 廣告 AI 競價力道；對手 Unity 的 Vector 廣告平台快速成長，市場擔憂 AppLovin 的抽成率受壓。</div>
          </div>
          <div class="sb-kv yellow" style="margin:0; padding:11px 16px;">
            <div class="sb-kv-label" style="color:var(--yellow);">② 競價資料法律戰失利</div>
            <div class="sb-kv-text" style="font-size:19.5px;">AppLovin 控告 Unity 透過 SDK 取得 MAX 拍賣價格資料，但舊金山法院駁回緊急禁制令，引發數據護城河鬆動擔憂。</div>
          </div>
          <div class="sb-kv blue" style="margin:0; padding:11px 16px;">
            <div class="sb-kv-label" style="color:var(--blue);">③ 放空報告與 SEC 監管陰影</div>
            <div class="sb-kv-text" style="font-size:19.5px;">Muddy Waters 等機構曾質疑其跨平台追蹤合規性與電商真實增量（指逾半為再行銷），並伴隨 SEC 調查消息。</div>
          </div>
          <div class="sb-kv" style="margin:0; padding:11px 16px;">
            <div class="sb-kv-label" style="color:var(--ink);">④ 高估值遇上軟體股修正</div>
            <div class="sb-kv-text" style="font-size:19.5px;">累計漲幅過大、高 Beta 體質在科技軟體族群轉弱時，面臨明顯的獲利了結賣壓。</div>
          </div>
        </div>
      </div>
    </div>
  `,
});
