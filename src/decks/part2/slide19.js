import { IMG_BASE, createBoardSlide } from '../../boardSlide.js';

export const slide19 = createBoardSlide({
  id: 'p2-slide-19',
  eyebrow: '19 進行式 · 一人公司的興起',
  eyebrowClass: 'purple',
  time: '2 min',
  title: '利用 AI，「一人創造一個 Team 的價值」已是進行式',
  subtitle: '美國千萬美元單人企業 2023–2025 成長近三倍；在台灣，也有越來越多年輕人走向精悍的一人事業',
  source: '來源：《天下雜誌》「一人公司」專題報導、台灣實戰案例（侯智薰）',
  notes:
    '把前面看到的 /swarm 與低門檻開發工具合起來看，已經開始改變創業型態。《天下雜誌》整理指出，美國營收破千萬美元的單人企業兩年內成長近三倍，創辦人多為 Z 世代；在台灣也有像侯智薰這樣不靠大辦公室、靠系統與工具做到千萬營收的一人公司案例。',
  bodyHtml: `
    <div class="sb-grid-2" style="align-items:stretch;">
      <div class="sb-card" data-step="1" style="padding:22px 24px; justify-content:space-between;">
        <div class="sb-tag red" style="align-self:flex-start; margin-bottom:10px;">《天下雜誌》專題觀察</div>
        <div style="border:2px solid var(--border); border-radius:16px; overflow:hidden; background:#FFFFFF; flex:1; min-height:0; display:flex; align-items:center; justify-content:center;">
          <img src="${IMG_BASE}/mfb/cw-solopreneur.jpg" alt="天下雜誌 一人公司報導" style="width:100%; height:100%; object-fit:contain; display:block;" />
        </div>
        <div class="sb-kv blue" style="margin-top:14px; margin-bottom:0;">
          <div class="sb-kv-label" style="color:var(--blue);">值得關注的趨勢</div>
          <div class="sb-kv-text">美國營收突破千萬美元的單人企業在 <b>2023 至 2025 年成長近三倍</b>——不雇用大量員工也能建立具規模的事業，正在從例外變成常態。</div>
        </div>
      </div>
      <div class="sb-card" data-step="2" style="padding:22px 24px; justify-content:space-between;">
        <div class="sb-tag green" style="align-self:flex-start; margin-bottom:10px;">台灣在地案例</div>
        <div style="border:2px solid var(--border); border-radius:16px; overflow:hidden; background:#FFFFFF; flex:1; min-height:0; display:flex; align-items:center; justify-content:center;">
          <img src="${IMG_BASE}/mfb/hou-solopreneur.jpg" alt="侯智薰 一人公司案例" style="width:100%; height:100%; object-fit:contain; display:block;" />
        </div>
        <div style="font-size:20px; font-weight:700; color:var(--muted); margin-top:12px; text-align:center;">
          把重複性流程交給工具與自動化，一個人也能承擔過去小型團隊的營運量。
        </div>
      </div>
    </div>
  `,
});
