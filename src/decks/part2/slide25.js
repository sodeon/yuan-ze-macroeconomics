import { IMG_BASE, createBoardSlide } from '../../boardSlide.js';

const PTS = [
  { y: '1995', l: 47.0, c: 32.0 },
  { y: '2005', l: 44.5, c: 33.5 },
  { y: '2015', l: 44.2, c: 34.5 },
  { y: '2020', l: 45.1, c: 34.8 },
  { y: '2023', l: 44.4, c: 33.3 },
  { y: '2024', l: 43.1, c: 35.1 },
];

const toX = (i) => 165 + (1245 * i) / 5;
const toY = (v) => 274 - ((v - 30) / 20) * 224;
const dLabor = PTS.map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(i)} ${toY(p.l).toFixed(1)}`).join(' ');
const dCap = PTS.map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(i)} ${toY(p.c).toFixed(1)}`).join(' ');

export const slide25 = createBoardSlide({
  id: 'p2-slide-25',
  eyebrow: '25 分配面觀察 · 主計總處 30 年統計',
  eyebrowClass: 'red',
  time: '2 min',
  title: '回到總經分配面：台灣 GDP 30 年勞動與資本份額的變化',
  subtitle: '當經濟越傾向資本與算力密集，營業盈餘比重上升、受僱報酬比重趨緩——這也接回了 Part 1 的主題',
  source: '資料來源：行政院主計總處《國民所得統計》（1995–2024 受僱人員報酬 vs. 營業盈餘占 GDP 比重）',
  notes:
    '用主計總處 30 年的分配面數據，把 Part 1 與 Part 2 連起來。1995 年台灣受僱報酬占 GDP 約 47%，到 2024 年來到 43.1% 的相對低檔，而代表資本報酬的營業盈餘升至 35.1%。在 Solow 模型裡資本報酬會遞減，但 AI 算力與規模經濟讓資本端展現出接近 AK 模型的不遞減特性——這就是為什麼理解 AI 經濟，同時也是在理解貧富差距與資產配置。',
  bodyHtml: `
    <div style="display:flex; flex-direction:column; gap:20px; flex:1; min-height:0;">
      <div class="sb-card" data-step="1" style="flex:1; justify-content:space-between; padding:24px 34px;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div style="display:flex; gap:30px; font-size:21px; font-weight:800;">
            <span style="color:var(--blue);">━ 受僱人員報酬（勞動份額：47.0% → 43.1%）</span>
            <span style="color:var(--red);">━ 營業盈餘（資本份額：32.0% → 35.1%）</span>
          </div>
          <span class="sb-stat-pill red">2024 年勞動份額處於相對低檔</span>
        </div>
        <svg viewBox="0 0 1540 326" style="width:100%; height:auto; display:block;">
          ${[30, 35, 40, 45, 50]
            .map((tick) => {
              const ty = toY(tick);
              return `
                <line x1="100" y1="${ty.toFixed(1)}" x2="1470" y2="${ty.toFixed(1)}" stroke="${tick === 30 ? '#1A1A1A' : '#DCD8CE'}" stroke-width="${tick === 30 ? 3 : 2}" stroke-dasharray="${tick === 30 ? '' : '8 8'}" />
                <text x="82" y="${(ty + 7).toFixed(1)}" text-anchor="end" font-size="19" font-weight="700" fill="#66635C">${tick}%</text>
              `;
            })
            .join('')}
          <path d="${dLabor}" data-draw="1" fill="none" stroke="#1E64D8" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
          <path d="${dCap}" data-draw="1" fill="none" stroke="#E53935" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
          ${PTS.map((p, i) => {
            const cx = toX(i);
            const yl = toY(p.l);
            const yc = toY(p.c);
            const last = i === 5;
            return `
              <circle cx="${cx}" cy="${yl.toFixed(1)}" r="${last ? 10 : 7.5}" fill="#1E64D8" stroke="#FFFFFF" stroke-width="3" />
              <text x="${cx}" y="${(yl - 18).toFixed(1)}" text-anchor="middle" font-size="${last ? 23 : 20}" font-weight="${last ? 900 : 800}" fill="#1E64D8">${p.l.toFixed(1)}%</text>
              <circle cx="${cx}" cy="${yc.toFixed(1)}" r="${last ? 10 : 7.5}" fill="#E53935" stroke="#FFFFFF" stroke-width="3" />
              <text x="${cx}" y="${(i === 0 ? yc - 18 : yc + 32).toFixed(1)}" text-anchor="middle" font-size="${last ? 23 : 20}" font-weight="${last ? 900 : 800}" fill="#E53935">${p.c.toFixed(1)}%</text>
              <text x="${cx}" y="310" text-anchor="middle" font-size="21" font-weight="${last ? 900 : 700}" fill="#1A1A1A">${p.y}</text>
            `;
          }).join('')}
        </svg>
      </div>
      <div class="sb-portrait dark" data-step="2" style="padding:18px 26px; flex-shrink:0;">
        <img src="${IMG_BASE}/people/robert-solow.jpg" alt="Robert Solow" />
        <div>
          <div class="sb-portrait-name">從 Solow 報酬遞減到 AK 資本集中（串聯 Part 1 與 Part 2）</div>
          <div class="sb-portrait-desc">高度資本與技術密集的產業結構，讓成長果實更傾向資本端——這也是為什麼我們同時需要懂勞動轉型，也要懂資本市場與資產管理。</div>
        </div>
      </div>
    </div>
  `,
});
