import { createBoardSlide, IMG_BASE } from '../../boardSlide.js';

export const slide13 = createBoardSlide({
  id: 'p1-slide-13',
  eyebrow: '12 總經引擎 II',
  eyebrowClass: 'green',
  time: '5 min',
  title: '資本如何改造實體企業？認識創投（VC）與私募股權（PE）',
  subtitle:
    '股票市場只是冰山一角——全球無數推動創新與轉型的企業，其實都在「非公開的私募市場」長大或重生。',
  source: '原 Ch10.1 Schumpeter 創造性破壞 × 原 Ch10.3.2 Paul Romer 內生成長 R&D 模型',
  notes: {
    'step-0':
      '股票市場只是冰山一角！很多大二生沒聽過私募市場，但它才是推動新產業誕生與老工廠升級的真正資本引擎。',
    'step-1':
      '【銀行 vs VC vs PE 三方分工】商業銀行為了保護存戶，要抵押品、不能承受高倒閉率，絕對不敢借錢給沒獲利的 AI 新創；這時候靠的就是高資產與機構資金組成的創投（VC：0 → 1），提供「輸得起的風險資本」（10 家倒 8 家靠 1 家獨角獸回本），替社會承擔試錯成本！而私募股權（PE：1 → 100）則是收購有現金流但缺效率或面臨接班斷層的企業，導入專業管理與數位轉型，3~7 年改造後再上市或轉售。',
    'step-2':
      '【台灣切身場景＋原 Ch10 兩位大師】台灣現在有大量年賺數億的傳產隱形冠軍，老闆 70 歲想退休但二代不想接工廠——PE 正好扮演「企業重整醫師」，保住技術與就業！這就是課本裡 Schumpeter 說的創造性破壞，與 Paul Romer 說的 R&D 內生成長引擎在真實世界的模樣！',
  },
  bodyHtml: `
    <div class="sb-grid-3" data-step="1" style="flex:1;">
      <div class="sb-card" style="padding:20px 24px;">
        <h3 style="margin-bottom:8px;">🏦 商業銀行（傳統放貸）</h3>
        <span class="sb-tag" style="background:#EFECE5; color:var(--muted); align-self:flex-start; margin-bottom:14px;">安全優先・要抵押品</span>
        <ul style="gap:10px;">
          <li style="font-size:20.5px;">服務有廠房、土地與穩定營收的成熟企業。</li>
          <li style="font-size:20.5px;">賺固定利差、絕不能承受高倒閉率 → <strong style="color:var(--red);">不敢借錢給沒獲利的 AI 新創！</strong></li>
        </ul>
      </div>

      <div class="sb-card green" style="padding:20px 24px;">
        <h3 style="color:var(--green); margin-bottom:8px;">🌱 創投（VC：0 → 1）</h3>
        <span class="sb-tag green" style="align-self:flex-start; margin-bottom:14px;">高風險・催生新產業</span>
        <ul style="gap:10px;">
          <li style="font-size:20.5px;">高資產與機構提供「輸得起的風險資本」。</li>
          <li style="font-size:20.5px;">投資 AI、生技、硬科技（10 家倒 8 家靠 1 家獨角獸回本）→ <strong style="color:var(--green);">替社會承擔研發試錯成本！</strong></li>
        </ul>
      </div>

      <div class="sb-card blue" style="padding:20px 24px;">
        <h3 style="color:var(--blue); margin-bottom:8px;">🔧 私募股權（PE：1 → 100）</h3>
        <span class="sb-tag blue" style="align-self:flex-start; margin-bottom:14px;">深度介入・企業改造醫師</span>
        <ul style="gap:10px;">
          <li style="font-size:20.5px;">收購有現金流但缺效率，或<strong>二代不接班</strong>的中大型企業。</li>
          <li style="font-size:20.5px;">導入專業管理、數位轉型與併購整合，<strong>3 ~ 7 年改造後再上市或轉售</strong>。</li>
        </ul>
      </div>
    </div>

    <div
      data-step="2"
      style="margin-top:16px; background:#FFFFFF; border:3px solid var(--ink); border-radius:22px; padding:14px 22px; display:flex; align-items:center; justify-content:space-between; gap:20px; flex-shrink:0;"
    >
      <div style="flex:1; font-size:20px; line-height:1.45; font-weight:600;">
        <strong style="color:var(--yzu-blue);">🇹🇼 台灣切身場景：</strong>大量年賺數億的傳產「隱形冠軍」遇上創辦人 70 歲退休、二代不願接工廠——<strong style="color:var(--blue);">PE 私募股權收購並專業化經營，正是保住台灣製造業技術與就業的關鍵資本工具！</strong>
      </div>
      <div style="display:flex; gap:14px; flex-shrink:0;">
        <div class="sb-portrait green" style="padding:10px 14px; gap:12px;">
          <img src="${IMG_BASE}/people/joseph-schumpeter.jpg" alt="Joseph Schumpeter" style="width:68px; height:68px;" />
          <div>
            <div class="sb-portrait-name" style="font-size:18.5px;">Joseph Schumpeter</div>
            <div class="sb-portrait-desc" style="font-size:16px;">原 Ch10.1｜創造性破壞</div>
          </div>
        </div>
        <div class="sb-portrait" style="padding:10px 14px; gap:12px;">
          <img src="${IMG_BASE}/people/paul-romer.jpg" alt="Paul Romer" style="width:68px; height:68px;" />
          <div>
            <div class="sb-portrait-name" style="font-size:18.5px;">Paul Romer</div>
            <div class="sb-portrait-desc" style="font-size:16px;">原 Ch10.3｜R&amp;D 內生成長</div>
          </div>
        </div>
      </div>
    </div>
  `,
});
