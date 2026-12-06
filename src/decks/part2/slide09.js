import { createBoardSlide } from '../../boardSlide.js';

// 時間軸自 1980 起（1985 台灣 ATM 大幅建置、1987 財金跨行連線啟用）
const PTS = [
  { y: '1980', yearNum: 1980, emp: 8.7, gdp: 0.11, atm: '起步期' },
  { y: '1985', yearNum: 1985, emp: 12.1, gdp: 0.17, atm: '大幅出現' },
  { y: '1990', yearNum: 1990, emp: 22.0, gdp: 0.42, atm: '約0.3萬台' },
  { y: '1995', yearNum: 1995, emp: 31.1, gdp: 0.65, atm: '0.95萬台' },
  { y: '2000', yearNum: 2000, emp: 36.7, gdp: 0.83, atm: '1.49萬台' },
  { y: '2010', yearNum: 2010, emp: 38.8, gdp: 0.98, atm: '2.61萬台' },
  { y: '2024', yearNum: 2024, emp: 43.5, gdp: 1.65, atm: '3.31萬台' },
];

// 按真實年份比例（1980 ~ 2024）映射 X 座標
const toX = (yearNum) => 120 + ((yearNum - 1980) / (2024 - 1980)) * 1320;
const toYEmp = (v) => 332 - (v / 48) * 252;
const toYGdp = (v) => 332 - (v / 1.85) * 252;
const dEmp = PTS.map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(p.yearNum).toFixed(1)} ${toYEmp(p.emp).toFixed(1)}`).join(' ');
const dGdp = PTS.map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(p.yearNum).toFixed(1)} ${toYGdp(p.gdp).toFixed(1)}`).join(' ');
const x1985 = toX(1985);

export const slide09 = createBoardSlide({
  id: 'p2-slide-09',
  eyebrow: '09 台灣金融業實證 · 1980–2024 長期檢驗',
  eyebrowClass: 'green',
  title: '台灣金融業 1980–2024：1985 年 ATM 大幅出現後，就業反而增 5 倍',
  subtitle: '自 1980 起算：ATM 從起步普及至 3.31 萬台，金融保險就業人數（8.7萬 → 43.5萬）隨名目產值（0.11兆 → 1.65兆）同步擴張',
  source: '資料來源：主計總處《人力資源調查》《國民所得統計》（1998年前含不動產口徑）、財政部／金管會銀行局 ATM 統計（1980–2024）',
  notes:
    '把時間軸拉回 1980 年最清楚！台灣在 1985 年前後開始大幅裝設 ATM、1987 年啟用財金跨行連線，機器從幾乎為零暴增到 3.31 萬台；但金融保險業就業人數不但沒被消滅，反而從 1980 年的 8.7 萬人成長 5 倍到 43.5 萬人，與名目產值從 0.11 兆成長到 1.65 兆元高度同步。決定行業總人數的，往往不是機器變多，而是產業總產值有沒有繼續擴大。',
  bodyHtml: `
    <div class="sb-card" data-step="1" style="flex:1; justify-content:space-between; padding:24px 32px;">
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <div style="display:flex; gap:28px; align-items:center; font-size:21px; font-weight:800;">
          <span style="color:var(--blue);">━ 金融保險就業人數（8.7萬 → 43.5萬人）</span>
          <span style="color:var(--green);">━ 金融保險業名目 GDP（0.11兆 → 1.65兆元）</span>
        </div>
        <span class="sb-stat-pill green">1980 → 2024 · 就業 5 倍 · ATM 3.31萬台</span>
      </div>
      <svg viewBox="0 0 1560 442" style="width:100%; height:auto; margin:4px 0; display:block;">
        ${[0, 1, 2, 3]
          .map((t) => {
            const y = 356 - t * 88;
            return `<line x1="88" y1="${y}" x2="1485" y2="${y}" stroke="${t === 0 ? '#1A1A1A' : '#DCD8CE'}" stroke-width="${t === 0 ? 3.5 : 2}" stroke-dasharray="${t === 0 ? '' : '8 8'}" />`;
          })
          .join('')}

        <!-- 1985 台灣 ATM 大幅出現里程碑 -->
        <line x1="${x1985.toFixed(1)}" y1="54" x2="${x1985.toFixed(1)}" y2="356" stroke="#E53935" stroke-width="3.5" stroke-dasharray="9 7" />
        <rect x="${(x1985 - 26).toFixed(1)}" y="12" width="446" height="42" rx="21" fill="#FDECEC" stroke="#E53935" stroke-width="2.5" />
        <text x="${(x1985 + 197).toFixed(1)}" y="40" text-anchor="middle" font-size="19.5" font-weight="900" fill="#E53935">1985 台灣 ATM 大幅出現（1987 跨行連線）</text>

        <path d="${dEmp}" data-draw="1" fill="none" stroke="#1E64D8" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round" />
        <path d="${dGdp}" data-draw="1" fill="none" stroke="#1B8A5A" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round" />
        ${PTS.map((p) => {
          const cx = toX(p.yearNum);
          const ye = toYEmp(p.emp);
          const yg = toYGdp(p.gdp);
          const empDy = -18;
          const gdpDy = p.yearNum <= 1985 ? 28 : 31;
          return `
            <circle cx="${cx.toFixed(1)}" cy="${ye.toFixed(1)}" r="9.5" fill="#1E64D8" stroke="#FFFFFF" stroke-width="3.5" />
            <text x="${cx.toFixed(1)}" y="${(ye + empDy).toFixed(1)}" text-anchor="middle" font-size="21" font-weight="900" fill="#1E64D8" paint-order="stroke" stroke="#FFFFFF" stroke-width="7" stroke-linejoin="round">${p.emp}萬</text>
            <circle cx="${cx.toFixed(1)}" cy="${yg.toFixed(1)}" r="9.5" fill="#1B8A5A" stroke="#FFFFFF" stroke-width="3.5" />
            <text x="${cx.toFixed(1)}" y="${(yg + gdpDy).toFixed(1)}" text-anchor="middle" font-size="20" font-weight="900" fill="#1B8A5A" paint-order="stroke" stroke="#FFFFFF" stroke-width="7" stroke-linejoin="round">${p.gdp}兆</text>
            <text x="${cx.toFixed(1)}" y="394" text-anchor="middle" font-size="22" font-weight="900" fill="${p.y === '1985' ? '#E53935' : '#1A1A1A'}">${p.y}</text>
            <text x="${cx.toFixed(1)}" y="424" text-anchor="middle" font-size="17.5" font-weight="800" fill="${p.y === '1985' ? '#E53935' : '#66635C'}">${p.y === '1980' || p.y === '1985' ? 'ATM ' + p.atm : p.atm}</text>
          `;
        }).join('')}
      </svg>
      <div class="sb-takeaway" data-step="2" style="margin-top:0;">
        實證啟示：單一職務會轉型，但產業總人數長期與「整體經濟產值」高度相關。
      </div>
    </div>
  `,
});
