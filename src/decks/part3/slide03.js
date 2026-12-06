import { createBoardSlide } from '../../boardSlide.js';

export const slide03 = createBoardSlide({
  id: 'p3-slide-03',
  eyebrow: '三、成長真相拆解 · 03 / 07',
  eyebrowClass: 'yellow',
  badgeRight: '核心機制：雙重外溢效果',
  time: '3 min',
  title: '還在虧錢卻營收 +31%？霖宏成長來自「外溢效果」',
  subtitle: '用 2025 vs. 2026 逐月營收與產能傳導鏈，區分「龍頭的內生定價權」與「二三線的外溢紅利」。',
  source: '資料來源：霖宏（5464）月營收公告（至 2026/10）與 2026 Q1–Q3 季報｜原 Ch10：10.3.2 外溢效果（Spillover）',
  notes: {
    'step-0':
      '看到這裡大家一定會問：「既然霖宏還在虧錢，那它 2026 年前 10 個月營收為什麼還能大漲 31%，而且一度飆到 109 塊？」答案就是四個字——外溢效果（Spillover Effect）。',
    'step-1':
      '看左圖：2026 年 3 月起霖宏幾乎月月站穩 1 億元大關。這背後有兩重外溢：第一重是產能排擠帶來的「訂單外溢」，一線大廠 Ibiden、欣興、金像電全塞滿毛利 30% 的 AI 核心大單，把中階多層板與周邊板擠出來，霖宏因此撿到外溢單；第二重是「資金比價外溢」，市場嫌欣興千元太貴，轉頭炒作低價小股本的霖宏。',
    'step-2':
      '但盯緊右下角的致命剪刀差：營收有外溢，定價權與毛利率卻沒有外溢！毛利率只有 3%~8% 且前三季仍虧四千多萬——大廠吃肉、小廠喝湯，一旦餐桌收起來，湯會最早被收走。',
  },
  bodyHtml: `
    <div class="sb-grid-2-wide" style="gap:26px;">
      <!-- Left: Monthly Revenue Comparison Bar Chart -->
      <div class="sb-card" data-step="1" style="padding:20px 24px 16px; justify-content:space-between;">
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; gap:12px;">
            <h3 style="margin:0; font-size:25px;">📊 霖宏（5464）2025 vs. 2026 單月營收（1–10 月）</h3>
            <span class="sb-stat-pill" style="font-size:19.5px; padding:6px 16px;">累計 10.47 億 · YoY +31.1%</span>
          </div>
          <div style="font-size:19.5px; color:#66635C; font-weight:600; margin-top:5px;">
            單位：新台幣百萬元（2026/03 起幾乎月月站穩 1 億元大關，明顯跳升）
          </div>
        </div>

        <svg viewBox="0 0 820 430" style="width:100%; height:auto; display:block; margin-top:6px;">
          <!-- Axes -->
          <line x1="66" y1="34" x2="66" y2="342" stroke="#D4D0C8" stroke-width="2.5"/>
          <line x1="66" y1="342" x2="800" y2="342" stroke="#1A1A1A" stroke-width="3.2" stroke-linecap="round"/>

          <!-- Y scale: 0..145 -> 2.1px per million -> y = 342 - val * 2.1 -->
          <line x1="66" y1="237" x2="800" y2="237" stroke="#EFECE6" stroke-width="2" stroke-dasharray="5,4"/>
          <line x1="66" y1="48" x2="800" y2="48" stroke="#EFECE6" stroke-width="2" stroke-dasharray="5,4"/>
          <!-- 100M threshold drawn smoothly via GSAP -->
          <path d="M 66 132 L 800 132" data-draw="1" fill="none" stroke="#1E64D8" stroke-opacity="0.55" stroke-width="3"/>

          <text x="56" y="348" text-anchor="end" font-size="17" font-weight="600" fill="#757575">0</text>
          <text x="56" y="243" text-anchor="end" font-size="17" font-weight="600" fill="#757575">50</text>
          <text x="56" y="138" text-anchor="end" font-size="18" font-weight="900" fill="#1E64D8">100</text>
          <text x="56" y="54" text-anchor="end" font-size="17" font-weight="600" fill="#757575">140</text>

          <rect x="442" y="62" width="186" height="32" rx="16" fill="#EAF1FC" stroke="#BBD3F8" stroke-width="2"/>
          <text x="535" y="84" text-anchor="middle" font-size="16" font-weight="800" fill="#1E64D8">藍線＝1 億元門檻</text>

          <!-- 10 months grouped bars: x start 86, step 71, bar width 22, gap 4 -->
          <!-- M1: 89.6 vs 103.5 -->
          <rect x="86" y="153.8" width="23" height="188.2" rx="5" fill="#CBC7BE"/>
          <rect x="112" y="124.7" width="23" height="217.3" rx="5" fill="#1E64D8"/>
          <text x="110" y="370" text-anchor="middle" font-size="17" font-weight="700" fill="#55524B">1月</text>

          <!-- M2: 73.9 vs 66.6 -->
          <rect x="157" y="186.8" width="23" height="155.2" rx="5" fill="#CBC7BE"/>
          <rect x="183" y="202.1" width="23" height="139.9" rx="5" fill="#7CA8EB"/>
          <text x="181" y="370" text-anchor="middle" font-size="17" font-weight="700" fill="#55524B">2月</text>

          <!-- M3: 79.7 vs 120.7 -->
          <rect x="228" y="174.6" width="23" height="167.4" rx="5" fill="#CBC7BE"/>
          <rect x="254" y="88.5" width="23" height="253.5" rx="5" fill="#1E64D8"/>
          <text x="265" y="78" text-anchor="middle" font-size="16.5" font-weight="900" fill="#1E64D8">121</text>
          <text x="252" y="370" text-anchor="middle" font-size="17" font-weight="700" fill="#55524B">3月</text>

          <!-- M4: 87.1 vs 124.1 -->
          <rect x="299" y="159.1" width="23" height="182.9" rx="5" fill="#CBC7BE"/>
          <rect x="325" y="81.4" width="23" height="260.6" rx="5" fill="#1E64D8"/>
          <text x="336" y="71" text-anchor="middle" font-size="16.5" font-weight="900" fill="#1E64D8">124</text>
          <text x="323" y="370" text-anchor="middle" font-size="17" font-weight="700" fill="#55524B">4月</text>

          <!-- M5: 70.1 vs 102.0 -->
          <rect x="370" y="194.8" width="23" height="147.2" rx="5" fill="#CBC7BE"/>
          <rect x="396" y="127.8" width="23" height="214.2" rx="5" fill="#1E64D8"/>
          <text x="394" y="370" text-anchor="middle" font-size="17" font-weight="700" fill="#55524B">5月</text>

          <!-- M6: 73.4 vs 100.4 -->
          <rect x="441" y="187.9" width="23" height="154.1" rx="5" fill="#CBC7BE"/>
          <rect x="467" y="131.2" width="23" height="210.8" rx="5" fill="#1E64D8"/>
          <text x="465" y="370" text-anchor="middle" font-size="17" font-weight="700" fill="#55524B">6月</text>

          <!-- M7: 73.4 vs 100.8 -->
          <rect x="512" y="187.9" width="23" height="154.1" rx="5" fill="#CBC7BE"/>
          <rect x="538" y="130.3" width="23" height="211.7" rx="5" fill="#1E64D8"/>
          <text x="536" y="370" text-anchor="middle" font-size="17" font-weight="700" fill="#55524B">7月</text>

          <!-- M8: 78.9 vs 94.4 -->
          <rect x="583" y="176.3" width="23" height="165.7" rx="5" fill="#CBC7BE"/>
          <rect x="609" y="143.8" width="23" height="198.2" rx="5" fill="#1E64D8"/>
          <text x="607" y="370" text-anchor="middle" font-size="17" font-weight="700" fill="#55524B">8月</text>

          <!-- M9: 78.6 vs 114.2 -->
          <rect x="654" y="176.9" width="23" height="165.1" rx="5" fill="#CBC7BE"/>
          <rect x="680" y="102.2" width="23" height="239.8" rx="5" fill="#1E64D8"/>
          <text x="691" y="92" text-anchor="middle" font-size="16.5" font-weight="900" fill="#1E64D8">114</text>
          <text x="678" y="370" text-anchor="middle" font-size="17" font-weight="700" fill="#55524B">9月</text>

          <!-- M10: 94.1 vs 120.4 -->
          <rect x="725" y="144.4" width="23" height="197.6" rx="5" fill="#CBC7BE"/>
          <rect x="751" y="89.2" width="23" height="252.8" rx="5" fill="#1E64D8"/>
          <text x="762" y="79" text-anchor="middle" font-size="16.5" font-weight="900" fill="#1E64D8">120</text>
          <text x="749" y="370" text-anchor="middle" font-size="17" font-weight="700" fill="#55524B">10月</text>

          <!-- Legend -->
          <rect x="86" y="396" width="20" height="16" rx="4" fill="#CBC7BE"/>
          <text x="115" y="410" font-size="17.5" font-weight="700" fill="#66635C">2025 單月營收（全年 9.74 億）</text>
          <rect x="404" y="396" width="20" height="16" rx="4" fill="#1E64D8"/>
          <text x="433" y="410" font-size="17.5" font-weight="800" fill="#1E64D8">2026 單月營收（1–10 月 10.47 億，YoY +31.1%）</text>
        </svg>
      </div>

      <!-- Right: Dual Spillover Mechanism + Scissors Warning -->
      <div style="display:flex; flex-direction:column; gap:16px; min-height:0;">
        <div class="sb-card blue" data-step="1" style="padding:18px 22px; background:#EAF1FC; border-width:3px; border-top-width:9px; box-shadow:none;">
          <div style="display:flex; align-items:center; gap:12px; margin-bottom:8px;">
            <span style="width:34px; height:34px; border-radius:50%; background:#1E64D8; color:#FFFFFF; font-size:19px; font-weight:900; display:flex; align-items:center; justify-content:center; flex-shrink:0;">1</span>
            <div style="font-size:22px; font-weight:900; color:#1E64D8;">第一重：產能排擠 → 訂單外溢（基本面）</div>
          </div>
          <p style="font-size:19.5px; line-height:1.48; color:#1A1A1A;">
            AI GPU 載板與 34 層伺服器板規格三重放大，塞滿 <strong>Ibiden、欣興、金像電</strong> 產能 → 大廠優先挑 30% 高毛利肥單，把中階多層板與網通周邊板擠出，外溢轉單讓霖宏營收年增 <strong>+31%</strong>。
          </p>
        </div>

        <div class="sb-card yellow" data-step="1" style="padding:18px 22px; background:#FEF7E0; border-width:3px; border-top-width:9px; box-shadow:none;">
          <div style="display:flex; align-items:center; gap:12px; margin-bottom:8px;">
            <span style="width:34px; height:34px; border-radius:50%; background:#C98A00; color:#FFFFFF; font-size:19px; font-weight:900; display:flex; align-items:center; justify-content:center; flex-shrink:0;">2</span>
            <div style="font-size:22px; font-weight:900; color:#8A5D00;">第二重：龍頭飆漲 → 資金比價外溢（籌碼面）</div>
          </div>
          <p style="font-size:19.5px; line-height:1.48; color:#1A1A1A;">
            欣興飆破千元、Ibiden 創天價後，市場資金外溢尋找「低價、小股本 PCB 轉機股」→ 半年內把霖宏從 <strong>24.2 元</strong> 一路拉抬至 <strong>109 元（+350%）</strong>。
          </p>
        </div>

        <div class="sb-card red" data-step="2" style="padding:18px 22px; background:#FDECEC; border-width:3.5px; border-top-width:10px; flex:1; justify-content:center;">
          <h3 style="color:#E53935; font-size:23px; margin:0 0 8px;">⚠️ 致命剪刀差：營收有外溢，利潤沒外溢！</h3>
          <p style="font-size:19.5px; line-height:1.5; color:#1A1A1A;">
            2026 前三季營收跳升 +31%，但毛利率僅 <strong style="color:#E53935;">4.4% / 8.3% / 3.1%</strong>，累計仍虧損 <strong style="color:#E53935;">-4,287 萬元（EPS -0.59）</strong>。這證明它是<strong>邊際外溢受惠者</strong>——景氣最熱時最晚吃到、景氣轉冷時最先被砍單！
          </p>
        </div>
      </div>
    </div>
  `,
});
