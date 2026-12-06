import { IMG_BASE, VIDEO_BASE, bindClickVideoModal, createBoardSlide } from '../../boardSlide.js';

export const slide03 = createBoardSlide({
  id: 'p2-slide-03',
  eyebrow: '03 Part A · Stanford 演講觀察 × 演進節奏',
  eyebrowClass: 'red',
  title: '參與並跟上 AI 的發展，一點也不輕鬆',
  subtitle: '研究者的坦誠觀察：模型執行力進步極快，正從單次任務走向 24 小時員工與多代理人協作',
  source: '來源：Jascha Sohl-Dickstein（擴散模型共同發明人・Anthropic 核心科學家）2026 Physics & AI 演講',
  notes:
    '我們從第一線科學家 Jascha 的演講談起。點選左下影片縮圖即可播放他談「AGI 何時到來（舊金山 AI 圈共識 1～5 年）」與「Claude 像極具天賦的研究生、只剩研究品味還不夠——但一年前並非如此、一年後也將改變」的完整實錄（含繁中字幕）。',
  bodyHtml: `
    <div class="sb-grid-2-wide" style="align-items:stretch;">
      <div class="sb-card red" data-step="1" style="justify-content:space-between; gap:18px;">
        <div class="sb-tag red" style="align-self:flex-start;">演講洞察（預估 1～5 年 AGI · 點擊播放實錄）</div>
        <p style="font-size:28px; font-weight:800; line-height:1.54; color:var(--ink); margin:4px 0;">
          「現在的 Claude 感覺就像熱切且博學的研究生，<span style="color:var(--red);">執行力極具天賦（剩糟糕的研究品味，但改善中）</span>——去年還不是如此。」
        </p>
        <div style="display:flex; align-items:stretch; gap:18px;">
          <div class="sb-portrait red" style="flex:1; min-width:0; background:var(--bg-paper); border-color:var(--border); padding:14px 16px;">
            <img src="${IMG_BASE}/people/jascha-sohl-dickstein.jpg" alt="Jascha Sohl-Dickstein" />
            <div>
              <div class="sb-portrait-name" style="font-size:24px;">Jascha Sohl-Dickstein</div>
              <div class="sb-portrait-desc" style="font-size:18.5px; line-height:1.45;">擴散模型共同發明人・前 Google Brain／Anthropic 核心科學家｜預估 AGI 可能在 <b>1～5 年內</b>出現</div>
            </div>
          </div>
          <button
            type="button"
            class="sb-video-trigger"
            data-video-trigger="jascha"
            data-interactive="true"
            aria-label="播放 Jascha Sohl-Dickstein 演講影片（含繁體中文字幕）"
            style="width:284px; height:164px; border-color:rgba(229,57,53,0.75); align-self:center;"
          >
            <img src="${IMG_BASE}/video-posters/jascha-poster.jpg" alt="Jascha Sohl-Dickstein 演講影片縮圖" />
            <span class="sb-video-play-circle">▶</span>
            <span class="sb-video-pill">點擊播放（3:37・繁中字幕）</span>
          </button>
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
  onMount(board) {
    const vid = bindClickVideoModal(board, {
      triggerSelector: '[data-video-trigger="jascha"]',
      src: `${VIDEO_BASE}/jascha-agi-taste.mp4`,
      poster: `${IMG_BASE}/video-posters/jascha-poster.jpg`,
      title: 'Jascha Sohl-Dickstein 談 AGI 時程（1～5 年）與 Claude 研究品味（繁體中文字幕）',
    });
    return { onSlideLeave: () => vid.close() };
  },
});
