import { createBoardSlide } from '../../boardSlide.js';

function renderBuffettSvg(points, { maxVal, color, fillRgba, highlightIdx = points.length - 1, refLine = 100, refLabel = '' }) {
  const w = 720;
  const h = 212;
  const pL = 56;
  const pR = w - 56;
  const pT = 38;
  const pB = h - 34;
  const toX = (i) => pL + ((pR - pL) * i) / (points.length - 1);
  const toY = (v) => pB - (v / maxVal) * (pB - pT);
  const areaPts =
    `${toX(0)},${pB} ` +
    points.map((d, i) => `${toX(i).toFixed(1)},${toY(d.v).toFixed(1)}`).join(' ') +
    ` ${toX(points.length - 1)},${pB}`;
  const lineD = points.map((d, i) => `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toY(d.v).toFixed(1)}`).join(' ');
  const refY = toY(refLine);

  const dots = points
    .map((d, i) => {
      const cx = toX(i);
      const cy = toY(d.v);
      const hl = i === highlightIdx;
      return `
        <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${hl ? 8.5 : 6}" fill="${color}" stroke="#FFFFFF" stroke-width="3" />
        <text x="${i === points.length - 1 ? cx - 8 : cx}" y="${(cy - 14).toFixed(1)}" text-anchor="middle" font-size="${hl ? 20 : 18}" font-weight="${hl ? 900 : 700}" fill="${hl ? color : '#1A1A1A'}">${d.l}</text>
        <text x="${cx.toFixed(1)}" y="${pB + 24}" text-anchor="middle" font-size="17" font-weight="${hl ? 800 : 600}" fill="${hl ? '#1A1A1A' : '#66635C'}">${d.y}</text>
      `;
    })
    .join('');

  return `
    <svg viewBox="0 0 ${w} ${h}" style="width:100%; height:auto; display:block;">
      <line x1="${pL - 16}" y1="${refY.toFixed(1)}" x2="${pR + 16}" y2="${refY.toFixed(1)}" stroke="#9E9A90" stroke-width="2.2" stroke-dasharray="8 6" />
      <text x="${pR + 12}" y="${(refY - 8).toFixed(1)}" text-anchor="end" font-size="16" font-weight="800" fill="#757575">${refLabel}</text>
      <line x1="${pL - 18}" y1="${pB}" x2="${pR + 18}" y2="${pB}" stroke="#1A1A1A" stroke-width="3" stroke-linecap="round" />
      <polygon points="${areaPts}" fill="${fillRgba}" />
      <path d="${lineD}" data-draw="1" fill="none" stroke="${color}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" />
      ${dots}
    </svg>
  `;
}

const TW_BUFFETT = renderBuffettSvg(
  [
    { y: '2000', v: 75, l: '75%' },
    { y: '2008前', v: 180, l: '180%' },
    { y: '2015', v: 170, l: '170%' },
    { y: '2020', v: 245, l: '245%' },
    { y: '2023', v: 275, l: '275%' },
    { y: '2026', v: 385, l: '~385%' },
  ],
  { maxVal: 450, color: '#E53935', fillRgba: 'rgba(229,57,53,0.11)', highlightIdx: 5, refLine: 100, refLabel: '傳統 100% 參考線' },
);

const US_BUFFETT = renderBuffettSvg(
  [
    { y: '2000', v: 148, l: '148%' },
    { y: '2008前', v: 110, l: '110%' },
    { y: '2015', v: 125, l: '125%' },
    { y: '2020', v: 195, l: '195%' },
    { y: '2024', v: 212, l: '212%' },
    { y: '2026', v: 235, l: '~235%' },
  ],
  { maxVal: 450, color: '#1E64D8', fillRgba: 'rgba(30,100,216,0.11)', highlightIdx: 5, refLine: 100, refLabel: '同軸 100% 參考線' },
);

export const slide23 = createBoardSlide({
  id: 'p2-slide-23',
  eyebrow: '23 台灣結構觀察（二）· 巴菲特指標雙圖與思辨',
  eyebrowClass: 'yellow',
  time: '3.5 min',
  title: '巴菲特指標（總市值 ÷ GDP）：台灣 vs. 美國，這套指標還有效嗎？',
  subtitle: '台美兩地指標皆處於歷史高位（台灣約 380%+、美國約 235%），正好用來練習批判思考經濟指標的限制',
  source: '資料來源：財經M平方（MacroMicro）、證交所、Wilshire 5000 / US BEA GDP 歷史數據（2000–2026）',
  notes:
    '這頁把台灣與美國過去 26 年的巴菲特指標並排來看。傳統課本寫超過 100% 就偏貴，但你會發現 2020 年後台美雙雙遠超這條線，台灣甚至來到 380% 以上。課堂上我們不急著下結論，而是練習思考兩邊的論點：這指標在跨國供應鏈與 AI 時代是不是結構性失真了？或者它仍在提醒我們集中度與回檔的財富風險？',
  bodyHtml: `
    <div style="display:flex; flex-direction:column; gap:18px; flex:1; min-height:0;">
      <div class="sb-grid-2" data-step="1" style="flex:0 0 auto;">
        <div class="sb-card soft" style="padding:18px 22px; background:#FFFFFF;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
            <span style="font-size:21px; font-weight:900; color:var(--red);">🇹🇼 台灣巴菲特指標（總市值 ÷ 台灣 GDP）</span>
            <span class="sb-tag red">2026 約 380%+</span>
          </div>
          ${TW_BUFFETT}
        </div>
        <div class="sb-card soft" style="padding:18px 22px; background:#FFFFFF;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
            <span style="font-size:21px; font-weight:900; color:var(--blue);">🇺🇸 美國巴菲特指標（Wilshire 5000 ÷ 美國 GDP）</span>
            <span class="sb-tag blue">2026 約 235%</span>
          </div>
          ${US_BUFFETT}
        </div>
      </div>
      <div class="sb-grid-2" data-step="2" style="flex:1;">
        <div class="sb-card blue" style="padding:20px 26px; justify-content:center;">
          <h3 style="color:var(--blue); font-size:25px; margin-bottom:10px;">觀點 A：為什麼這指標在今天「可能失真」？</h3>
          <ul style="gap:8px;">
            <li style="font-size:20.5px;"><b>口徑錯配</b>：上市企業（尤其台積電與美股科技巨頭）賺的是<b>全球營收</b>，分母卻只算單一國家一年內的 GDP。</li>
            <li style="font-size:20.5px;"><b>折現與利潤結構改變</b>：資本市場提早折現 AI 未來現金流，且長期 QE 墊高了全球資產估值中樞。</li>
          </ul>
        </div>
        <div class="sb-card red" style="padding:20px 26px; justify-content:center;">
          <h3 style="color:var(--red); font-size:25px; margin-bottom:10px;">觀點 B：為什麼它依然有「風險提醒」價值？</h3>
          <ul style="gap:8px;">
            <li style="font-size:20.5px;"><b>高度集中風險</b>：台股單一權值占比逾 40%，評價處於歷史相對高緣，對單一產業景氣循環極為敏感。</li>
            <li style="font-size:20.5px;"><b>財富效應放大</b>：當市值接近 GDP 的 4 倍，股市只要修正 20%，蒸發的帳面財富便逼近一整年 GDP。</li>
          </ul>
        </div>
      </div>
    </div>
  `,
});
