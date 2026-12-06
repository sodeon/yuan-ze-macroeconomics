import { createBoardSlide, IMG_BASE } from '../../boardSlide.js';

export const slide07 = createBoardSlide({
  id: 'p1-slide-07',
  eyebrow: '06 跨國對比',
  eyebrowClass: 'yellow',
  time: '5 min',
  title: '跨國差異：歐美 vs. 台灣／亞洲，完全是兩種遊戲',
  subtitle:
    '把歐美成熟資本市場放在一起對照台灣與亞洲，一眼看懂「世代階段、資產偏好與地緣焦慮」的巨大落差。',
  source: '原 Ch10.2.3 新古典缺陷：Lucas Paradox（盧卡斯悖論）與 10.3.1 非經濟制度因素',
  notes: {
    'step-0':
      '我們把歐美成熟資本市場併成一組，直接對比台灣與亞洲，差異瞬間超清楚！',
    'step-1':
      '【四維度對比】歐美（不論偏資本市場與慈善節稅的美國，或偏老錢與低波動保本的歐洲）共同點是信任制度、習慣交給 SFO/MFO 專業團隊；而台灣與亞洲大部分是辛苦白手起家的第一代老闆，錢跟工廠綁一起，偏愛摸得到的不動產與高配息，目前正迎來史上最大「一代交棒二代」斷層與地緣政治跨境分散潮（新加坡、日本、美國）。',
    'step-2':
      '【Lucas Paradox 盧卡斯悖論】課本新古典理論說資本應該流向缺錢的窮國賺高報酬，但現實恰好相反：亞洲富豪大舉把資金配往制度透明、法治穩健的美、新、瑞、日——對大資本而言，「安全與產權保障」永遠勝過多 2% 的紙上報酬！',
  },
  bodyHtml: `
    <div data-step="1" style="flex:1; min-height:0; display:flex; flex-direction:column; justify-content:center;">
      <table class="sb-table" style="font-size:19px;">
        <thead>
          <tr>
            <th style="width:17%; padding:12px 16px;">比較維度</th>
            <th style="width:41.5%; padding:12px 16px; background:var(--yzu-blue);">🌎 歐美（西方成熟資本市場）</th>
            <th style="width:41.5%; padding:12px 16px; background:#8A5D00;">🌏 台灣 / 亞洲（企業一代與地緣導向）</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style="padding:12px 16px;"><strong>財富來源與世代</strong></td>
            <td style="padding:12px 16px;">跨代老錢家族（歐）與成熟資本市場／科技金融股權（美）並重，家族治理歷史悠久。</td>
            <td style="padding:12px 16px;"><strong>第一代創業者佔大宗</strong>（製造業、半導體、貿易、地產），個人錢包與公司資產高度綁定。</td>
          </tr>
          <tr>
            <td style="padding:12px 16px;"><strong>資產配置偏好</strong></td>
            <td style="padding:12px 16px;">高度信任<strong>金融市場與機構委託</strong>（美偏股市、PE/VC；歐偏瑞士私行低波動、隱私與 ESG 保本）。</td>
            <td style="padding:12px 16px;">偏愛<strong>不動產、高配息現金流與實體掌握感</strong>；老闆習慣親力親為，較不放心完全全權委託。</td>
          </tr>
          <tr>
            <td style="padding:12px 16px;"><strong>最大痛點焦慮</strong></td>
            <td style="padding:12px 16px;">高額遺產稅／資本利得稅、訴訟隔離、跨代資產稀釋。</td>
            <td style="padding:12px 16px;"><strong style="color:var(--red);">史上最大「一代交棒二代」斷層</strong>、家族分產隱憂，以及高度敏感的<strong style="color:var(--red);">地緣政治風險</strong>。</td>
          </tr>
          <tr>
            <td style="padding:12px 16px;"><strong>特色服務模式</strong></td>
            <td style="padding:12px 16px;">成熟家族辦公室（SFO / MFO）、<strong>慈善基金會（Philanthropy）結合節稅</strong>、百年信託管家。</td>
            <td style="padding:12px 16px;"><strong style="color:var(--blue);">跨境資產分散</strong>（新加坡、日本、美國置產與開戶）、企業接班與併購轉型顧問。</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div
      data-step="2"
      style="margin-top:16px; display:flex; align-items:center; justify-content:space-between; gap:24px; background:var(--blue-soft); border:3px solid var(--blue); border-radius:22px; padding:14px 22px; flex-shrink:0;"
    >
      <div style="flex:1; font-size:20px; line-height:1.48; font-weight:600; color:var(--ink);">
        <strong style="color:var(--blue);">💡 總經實證｜Lucas Paradox（盧卡斯悖論）活教材：</strong>
        課本理論說資本該流向缺錢的開發中國家賺高報酬，但現實中台灣與亞洲富豪的資金，反而逆流向<strong>制度透明、法治穩健的美國、新加坡、瑞士與日本</strong>——對大資本而言，<strong style="color:var(--red);">「安全與產權保障」永遠勝過多 2% 的紙上報酬！</strong>
      </div>
      <div class="sb-portrait" style="flex-shrink:0; max-width:450px; padding:10px 16px;">
        <img src="${IMG_BASE}/people/robert-lucas.jpg" alt="Robert Lucas Jr." style="width:74px; height:74px;" />
        <div>
          <div class="sb-portrait-name" style="font-size:20px;">Robert Lucas Jr.</div>
          <div class="sb-portrait-desc" style="font-size:17px;">1995 諾貝爾經濟學獎｜Lucas Paradox 提出者</div>
        </div>
      </div>
    </div>
  `,
});
