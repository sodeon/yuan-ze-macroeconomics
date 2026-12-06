import { IMG_BASE, createBoardSlide } from '../../boardSlide.js';

export const slide20 = createBoardSlide({
  id: 'p2-slide-20',
  eyebrow: '20 制度經濟學視角 · 交易成本',
  eyebrowClass: 'green',
  time: '2 min',
  title: '用經濟學解釋：寇斯（Coase）的交易成本與人效變化',
  subtitle: '當 AI 把內部溝通與外部協調成本大幅壓低，小而精的團隊開始創造驚人的人均產值',
  source: '理論對接：Ronald Coase《廠商的本質》（1937）× 2026 企業人均年產值比較',
  notes:
    '用 1991 年諾貝爾經濟學獎得主寇斯的理論來看就非常清楚：公司之所以存在，是因為去市場上找人簽約協調的「交易成本」太高。當 AI 把這層協調成本壓低，傳統大型組織的中層摩擦力反而成了負擔，像 Cursor 僅約 300 人就能支撐 40 億美元 ARR，人均產值達到傳統財星 500 強的 26 倍。',
  bodyHtml: `
    <div style="display:flex; flex-direction:column; gap:22px; flex:1; justify-content:center; min-height:0;">
      <div class="sb-portrait green" data-step="1" style="padding:20px 26px;">
        <img src="${IMG_BASE}/people/ronald-coase.jpg" alt="Ronald Coase" style="width:94px; height:94px;" />
        <div>
          <div class="sb-portrait-name" style="font-size:24px;">Ronald Coase（寇斯）｜1991 諾貝爾經濟學獎《廠商的本質》</div>
          <div class="sb-portrait-desc" style="font-size:20.5px;">企業規模的邊界，取決於「內部管理成本」與「外部市場交易成本」的權衡；當 AI 壓低協調成本，精悍小團隊與一人公司便獲得前所未有的競爭空間。</div>
        </div>
      </div>
      <div class="sb-card" data-step="1" style="padding:26px 34px; flex:1; justify-content:center;">
        <h3 style="margin-bottom:22px;">每位員工年均產值對比（Revenue per Employee）</h3>
        <div class="sb-hbar-row">
          <div class="sb-hbar-head"><span>傳統財星 500 強企業平均</span><span style="color:var(--muted);">約 $50 萬美元 / 人</span></div>
          <div class="sb-hbar-track"><div class="sb-hbar-fill" style="width:4%; background:#8E8A80;"></div></div>
        </div>
        <div class="sb-hbar-row">
          <div class="sb-hbar-head"><span>Lovable（約 146 人創 $4 億階段）</span><span style="color:var(--blue);">約 $270 萬美元 / 人（5.4 倍）</span></div>
          <div class="sb-hbar-track"><div class="sb-hbar-fill" style="width:20%; background:var(--blue);"></div></div>
        </div>
        <div class="sb-hbar-row" style="margin-bottom:0;">
          <div class="sb-hbar-head"><span>Cursor（約 300 人創 $40 億 ARR）</span><span style="color:var(--green); font-size:26px;">約 $1,330 萬美元 / 人（26 倍）</span></div>
          <div class="sb-hbar-track"><div class="sb-hbar-fill" style="width:100%; background:var(--green);"></div></div>
        </div>
      </div>
    </div>
    <div class="sb-takeaway" data-step="2">
      對照過去：傳統軟體公司做到 40 億美元年營收往往需要上萬人；AI 時代的組織形態正在改寫。
    </div>
  `,
});
