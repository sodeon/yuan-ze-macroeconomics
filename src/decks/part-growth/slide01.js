import { createBoardSlide } from '../../boardSlide.js';

export const slide01 = createBoardSlide({
  id: 'pt-slide-01',
  title: '四大經濟成長理論：80 年總經都在回答同一題',
  eyebrow: '01 獨立模組封面 · 總體經濟學 Ch10 / Ch12',
  eyebrowClass: 'blue',
  badgeRight: '📌 可拆頁嵌入 Part 1 / 2 / 3',
  time: '1.5 min',
  subtitle: '一個國家（或一家公司）為什麼能持續變富？成長的天花板在哪裡？誰能打破天花板？',
  source: '元智大學大二上・總體經濟學（對齊原《第十章ptx.pptx》｜Part T 獨立理論模組）',
  isCover: true,
  notes: {
    'step-0':
      '這份獨立模組將課本第十章最核心的四個經濟成長模型，濃縮為各 2 頁的「看圖即懂」模組。',
    'step-1':
      '它們不是四套互不相干的數學，而是一場長達 80 年的理論接力賽：從 Harrod-Domar、Solow-Swan、AK 內生模型到 Romer 知識經濟，每一代經濟學家都在修補前一代的盲點。',
    'step-2':
      '而且每一組都標好可以直接插進 Part 1（高資產與貧富差距）、Part 2（AI 經濟與台灣超額儲蓄）與 Part 3（霖宏實戰復盤）的位置！',
  },
  bodyHtml: `
    <div class="sb-grid-4" style="margin-top:10px; flex:1; align-items:stretch;">
      <div class="sb-card red" data-step="1" style="justify-content:space-between;">
        <div>
          <div style="font-size:18px; font-weight:900; color:var(--red); margin-bottom:8px;">MODEL 1 · 1939 / 1946</div>
          <h3>Harrod-Domar</h3>
          <p style="font-size:21px;">儲蓄率 ÷ 資本產出比決定成長；但固定比例讓經濟走在脆弱「刃鋒」上。</p>
        </div>
        <div style="margin-top:18px; padding-top:14px; border-top:2px dashed var(--border);">
          <div style="font-family:Georgia,serif; font-weight:800; font-size:22px; color:var(--red); margin-bottom:8px;">g<sub>w</sub> = s / v = n</div>
          <span class="sb-tag red">→ 嵌入 Part 2 超額儲蓄</span>
        </div>
      </div>

      <div class="sb-card blue" data-step="1" style="justify-content:space-between;">
        <div>
          <div style="font-size:18px; font-weight:900; color:var(--blue); margin-bottom:8px;">MODEL 2 · 1956</div>
          <h3>Solow-Swan</h3>
          <p style="font-size:21px;">光靠砸資本會<b>報酬遞減</b>，終究撞上穩定狀態 k*；長期成長只能靠神祕 A。</p>
        </div>
        <div style="margin-top:18px; padding-top:14px; border-top:2px dashed var(--border);">
          <div style="font-family:Georgia,serif; font-weight:800; font-size:22px; color:var(--blue); margin-bottom:8px;">k̇ = sAf(k) − (n+δ)k</div>
          <span class="sb-tag blue">→ 嵌入 Part 1 &amp; Part 2</span>
        </div>
      </div>

      <div class="sb-card purple" data-step="1" style="justify-content:space-between;">
        <div>
          <div style="font-size:18px; font-weight:900; color:var(--purple); margin-bottom:8px;">MODEL 3 · 1980s–90s</div>
          <h3>AK 內生模型</h3>
          <p style="font-size:21px;">當資本邊際報酬固定不遞減，天花板消失——領先者永不收斂、複利拉開。</p>
        </div>
        <div style="margin-top:18px; padding-top:14px; border-top:2px dashed var(--border);">
          <div style="font-family:Georgia,serif; font-weight:800; font-size:22px; color:var(--purple); margin-bottom:8px;">Y = AK ｜ g = sA − δ</div>
          <span class="sb-tag purple">→ 嵌入 Part 1 r&gt;g &amp; Part 3</span>
        </div>
      </div>

      <div class="sb-card green" data-step="1" style="justify-content:space-between;">
        <div>
          <div style="font-size:18px; font-weight:900; color:var(--green); margin-bottom:8px;">MODEL 4 · 1990 → 2026</div>
          <h3>知識經濟 &amp; Romer</h3>
          <p style="font-size:21px;">知識具非敵對與<b>報酬遞增</b>；研發人才、效率與 AI 把外生 A 變自我加速引擎。</p>
        </div>
        <div style="margin-top:18px; padding-top:14px; border-top:2px dashed var(--border);">
          <div style="font-family:Georgia,serif; font-weight:800; font-size:22px; color:var(--green); margin-bottom:8px;">g<sub>A</sub> = θ · γ · N</div>
          <span class="sb-tag green">→ 嵌入 Part 2 AI 科研</span>
        </div>
      </div>
    </div>

    <div class="sb-takeaway" data-step="2" style="margin-top:20px;">
      80 年理論接力主軸：從「拼命存錢買機器」→「撞上報酬遞減牆」→「打破遞減」→「知識與 AI 打開黑盒子 A」
    </div>
  `,
});
