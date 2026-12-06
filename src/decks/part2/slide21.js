import { createBoardSlide } from '../../boardSlide.js';

export const slide21 = createBoardSlide({
  id: 'p2-slide-21',
  eyebrow: '21 台灣結構觀察（一）· 荷蘭病與鮑莫成本病',
  eyebrowClass: 'red',
  time: '2.5 min',
  title: '「12% vs. 61%」的台灣結構：為何人均 GDP 走高，多數人卻無感？',
  subtitle: '台灣人均 GDP 已超越日韓、邁向 4.5 萬美元，但高科技紅利與大多數就業人口之間存在明顯落差',
  source: '資料來源：主計總處《國民所得統計》《人力資源調查》《受僱員工薪資調查》（2025–2026）',
  notes:
    '把鏡頭拉回台灣。2025 年台灣人均 GDP 約 3.95 萬美元超越日韓，2026 年站上 4.5 至 4.6 萬美元。但為什麼多數人覺得無感？因為撐起近四成 GDP 的電子與 ICT 製造業高度自動化，只占約 12% 就業人口；而 61% 的台灣勞工在內需服務業。這正是經濟學裡經典的「荷蘭病」加上「鮑莫成本病」。',
  bodyHtml: `
    <div class="sb-grid-2-wide" style="align-items:stretch;">
      <div class="sb-card" data-step="1" style="justify-content:space-between;">
        <div>
          <h3 style="margin-bottom:6px;">GDP 貢獻與就業人數的結構落差</h3>
          <div style="font-size:19.5px; color:var(--muted); font-weight:600; margin-bottom:20px;">2025 人均 GDP 約 $3.95 萬超車日韓；2026 站上 $4.5～4.6 萬美元</div>
        </div>
        <div class="sb-hbar-row">
          <div class="sb-hbar-head">
            <span>電子零組件與 ICT 製造業（製造業占 GDP 約 38.5%）</span>
            <span style="color:var(--blue); font-size:26px;">約占 12% 就業</span>
          </div>
          <div class="sb-hbar-track" style="height:34px;"><div class="sb-hbar-fill" style="width:12%; background:var(--blue);"></div></div>
          <div style="font-size:19px; font-weight:700; color:var(--blue); margin-top:8px;">2025 全時年薪中位數：電子零組件 107.7 萬｜電腦光學 104.6 萬（製造業總人數連 6 年微降）</div>
        </div>
        <div class="sb-hbar-row" style="margin-top:22px; margin-bottom:0;">
          <div class="sb-hbar-head">
            <span>內需服務業（餐飲、零售、民生與支援服務）</span>
            <span style="color:var(--red); font-size:26px;">占約 61% 就業</span>
          </div>
          <div class="sb-hbar-track" style="height:34px;"><div class="sb-hbar-fill" style="width:61%; background:var(--red);"></div></div>
          <div style="font-size:19px; font-weight:700; color:var(--red); margin-top:8px;">2025 年薪中位數：服務業整體 57.7 萬｜住宿餐飲 47.6 萬（僅金融保險 114.3 萬破百萬）</div>
        </div>
      </div>
      <div style="display:flex; flex-direction:column; gap:22px;" data-step="2">
        <div class="sb-card red" style="flex:1; justify-content:center;">
          <h3 style="color:var(--red); font-size:27px;">荷蘭病（Dutch Disease）</h3>
          <p style="margin-top:8px;">單一強勢出口產業吸引大量資本、電力與頂尖人才，推升匯率與資產價格，使其他產業相對承壓。</p>
        </div>
        <div class="sb-card yellow" style="flex:1; justify-content:center;">
          <h3 style="color:var(--yellow); font-size:27px;">鮑莫成本病（Baumol&apos;s Cost Disease）</h3>
          <p style="margin-top:8px;">製造業生產力快速提升，但 61% 勞工所在的傳統服務業效率改善緩慢——如何把 AI 導入服務業，是縮小落差的關鍵。</p>
        </div>
      </div>
    </div>
  `,
});
