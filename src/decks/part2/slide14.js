import { IMG_BASE, createBoardSlide } from '../../boardSlide.js';

export const slide14 = createBoardSlide({
  id: 'p2-slide-14',
  eyebrow: '14 企業案例 2（上）· AppLovin 客戶與投放實景',
  eyebrowClass: 'green',
  time: '2 min',
  title: 'AppLovin（APP）：它的客戶是誰？廣告實際投放在哪裡？',
  subtitle: '你玩免費手機遊戲時為了多一條命看的 30 秒廣告，背後經常就是 AppLovin 的競價系統',
  source: '業務架構：AppLovin MAX（流量聚合中介）＋ Axon AI（即時出價演算法）',
  notes:
    '很多同學聽過 AppLovin 股價漲很多，卻不知道它到底賣什麼。看右邊三支手機畫面就懂了：當你玩免費消消樂或休閒手遊，想多領金幣而點開的 30 秒獎勵影片、過關跳出的迷你試玩廣告，以及近年新增的 App 內電商購物卡，就是它的實體投放場域。它把全球數十萬款 App 的零碎廣告版位聚合起來，用 Axon AI 在毫秒間幫廣告主找到最可能付費的人。',
  bodyHtml: `
    <div class="sb-grid-2-biz">
      <div data-step="1" style="display:flex; flex-direction:column; gap:14px; min-height:0;">
        <div class="sb-biz-header">
          <div class="sb-biz-brand">
            <div class="sb-biz-logo"><img src="${IMG_BASE}/logos/applovin.png" alt="AppLovin" /></div>
            <div>
              <div class="sb-biz-title">AppLovin</div>
              <div class="sb-biz-sub">NASDAQ: APP｜行動 App 廣告競價平台</div>
            </div>
          </div>
        </div>
        <div class="sb-kv green" style="margin:0;">
          <div class="sb-kv-label" style="color:var(--green);">誰付錢給它？（廣告主客戶）</div>
          <div class="sb-kv-text"><b>① 全球手遊與行動 App 開發商</b>（核心大宗，追求精準買到願意課金的玩家）；<b>② 電商與 D2C 消費品牌</b>（近年重點拓展的新客戶群）。</div>
        </div>
        <div class="sb-kv blue" style="margin:0;">
          <div class="sb-kv-label" style="color:var(--blue);">廣告實際出現在哪裡？（版位來源）</div>
          <div class="sb-kv-text">透過自家 <b>MAX 中介平台</b>串接全球數十萬款免費休閒手遊與工具 App，把玩家過關或領獎勵時的零碎注意力，即時拍賣給出價最划算的廣告主。</div>
        </div>
        <div class="sb-kv" style="margin-top:auto; margin-bottom:0; border:2px solid var(--border);">
          <div class="sb-kv-label" style="color:var(--ink);">AI 扮演的角色（Axon 引擎）</div>
          <div class="sb-kv-text">過去人工投手只顧得起大品牌；Axon AI 在毫秒內依裝置與行為訊號預測轉化率，自動出價並從結果持續微調。</div>
        </div>
      </div>
      <div class="sb-art-frame" data-step="2">
        <img src="${IMG_BASE}/biz/applovin-placements.jpg" alt="AppLovin 廣告實體投放場景" style="flex:1; min-height:0;" />
        <div class="sb-art-cap">實際投放場景：免費手遊 30 秒獎勵影片、可互動試玩廣告（Playable Ad）、App 內電商購物卡</div>
      </div>
    </div>
  `,
});
