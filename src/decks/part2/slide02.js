import { createBoardSlide } from '../../boardSlide.js';

const BARS = [
  { y: '2022', v: 647, p: '13.5%', h: 78, c: '#9E9A90' },
  { y: '2023', v: 834, p: '19.3%', h: 102, c: '#66635C' },
  { y: '2024', v: 1325, p: '27.9%', h: 162, c: '#1E64D8' },
  { y: '2025', v: 2512, p: '39.2%', h: 294, c: '#E53935' },
];

export const slide02 = createBoardSlide({
  id: 'p2-slide-02',
  eyebrow: '02 台灣出口觀察 · 財政部海關統計',
  eyebrowClass: 'blue',
  time: '2 min',
  title: '這不是遙遠的矽谷話題：AI 已改寫台灣的出口結構',
  subtitle: '短短三年間，台灣資通與視聽產品出口額成長近 4 倍，2025 年占比升至 39.2%',
  source: '資料來源：財政部關務署《海關進出口貿易統計》（2022–2025 全年出口總值）',
  notes:
    '我們先從台灣自己的帳本看起。2022 年時，台灣資通與視聽產品（以伺服器與網通為主）出口約 647 億美元、占總出口 13.5%；到 2025 年已上升至 2,512 億美元、占比 39.2%，首度成為台灣最大的出口類別。',
  bodyHtml: `
    <div class="sb-grid-2-wide" style="align-items:stretch;">
      <div class="sb-card" data-step="1" style="justify-content:center;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:18px;">
          <h3 style="margin:0;">台灣「資通與視聽產品」出口金額與占比</h3>
          <span class="sb-stat-pill">2022 → 2025 成長 3.9 倍</span>
        </div>
        <svg viewBox="0 0 860 410" style="width:100%; height:auto; display:block;">
          <line x1="60" y1="350" x2="820" y2="350" stroke="#1A1A1A" stroke-width="3.5" stroke-linecap="round" />
          ${BARS.map((d, i) => {
            const x = 112 + i * 182;
            const top = 350 - d.h;
            return `
              <rect x="${x}" y="${top}" width="110" height="${d.h}" rx="14" fill="${d.c}" />
              <text x="${x + 55}" y="${top - 34}" text-anchor="middle" font-size="24" font-weight="900" fill="${d.c}">$${d.v.toLocaleString()}億</text>
              <text x="${x + 55}" y="${top - 10}" text-anchor="middle" font-size="19" font-weight="800" fill="#66635C">占 ${d.p}</text>
              <text x="${x + 55}" y="388" text-anchor="middle" font-size="22" font-weight="${i === 3 ? 900 : 700}" fill="#1A1A1A">${d.y}</text>
            `;
          }).join('')}
        </svg>
      </div>
      <div style="display:flex; flex-direction:column; gap:24px;" data-step="2">
        <div class="sb-card red" style="flex:1; justify-content:center;">
          <div style="font-size:20px; font-weight:800; color:var(--red);">2025 年出口結構轉折</div>
          <div class="sb-big-num" style="color:var(--red); margin:12px 0;">39.2%</div>
          <p>以 AI 伺服器為主的資通產品，首度超越傳統電子零組件，成為台灣出口最主要的推力。</p>
        </div>
        <div class="sb-card soft" style="flex:1; justify-content:center;">
          <h3 style="font-size:26px; margin-bottom:10px;">與總經課本的直接連結</h3>
          <p>在 GDP 恆等式 <b>Y = C + I + G + (X − M)</b> 中，AI 已是左右台灣外貿、投資與分配的核心變數。</p>
        </div>
      </div>
    </div>
  `,
});
