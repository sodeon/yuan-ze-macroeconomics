import { IMG_BASE, createBoardSlide } from '../../boardSlide.js';

export const slide04 = createBoardSlide({
  id: 'pt-slide-04',
  title: 'Solow 模型：光靠存錢買機器，為何最終成長率還是 0%？',
  eyebrow: '04 Solow-Swan（1/2）· 🎛️ Live 課本圖 10-1 / 10-2',
  eyebrowClass: 'blue',
  badgeRight: '📌 建議嵌入 Part 1 儲蓄 / Part 2 天花板',
  time: '3 min',
  subtitle: '資本邊際報酬遞減讓經濟必然收斂到穩定狀態 k*——提高儲蓄率只有「水準效果」，唯有 A 能永續成長！',
  source: '對齊課本 Ch10.2.1（Slides 12–21）：每人資本累積方程 dk/dt = sAf(k) − (n+δ)k、圖 10-1 與圖 10-2',
  notes: {
    'step-0':
      '這是整學期最重要的一張圖！假設生產函數 y = A·k^0.42，左邊是可即時操作的課本圖 10-1 / 10-2（按 R 可隨時重設回基準均衡）。',
    'step-1':
      '先拖動儲蓄率 s 從 25% 拉到 42%（或點「拼命存錢 s↑」）：藍線 sy 往上旋，交點 k* 往右移到新均衡——人均產出確實變高了（水準效果 Level Effect），但到達新交點後，斜率平掉、折舊追上，長期人均成長率再度歸零！',
    'step-2':
      '接著點「🚀 AI 技術躍升 A↑」，整組曲線向上翻升——只有持續拉升全要素生產力 A（技術進步），天花板才真正被掀開！',
  },
  bodyHtml: `
    <div class="sb-grid-2-wide" style="align-items:stretch;">
      <div class="sb-card" data-interactive="true" data-step="1" style="justify-content:space-between; padding:20px 26px;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <h3 style="margin:0; font-size:25px;">📈 即時 Solow 圖解（拉動 s 與 A 觀察 k* 移動）</h3>
          <span data-solow="k-pill" class="sb-tag blue">k* = 1.94 ｜ y* = 1.30</span>
        </div>

        <svg data-solow="svg" viewBox="0 0 600 245" style="width:100%; max-height:355px; height:auto; display:block;">
          <!-- Axes -->
          <line x1="56" y1="212" x2="568" y2="212" stroke="#1A1A1A" stroke-width="2.5" />
          <line x1="56" y1="212" x2="56" y2="20" stroke="#1A1A1A" stroke-width="2.5" />
          <text x="572" y="217" font-size="13.5" font-weight="900" fill="#1A1A1A">k</text>
          <text x="48" y="15" font-size="13" font-weight="900" fill="#1A1A1A">y, sy</text>
          <!-- Curves updated dynamically -->
          <path data-solow="y-path" fill="none" stroke="#1A1A1A" stroke-width="3.2" stroke-linecap="round" />
          <path data-solow="sy-path" fill="none" stroke="#1E64D8" stroke-width="3.8" stroke-linecap="round" />
          <line data-solow="dep-line" stroke="#E53935" stroke-width="3" stroke-dasharray="7 5" />
          <!-- Steady state vertical & consumption gap -->
          <line data-solow="k-vline" stroke="#66635C" stroke-width="2" stroke-dasharray="4 4" />
          <line data-solow="c-bar" stroke="#1B8A5A" stroke-width="5" stroke-linecap="round" />
          <circle data-solow="dot-star" r="7" fill="#1E64D8" stroke="#FFFFFF" stroke-width="2.5" />
          <circle data-solow="dot-y" r="5.5" fill="#1A1A1A" stroke="#FFFFFF" stroke-width="2" />
          <!-- Dynamic Labels -->
          <text data-solow="lbl-y" font-size="13" font-weight="900" fill="#1A1A1A">y = Af(k)</text>
          <text data-solow="lbl-sy" font-size="13" font-weight="900" fill="#1E64D8">sy = sAf(k)</text>
          <text data-solow="lbl-dep" font-size="13" font-weight="900" fill="#E53935">(n+δ)k</text>
          <text data-solow="lbl-k" y="232" text-anchor="middle" font-size="13.5" font-weight="900" fill="#1E64D8">k*</text>
          <text data-solow="lbl-c" font-size="12.5" font-weight="900" fill="#1B8A5A">人均消費 c*</text>
        </svg>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:20px; background:var(--bg-paper); padding:13px 18px; border-radius:16px; border:2px solid var(--border);">
          <div class="sb-sim-ctrl">
            <div class="sb-sim-head"><span>儲蓄率 s（藍線上旋）</span><span class="sb-sim-val" data-solow="s-val">25%</span></div>
            <input data-solow="s" class="sb-slider" type="range" min="12" max="45" step="1" value="25" />
          </div>
          <div class="sb-sim-ctrl">
            <div class="sb-sim-head"><span>技術水準 A（整組起飛）</span><span class="sb-sim-val" data-solow="a-val" style="color:var(--green);">1.00</span></div>
            <input data-solow="a" class="sb-slider" type="range" min="0.8" max="1.55" step="0.05" value="1.00" />
          </div>
        </div>

        <div class="sb-preset-row">
          <button type="button" class="sb-preset-btn active" data-solow-preset="base" style="font-size:16.5px; padding:7px 14px;">基準均衡（s=25%, A=1.0）</button>
          <button type="button" class="sb-preset-btn" data-solow-preset="save" style="font-size:16.5px; padding:7px 14px;">拼命存錢 s↑（s=42%, A=1.0）</button>
          <button type="button" class="sb-preset-btn" data-solow-preset="ai" style="font-size:16.5px; padding:7px 14px;">🚀 AI 技術躍升 A↑（s=25%, A=1.45）</button>
        </div>
      </div>

      <div data-step="2" style="display:flex; flex-direction:column; gap:15px; min-height:0;">
        <div class="sb-formula blue" style="font-size:28px;">
          dk / dt = sAf(k) − (n + δ)k
          <div class="sb-formula-sub">穩定狀態 k*：新儲蓄投資剛好只夠補折舊 δ 與新人口 n</div>
        </div>

        <div class="sb-card blue" style="flex:1; justify-content:center; padding:18px 24px;">
          <h3 style="font-size:25px; color:var(--blue); margin-bottom:10px;">三大必考直覺</h3>
          <ul style="gap:10px;">
            <li style="font-size:20.5px;"><b>邊際報酬遞減</b>：第 1 台電腦讓產出暴衝，第 10 台只是佔位子 → 曲線越往右越平。</li>
            <li style="font-size:20.5px;"><b>儲蓄率陷阱（水準效果）</b>：拉高 s 能讓你「變有錢一點（k* 右移）」，但停在 k* 後<b>長期成長率依舊歸零</b>！</li>
            <li style="font-size:20.5px;"><b>唯一永續引擎</b>：只有持續拉升全要素生產力 <b>A（技術進步）</b>，才能把天花板永遠往上頂！</li>
          </ul>
        </div>

        <div class="sb-portrait blue" style="padding:12px 18px;">
          <img src="${IMG_BASE}/people/robert-solow.jpg" alt="Robert Solow" />
          <div>
            <div class="sb-portrait-name">Robert Solow（索羅）</div>
            <div class="sb-portrait-desc">MIT 教授・1987 諾貝爾經濟學獎｜開創現代成長理論與 Solow 剩餘</div>
          </div>
        </div>
      </div>
    </div>
  `,
  onMount(board) {
    const sEl = board.querySelector('[data-solow="s"]');
    const aEl = board.querySelector('[data-solow="a"]');
    const sVal = board.querySelector('[data-solow="s-val"]');
    const aVal = board.querySelector('[data-solow="a-val"]');
    const kPill = board.querySelector('[data-solow="k-pill"]');
    const yPath = board.querySelector('[data-solow="y-path"]');
    const syPath = board.querySelector('[data-solow="sy-path"]');
    const depLine = board.querySelector('[data-solow="dep-line"]');
    const kVline = board.querySelector('[data-solow="k-vline"]');
    const cBar = board.querySelector('[data-solow="c-bar"]');
    const dotStar = board.querySelector('[data-solow="dot-star"]');
    const dotY = board.querySelector('[data-solow="dot-y"]');
    const lblY = board.querySelector('[data-solow="lbl-y"]');
    const lblSy = board.querySelector('[data-solow="lbl-sy"]');
    const lblDep = board.querySelector('[data-solow="lbl-dep"]');
    const lblK = board.querySelector('[data-solow="lbl-k"]');
    const lblC = board.querySelector('[data-solow="lbl-c"]');
    const presetBtns = [...board.querySelectorAll('[data-solow-preset]')];

    const alpha = 0.42;
    const nd = 0.16;
    const kMax = 10.5;
    const yMax = 3.35;
    const x0 = 56;
    const x1 = 552;
    const y0 = 212;
    const y1 = 28;
    const toX = (k) => x0 + (k / kMax) * (x1 - x0);
    const toY = (v) => y0 - (Math.min(v, yMax) / yMax) * (y0 - y1);

    const presets = {
      base: [25, 1.0],
      save: [42, 1.0],
      ai: [25, 1.45],
    };

    function render() {
      const s = Number(sEl.value) / 100;
      const A = Number(aEl.value);
      sVal.textContent = `${Math.round(s * 100)}%`;
      aVal.textContent = A.toFixed(2);

      // k* = (s*A / nd)^(1 / (1 - alpha))
      const kStar = Math.pow((s * A) / nd, 1 / (1 - alpha));
      const yStar = A * Math.pow(kStar, alpha);
      const syStar = s * yStar;
      const cStar = yStar - syStar;

      kPill.textContent = `k* = ${kStar.toFixed(2)} ｜ y* = ${yStar.toFixed(2)} ｜ c* = ${cStar.toFixed(2)}`;

      let dY = '';
      let dSy = '';
      const steps = 60;
      for (let i = 0; i <= steps; i++) {
        const k = (kMax * i) / steps;
        const y = A * Math.pow(k, alpha);
        const sy = s * y;
        dY += `${i === 0 ? 'M' : 'L'} ${toX(k).toFixed(1)} ${toY(y).toFixed(1)} `;
        dSy += `${i === 0 ? 'M' : 'L'} ${toX(k).toFixed(1)} ${toY(sy).toFixed(1)} `;
      }
      yPath.setAttribute('d', dY);
      syPath.setAttribute('d', dSy);

      depLine.setAttribute('x1', toX(0));
      depLine.setAttribute('y1', toY(0));
      depLine.setAttribute('x2', toX(kMax));
      depLine.setAttribute('y2', toY(nd * kMax));

      const kx = toX(Math.min(kStar, kMax - 0.3));
      const syY = toY(syStar);
      const yY = toY(yStar);

      kVline.setAttribute('x1', kx);
      kVline.setAttribute('y1', syY);
      kVline.setAttribute('x2', kx);
      kVline.setAttribute('y2', y0);

      cBar.setAttribute('x1', kx);
      cBar.setAttribute('y1', yY + 5);
      cBar.setAttribute('x2', kx);
      cBar.setAttribute('y2', syY - 5);

      dotStar.setAttribute('cx', kx);
      dotStar.setAttribute('cy', syY);
      dotY.setAttribute('cx', kx);
      dotY.setAttribute('cy', yY);

      lblY.setAttribute('x', toX(kMax) - 70);
      lblY.setAttribute('y', Math.max(36, toY(A * Math.pow(kMax, alpha)) - 10));
      lblSy.setAttribute('x', toX(kMax) - 78);
      lblSy.setAttribute('y', toY(s * A * Math.pow(kMax, alpha)) + 16);
      lblDep.setAttribute('x', toX(kMax) - 54);
      lblDep.setAttribute('y', toY(nd * kMax) - 9);
      lblK.setAttribute('x', kx);
      lblC.setAttribute('x', kx + 10);
      lblC.setAttribute('y', (yY + syY) / 2 + 4);
    }

    function applyPreset(key) {
      const [s, a] = presets[key] || presets.base;
      sEl.value = s;
      aEl.value = a;
      presetBtns.forEach((b) => b.classList.toggle('active', b.dataset.solowPreset === key));
      render();
    }

    [sEl, aEl].forEach((el) => {
      el.addEventListener('pointerdown', (e) => e.stopPropagation());
      el.addEventListener('input', () => {
        presetBtns.forEach((b) => b.classList.remove('active'));
        render();
      });
    });

    presetBtns.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        applyPreset(btn.dataset.solowPreset);
      });
    });

    applyPreset('base');

    return () => {
      applyPreset('base');
    };
  },
});
