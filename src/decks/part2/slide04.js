import { IMG_BASE, createBoardSlide } from '../../boardSlide.js';

export const slide04 = createBoardSlide({
  id: 'p2-slide-04',
  eyebrow: '04 Part A · 多代理人協作實例',
  eyebrowClass: 'purple',
  time: '2 min',
  title: '/swarm：一個指令，就能啟動多代理人平行協作團隊',
  subtitle: '2026 年 11 月的實際進展——一個人負責提出方向與問題，背後由不同角色的代理人分工完成',
  source: '來源：The Antigravity Team（Nov 10, 2026）《Gemini 4 Carbon and /swarm》',
  notes:
    '這已經不是遙遠的未來想像。2026 年 11 月出現的 /swarm 工作流，只要下達一個研究指令（例如評估科技股與再生能源基金的配置與風險），系統就會自動派出協調者、數據分析、壓力測試與合規檢查等不同代理人平行處理。',
  bodyHtml: `
    <div style="display:flex; flex-direction:column; gap:16px; flex:1; min-height:0;">
      <div data-step="1" style="display:flex; align-items:center; justify-content:space-between; background:#FFFFFF; border:3px solid var(--border); border-radius:20px; padding:12px 24px; flex-shrink:0;">
        <div style="display:flex; align-items:center; gap:20px;">
          <span style="border:3.5px solid var(--red); color:var(--red); font-weight:900; font-size:27px; padding:5px 22px; border-radius:999px;">/swarm</span>
          <img src="${IMG_BASE}/mfb/gemini-swarm-header.jpg" alt="Gemini 4 Carbon and /swarm" style="height:64px; width:auto; object-fit:contain;" />
        </div>
        <span class="sb-tag purple" style="font-size:19px;">Nov 10, 2026 實務案例</span>
      </div>
      <div data-step="2" style="flex:1; min-height:0; background:#1A1A1A; border-radius:22px; overflow:hidden; border:3.5px solid var(--ink); display:flex; align-items:center; justify-content:center;">
        <img src="${IMG_BASE}/mfb/gemini-swarm.jpg" alt="Gemini Swarm 多代理人協同系統" style="width:100%; height:100%; object-fit:contain; display:block;" />
      </div>
    </div>
  `,
});
