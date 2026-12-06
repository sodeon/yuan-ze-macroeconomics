import { createBoardSlide, IMG_BASE } from '../../boardSlide.js';

export const slide09 = createBoardSlide({
  id: 'p1-slide-09',
  eyebrow: '08 報酬哲學',
  eyebrowClass: 'yellow',
  time: '4 min',
  title: '並不是每個有錢人都想賺暴利：高資產世界的兩大門派',
  subtitle:
    '「致富」靠集中押注，「守富」靠極度分散——真正的大錢多半採用「核心 ＋ 衛星」雙軌並行。',
  source: 'Core–Satellite 資產配置架構｜總經連結：風險趨避（Risk Aversion）與跨期消費平滑',
  notes: {
    'step-0':
      '打破大二生最大迷思：「有錢人一定都很會炒飆股！」錯！當你的資產規模跨過門檻，邊際效用與風險不對稱會徹底改變你的投資哲學。',
    'step-1':
      '【兩大門派對照】當你只有 10 萬塊，翻倍變 20 萬很爽、歸零再打工就好；但當你有 5 億，賺到 10 億牛排不會變兩倍好吃，虧掉 4 億卻會毀掉整個家族！所以「守成派」鎖定穩定 7~8% 永續領息；而累積期新貴與主動型家辦才走「進攻派」拼 15%+ / 數倍 Alpha。',
    'step-2':
      '【Core–Satellite＋Ray Dalio】現實中頂級家族幾乎都用「核心 ＋ 衛星」：先拿 70%~85% 穩住 7~8% 核心底倉保三代衣食無虞，再用輸得起的 15%~30% 衛星部位去投 PE/VC/直投。橋水創辦人 Ray Dalio 說得最精準：「分散配置是投資界唯一免費的午餐。」',
  },
  bodyHtml: `
    <div class="sb-grid-2" data-step="1" style="flex:1;">
      <div class="sb-card blue">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
          <h3 style="color:var(--blue); margin:0;">🐢 守成派：追求穩定 7% ~ 8%</h3>
          <span class="sb-stat-pill">Capital Preservation</span>
        </div>
        <ul style="gap:14px; margin-top:8px;">
          <li><strong>核心目標：</strong>不求暴富，只求<strong>絕不縮水、永續領息、跨代傳承</strong>。</li>
          <li><strong>真實心態：</strong>輸不起（資產翻倍牛排不會變兩倍好吃，腰斬卻毀掉家族）。</li>
          <li><strong>代表對象：</strong>已退休企業主、老錢家族信託、哈佛／耶魯大學捐贈基金。</li>
        </ul>
      </div>

      <div class="sb-card green">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
          <h3 style="color:var(--green); margin:0;">🚀 進攻派：超額獲利 15%+ / 數倍</h3>
          <span class="sb-stat-pill green">Alpha Seeking</span>
        </div>
        <ul style="gap:14px; margin-top:8px;">
          <li><strong>核心目標：</strong>利用門檻、時間與產業優勢，創造遠超大盤的 <strong>Alpha</strong>。</li>
          <li><strong>真實心態：</strong>願鎖資金 <strong>7~10 年</strong>、押注長期科技與產業大趨勢。</li>
          <li><strong>代表對象：</strong>累積期科技新貴、連續創業者、主動型家族辦公室。</li>
        </ul>
      </div>
    </div>

    <div class="sb-card" data-step="2" style="margin-top:20px; flex:0 0 auto; padding:20px 26px;">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:20px; margin-bottom:16px;">
        <div>
          <h3 style="margin:0 0 4px;">🎯 頂級高資產的真實做法：「核心 ＋ 衛星（Core–Satellite）」</h3>
          <div style="font-size:19px; color:var(--muted); font-weight:700;">
            先用七八成底倉鎖死家族安全線，再用輸了也不傷本的二三成去拼超額報酬。
          </div>
        </div>
        <div class="sb-portrait" style="padding:10px 16px; flex-shrink:0;">
          <img src="${IMG_BASE}/people/ray-dalio.jpg" alt="Ray Dalio" style="width:70px; height:70px;" />
          <div>
            <div class="sb-portrait-name" style="font-size:19px;">Ray Dalio（橋水基金創辦人）</div>
            <div class="sb-portrait-desc" style="font-size:17px;">「分散配置是投資界唯一免費的午餐」</div>
          </div>
        </div>
      </div>

      <div style="display:flex; height:58px; border-radius:14px; overflow:hidden; font-size:21px; font-weight:900; color:#FFFFFF; border:3px solid var(--ink);">
        <div style="width:76%; background:var(--blue); display:flex; align-items:center; justify-content:center; padding:0 16px;">
          70% ~ 85% 核心底倉（穩健 7~8%：投資級債、權值股、核心收租資產）
        </div>
        <div style="width:24%; background:var(--green); display:flex; align-items:center; justify-content:center; border-left:3px solid var(--ink); padding:0 12px;">
          15% ~ 30% 衛星（PE / VC / 直投）
        </div>
      </div>
    </div>
  `,
});
