import { createBoardSlide } from '../../boardSlide.js';

const PTS = [
  { y: '2005', emp: 37.7, gdp: 0.91, atm: '2.42萬台' },
  { y: '2010', emp: 38.8, gdp: 0.98, atm: '2.61萬台' },
  { y: '2015', emp: 40.9, gdp: 1.15, atm: '2.73萬台' },
  { y: '2020', emp: 42.3, gdp: 1.38, atm: '3.15萬台' },
  { y: '2024', emp: 43.5, gdp: 1.65, atm: '3.31萬台' },
];

const toX = (i) => 170 + (1220 * i) / 4;
const toYEmp = (v) => 350 - ((v - 35) / 10) * 276;
const toYGdp = (v) => 350 - ((v - 0.7) / 1.1) * 276;
const dEmp = PTS.map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(i)} ${toYEmp(p.emp).toFixed(1)}`).join(' ');
const dGdp = PTS.map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(i)} ${toYGdp(p.gdp).toFixed(1)}`).join(' ');

export const slide09 = createBoardSlide({
  id: 'p2-slide-09',
  eyebrow: '09 台灣金融業實證 · 金管會 × 主計總處',
  eyebrowClass: 'green',
  time: '2.5 min',
  title: '台灣金融業 20 年觀察：ATM 增 37%，就業人數與產值同步成長',
  subtitle: '2005–2024 年間，金融業就業人數（37.7萬 → 43.5萬）與名目產值（0.91兆 → 1.65兆）高度正相關（r = 0.92）',
  source: '資料來源：主計總處《受僱員工薪資調查》《國民所得統計》、金管會銀行局 ATM 統計（2005–2024）',
  notes:
    '台灣過去 20 年就是 ATM 劇本很好的檢驗：ATM 數量增加 37%，網銀與行動支付普及，但金融業人數並沒有萎縮，反而隨著整體金融產值成長 81% 而同步增加到 43.5 萬人（相關係數 0.92）。決定行業總人數的，往往不是機器變多，而是產業總產值有沒有繼續擴大。',
  bodyHtml: `
    <div class="sb-card" data-step="1" style="flex:1; justify-content:space-between; padding:26px 34px;">
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <div style="display:flex; gap:28px; align-items:center; font-size:21px; font-weight:800;">
          <span style="color:var(--blue);">━ 金融業就業人數（37.7萬 → 43.5萬人）</span>
          <span style="color:var(--green);">━ 金融保險業名目 GDP（0.91兆 → 1.65兆元）</span>
        </div>
        <span class="sb-stat-pill green">相關係數 r = 0.92 · ATM +37%</span>
      </div>
      <svg viewBox="0 0 1560 426" style="width:100%; height:auto; margin:8px 0; display:block;">
        ${[0, 1, 2, 3]
          .map((t) => {
            const y = 350 - t * 92;
            return `<line x1="90" y1="${y}" x2="1470" y2="${y}" stroke="${t === 0 ? '#1A1A1A' : '#DCD8CE'}" stroke-width="${t === 0 ? 3.5 : 2}" stroke-dasharray="${t === 0 ? '' : '8 8'}" />`;
          })
          .join('')}
        <path d="${dEmp}" data-draw="1" fill="none" stroke="#1E64D8" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round" />
        <path d="${dGdp}" data-draw="1" fill="none" stroke="#1B8A5A" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round" />
        ${PTS.map((p, i) => {
          const cx = toX(i);
          const ye = toYEmp(p.emp);
          const yg = toYGdp(p.gdp);
          return `
            <circle cx="${cx}" cy="${ye.toFixed(1)}" r="10" fill="#1E64D8" stroke="#FFFFFF" stroke-width="3.5" />
            <text x="${cx}" y="${(ye - 20).toFixed(1)}" text-anchor="middle" font-size="22" font-weight="900" fill="#1E64D8">${p.emp}萬</text>
            <circle cx="${cx}" cy="${yg.toFixed(1)}" r="10" fill="#1B8A5A" stroke="#FFFFFF" stroke-width="3.5" />
            <text x="${cx}" y="${(yg + 34).toFixed(1)}" text-anchor="middle" font-size="22" font-weight="900" fill="#1B8A5A">${p.gdp}兆</text>
            <text x="${cx}" y="388" text-anchor="middle" font-size="22" font-weight="900" fill="#1A1A1A">${p.y}</text>
            <text x="${cx}" y="416" text-anchor="middle" font-size="18" font-weight="700" fill="#66635C">ATM ${p.atm}</text>
          `;
        }).join('')}
      </svg>
      <div class="sb-takeaway" data-step="2" style="margin-top:0;">
        實證啟示：單一職務會轉型，但產業總人數長期與「整體經濟產值」高度相關。
      </div>
    </div>
  `,
});
