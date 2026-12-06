import { createBoardSlide, IMG_BASE } from '../../boardSlide.js';

export const slide14 = createBoardSlide({
  id: 'p1-slide-14',
  eyebrow: '13 客觀反思',
  eyebrowClass: 'red',
  time: '3 min',
  title: '資本引擎的雙面刃：驅動成長，也同時擴大結構裂縫',
  subtitle:
    '總體經濟學要看一體兩面——肯定資本配置效率，也誠實面對 r > g 帶來的階級固化。',
  source: 'Thomas Piketty《21世紀資本論》r > g｜原 Ch10.3.2 AK 模型資本報酬不遞減發散',
  notes: {
    'step-0':
      '我們學總體經濟學絕不偏頗：既不仇富，也不神化資本，而是冷靜看清這台資本引擎的一體兩面。',
    'step-1':
      '【正負面平衡】正面而言，資本市場把龐大儲蓄導向創新（VC）與老店升級（PE），替社會承擔試錯風險並深化流動性；但負面副作用同樣真實：資金追逐核心房產推高年輕人置產門檻、少數激進 PE 過度裁員與高槓桿套利，而最深層的則是皮凱提點出的 r > g（資本回報 7~15% 長期大於經濟與薪資成長 2~4%），使財富差距自我強化（呼應原 Ch10.3.2 AK 模型）。',
    'step-2':
      '【轉場靈魂提問】放慢節奏、把教室氛圍轉柔：講到這裡，我們從貧富差距一路看到了全球最頂級的資本運作——最後 8 分鐘，我想問大家一個比任何公式都重要的問題：「站在金字塔頂端的人，真的越有錢就越快樂嗎？」',
  },
  bodyHtml: `
    <div class="sb-grid-2" data-step="1" style="flex:1;">
      <div class="sb-card green">
        <h3 style="color:var(--green);">✅ 正面總經貢獻</h3>
        <ul style="gap:16px; margin-top:8px;">
          <li>
            <strong>資源配置效率：</strong>把龐大民間儲蓄導向高潛力創新（VC）與亟待轉型的實體企業（PE）。
          </li>
          <li>
            <strong>承擔研發試錯風險：</strong>催生 AI、生技、新能源等新產業與高薪工作機會。
          </li>
          <li>
            <strong>深化金融市場流動性：</strong>提供企業長期股權募資管道，降低整體社會資本成本。
          </li>
        </ul>
      </div>

      <div class="sb-card red">
        <h3 style="color:var(--red);">⚠️ 負面結構副作用</h3>
        <ul style="gap:16px; margin-top:8px;">
          <li>
            <strong>資產價格通膨：</strong>龐大資本追逐核心房產與優質股權，不斷墊高年輕人買房門檻。
          </li>
          <li>
            <strong>馬太效應（<span style="color:var(--red);">r &gt; g</span>）：</strong>資本回報率 <strong>r（7~15%）</strong>長期大於經濟與薪資成長率 <strong>g（2~4%）</strong>，財富差距自我強化（呼應 Slides 02–03）。
          </li>
          <li>
            <strong>過度財務化風險：</strong>少數激進 PE 若只靠裁員與高負債套利，反傷勞工與長期研發。
          </li>
        </ul>
      </div>
    </div>

    <div
      data-step="2"
      style="margin-top:20px; background:var(--yellow-soft); border:3.5px solid var(--yzu-yellow); border-radius:22px; padding:16px 26px; display:flex; align-items:center; justify-content:space-between; gap:26px; flex-shrink:0;"
    >
      <div class="sb-portrait red" style="flex-shrink:0; padding:10px 18px;">
        <img src="${IMG_BASE}/people/thomas-piketty.jpg" alt="Thomas Piketty" style="width:76px; height:76px;" />
        <div>
          <div class="sb-portrait-name" style="font-size:20px;">Thomas Piketty（皮凱提）</div>
          <div class="sb-portrait-desc" style="font-size:17.5px;">《21世紀資本論》｜提出 r &gt; g 資本集中規律</div>
        </div>
      </div>

      <div style="flex:1; font-size:24px; font-weight:900; line-height:1.42; color:var(--ink);">
        既然掌握龐大資本能撬動整個國家經濟……<br />
        <span style="color:var(--red);">那站在金字塔頂端的人，真的越有錢就越快樂嗎？</span>
      </div>
    </div>
  `,
});
