import { createBoardSlide } from '../../boardSlide.js';

export const slide06 = createBoardSlide({
  id: 'pt-slide-06',
  title: 'AK 模型：當曲線變直線，Y = AK 徹底打破天花板！',
  eyebrow: '06 AK 模型（1/2）· 課本 10.3.2 (一)',
  eyebrowClass: 'purple',
  badgeRight: '📌 建議嵌入 Part 1 r>g / Part 3 護城河',
  time: '2.5 min',
  subtitle: '只差一個次方，世界規則完全改寫：沒有報酬遞減、沒有穩定狀態、領先優勢永久複利放大',
  source: '對齊課本 Ch10.3.2（Slide 39）：資本邊際生產力報酬固定 Y = AK，成長率 g = sA − δ（人均版 sA − (n+δ+λ)）',
  notes: {
    'step-0':
      '這張雙聯圖讓大二生一秒看懂新古典（Solow）與內生成長（AK）的世紀分岔！',
    'step-1':
      '左邊 Solow 的儲蓄曲線是向下彎的凹函數，早晚會撞到折舊紅線停在 k*；右邊 AK 模型的生產函數 Y = AK 是一條斜率固定為 A 的直線，只要 sA 大於折舊線 (n+δ)，兩條線就永遠不會相交、開口越張越大！',
    'step-2':
      '這代表「儲蓄率 s」跟「投資效率 A」不再只是短暫水準效果，而是能拉高永久成長率——同時也意味著領先者永不收斂、強者恆強！',
  },
  bodyHtml: `
    <div class="sb-grid-2" style="margin-bottom:18px; flex:1; min-height:0;">
      <div class="sb-card soft" data-step="1" style="background:#FFFFFF; padding:20px 24px; justify-content:space-between;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <h3 style="margin:0; font-size:25px; color:var(--muted);">Solow 世界：報酬遞減 → 必然封頂</h3>
          <span class="sb-tag blue">收斂到 k*</span>
        </div>

        <svg viewBox="0 0 460 205" style="width:100%; max-height:330px; height:auto; display:block;">
          <line x1="44" y1="176" x2="432" y2="176" stroke="#1A1A1A" stroke-width="2.2" />
          <line x1="44" y1="176" x2="44" y2="18" stroke="#1A1A1A" stroke-width="2.2" />
          <path d="M 44 176 Q 150 56 420 48" data-draw="1" fill="none" stroke="#1E64D8" stroke-width="3.5" stroke-linecap="round" />
          <line x1="44" y1="176" x2="335" y2="23" stroke="#E53935" stroke-width="2.8" stroke-dasharray="6 5" />
          <line x1="251" y1="67" x2="251" y2="176" stroke="#66635C" stroke-width="2" stroke-dasharray="4 4" />
          <circle cx="251" cy="67" r="6.5" fill="#1E64D8" stroke="#FFFFFF" stroke-width="2" />
          <text x="251" y="196" text-anchor="middle" font-size="13.5" font-weight="900" fill="#1E64D8">k*（成長停滯點）</text>
          <text x="342" y="70" font-size="12.5" font-weight="900" fill="#1E64D8">sAf(k) 越來越平</text>
          <text x="342" y="27" font-size="12.5" font-weight="900" fill="#E53935">(n+δ)k</text>
          <text x="150" y="160" text-anchor="middle" font-size="12" font-weight="800" fill="#66635C">MPK 遞減 → 成長歸零</text>
        </svg>

        <div style="font-size:20px; font-weight:700; color:var(--muted); text-align:center;">
          儲蓄率上升 → 只有一次性「水準效果」
        </div>
      </div>

      <div class="sb-card purple" data-step="1" style="padding:20px 24px; justify-content:space-between;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <h3 style="margin:0; font-size:25px; color:var(--purple);">AK 世界：報酬不遞減 → 永續起飛！</h3>
          <span class="sb-tag purple">Y = AK（永不相交）</span>
        </div>

        <svg viewBox="0 0 460 205" style="width:100%; max-height:330px; height:auto; display:block;">
          <line x1="44" y1="176" x2="432" y2="176" stroke="#1A1A1A" stroke-width="2.2" />
          <line x1="44" y1="176" x2="44" y2="18" stroke="#1A1A1A" stroke-width="2.2" />
          <!-- Shading gap between sAk and (n+delta)k -->
          <polygon points="44,176 410,24 410,92" fill="rgba(99,91,255,0.12)" />
          <path d="M 44 176 L 410 24" data-draw="1" fill="none" stroke="#635BFF" stroke-width="3.8" stroke-linecap="round" />
          <line x1="44" y1="176" x2="410" y2="92" stroke="#E53935" stroke-width="2.8" stroke-dasharray="6 5" />
          <!-- Expanding arrows -->
          <line x1="210" y1="108" x2="210" y2="137" stroke="#1B8A5A" stroke-width="3" />
          <line x1="335" y1="57" x2="335" y2="108" stroke="#1B8A5A" stroke-width="3.5" />
          <text x="344" y="88" font-size="12.5" font-weight="900" fill="#1B8A5A">淨累積越拉越寬！</text>
          <text x="342" y="24" font-size="13" font-weight="900" fill="#635BFF">sAk（斜率固定）</text>
          <text x="364" y="114" font-size="12.5" font-weight="900" fill="#E53935">(n+δ)k</text>
          <text x="235" y="196" text-anchor="middle" font-size="13.5" font-weight="900" fill="#635BFF">k 持續向右複利擴張 → ∞</text>
        </svg>

        <div style="font-size:20px; font-weight:800; color:var(--purple); text-align:center;">
          g<sub>Y</sub> = g<sub>K</sub> = sA − δ ｜ 儲蓄與政策具「永久成長率效果」
        </div>
      </div>
    </div>

    <div class="sb-grid-3" data-step="2" style="flex:0 0 auto;">
      <div class="sb-kv purple" style="margin:0;">
        <div class="sb-kv-label" style="color:var(--purple);">1. 資本報酬固定（MPK = A）</div>
        <div class="sb-kv-text">每多投 1 元資本，產出增量不縮水——打破新古典遞減魔咒。</div>
      </div>
      <div class="sb-kv red" style="margin:0;">
        <div class="sb-kv-label" style="color:var(--red);">2. 沒有收斂、強者恆強</div>
        <div class="sb-kv-text">期初資本較高的國家或企業，差距永遠不會被追平，而是複利擴大！</div>
      </div>
      <div class="sb-kv green" style="margin:0;">
        <div class="sb-kv-label" style="color:var(--green);">3. 制度與儲蓄決定命運</div>
        <div class="sb-kv-text">提升儲蓄率 s 或生產效率 A，會讓長期成長軌跡永遠更陡峭。</div>
      </div>
    </div>
  `,
});
