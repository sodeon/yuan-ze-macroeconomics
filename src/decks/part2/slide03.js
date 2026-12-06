import { IMG_BASE, createBoardSlide } from '../../boardSlide.js';

export const slide03 = createBoardSlide({
  id: 'p2-slide-03',
  eyebrow: '03 Part A · Stanford HAI 觀察 × 演進節奏',
  eyebrowClass: 'red',
  time: '2.5 min',
  title: '參與並跟上 AI 的發展，一點也不輕鬆',
  subtitle: '研究者的坦誠觀察：模型執行力進步極快，正從單次任務走向 24 小時員工與多代理人協作',
  source: '來源：Jascha Sohl-Dickstein（擴散模型共同發明人・Anthropic 核心科學家）Stanford HAI 演講',
  notes:
    '我們從第一線科學家 Jascha 在 Stanford HAI 的分享談起。他對模型現況的形容非常傳神：「像一位熱切且博學的研究生，執行力很有天賦，只剩研究品味還不夠，但也在改善中——去年還不是如此。」他也認為 AGI 有機會在 1 到 5 年內到來，剛好涵蓋大家 2028 年畢業的時間點。',
  bodyHtml: `
    <div class="sb-grid-2-wide" style="align-items:stretch;">
      <div class="sb-card red" data-step="1" style="justify-content:space-between;">
        <div class="sb-tag red" style="align-self:flex-start;">Stanford HAI 演講洞察（預估 1～5 年 AGI）</div>
        <p style="font-size:29px; font-weight:800; line-height:1.58; color:var(--ink); margin:18px 0;">
          「現在的 Claude 感覺就像熱切且博學的研究生，<span style="color:var(--red);">執行力極具天賦（剩糟糕的研究品味，但改善中）</span>——去年還不是如此。」
        </p>
        <div class="sb-portrait red" style="background:var(--bg-paper); border-color:var(--border);">
          <img src="${IMG_BASE}/people/jascha-sohl-dickstein.jpg" alt="Jascha Sohl-Dickstein" style="width:102px; height:102px;" />
          <div>
            <div class="sb-portrait-name" style="font-size:25px;">Jascha Sohl-Dickstein</div>
            <div class="sb-portrait-desc" style="font-size:20px;">擴散模型（Diffusion）共同發明人・前 Google Brain／Anthropic 核心科學家｜預估 AGI 可能在 <b>1～5 年內</b>出現（涵蓋 2028 畢業潮）</div>
          </div>
        </div>
      </div>
      <div class="sb-card purple" data-step="2" style="justify-content:space-between;">
        <h3 style="color:var(--purple); margin-bottom:14px;">AI 能力演進的三個階段</h3>
        <div style="display:flex; flex-direction:column; gap:20px; flex:1; justify-content:center;">
          <div class="sb-evo-step">
            <span class="sb-evo-year" style="background:#66635C;">2025</span>
            <div>
              <div style="font-size:26px; font-weight:900;">完成一件事</div>
              <div style="font-size:19.5px; color:var(--muted); font-weight:600; margin-top:4px;">單點問答、寫一段程式、潤飾一份簡報</div>
            </div>
          </div>
          <div class="sb-evo-step">
            <span class="sb-evo-year" style="background:var(--blue);">2026</span>
            <div>
              <div style="font-size:26px; font-weight:900;">24 小時員工</div>
              <div style="font-size:19.5px; color:var(--muted); font-weight:600; margin-top:4px;">能承接端到端任務，持續執行測試與回報</div>
            </div>
          </div>
          <div class="sb-evo-step hi">
            <span class="sb-evo-year" style="background:var(--purple);">2027</span>
            <div>
              <div style="font-size:26px; font-weight:900; color:var(--purple);">朝向多代理人的 Team 前進</div>
              <div style="font-size:19.5px; color:var(--ink); font-weight:600; margin-top:4px;">多個專長不同的代理人平行分工、互相檢查</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
});
