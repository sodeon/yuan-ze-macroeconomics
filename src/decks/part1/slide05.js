import { createBoardSlide, IMG_BASE } from '../../boardSlide.js';

export const slide05 = createBoardSlide({
  id: 'p1-slide-05',
  eyebrow: '04 薪資與階級',
  eyebrowClass: 'red',
  title: 'CEO 薪資落差 60 年演變 × 耶魯大學「Top 1% 真相」',
  subtitle:
    '股權激勵把高管與基層拉開 13 倍以上，而財富集中更直接映射到下一代頂尖名校的起跑線。',
  source:
    '資料來源：Economic Policy Institute (EPI 2025)、Raj Chetty et al. (2017) Opportunity Insights / NYT',
  notes: {
    'step-0':
      '財富差距不只體現在帳面資產，更體現在兩件大二生最有感的事：公司內部的薪資結構，以及頂尖名校的大學生背景。',
    'step-1':
      '【左側 EPI CEO vs 基層薪資比】1965 年美國大企業 CEO 實領薪酬只是基層員工的 21 倍；1989 年拉到 60 倍；2000 年網路泡沫衝上 380 倍；2021 年疫情大放水飆到 408 倍，2024 年仍高達 281 倍！60 年擴大逾 13 倍的關鍵，在於 CEO 薪酬約八成改成股票選擇權與股權激勵，直接掛鉤股市大漲。',
    'step-2':
      '【右側耶魯大學與 Raj Chetty】哈佛經濟學家 Raj Chetty 串聯全美報稅與大學入學紀錄發現：在耶魯大學，來自前 1% 富豪家庭的學生（18.7%），竟然比整個底層 60% 家庭學生總和（16.3%）還多！全美 38 所頂尖名校皆如此，呼應原 Ch10.3.1 人力資本 H 的跨代複製。',
  },
  bodyHtml: `
    <div class="sb-grid-2">
      <div class="sb-card red" data-step="1" style="justify-content:space-between;">
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
            <h3 style="color:var(--red); margin:0; font-size:27px;">📈 美國 CEO vs. 基層實領薪資倍數</h3>
            <span class="sb-tag red">EPI 實證</span>
          </div>

          <svg viewBox="0 0 740 315" style="width:100%; height:auto; display:block;">
            <line x1="64" y1="264" x2="698" y2="264" stroke="#1A1A1A" stroke-width="3.5" stroke-linecap="round" />
            <line x1="64" y1="204" x2="698" y2="204" stroke="#E5E1D8" stroke-width="1.5" stroke-dasharray="6 6" />
            <line x1="64" y1="144" x2="698" y2="144" stroke="#E5E1D8" stroke-width="1.5" stroke-dasharray="6 6" />
            <line x1="64" y1="84" x2="698" y2="84" stroke="#E5E1D8" stroke-width="1.5" stroke-dasharray="6 6" />

            <polygon points="104,264 104,252 246,232 396,60 546,44 676,114 676,264" fill="rgba(229,57,53,0.13)" />
            <path
              d="M 104 252 L 246 232 L 396 60 L 546 44 L 676 114"
              data-draw="1"
              fill="none"
              stroke="#E53935"
              stroke-width="5.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />

            <circle cx="104" cy="252" r="7.5" fill="#E53935" stroke="#FFFFFF" stroke-width="3" />
            <text x="104" y="236" text-anchor="middle" font-size="21" font-weight="800" fill="#1A1A1A">21:1</text>
            <text x="104" y="296" text-anchor="middle" font-size="20" font-weight="700" fill="#66635C">1965</text>

            <circle cx="246" cy="232" r="7.5" fill="#E53935" stroke="#FFFFFF" stroke-width="3" />
            <text x="246" y="216" text-anchor="middle" font-size="21" font-weight="800" fill="#1A1A1A">60:1</text>
            <text x="246" y="296" text-anchor="middle" font-size="20" font-weight="700" fill="#66635C">1989</text>

            <circle cx="396" cy="60" r="8" fill="#E53935" stroke="#FFFFFF" stroke-width="3" />
            <text x="396" y="42" text-anchor="middle" font-size="22" font-weight="900" fill="#1A1A1A">380:1</text>
            <text x="396" y="296" text-anchor="middle" font-size="20" font-weight="700" fill="#66635C">2000</text>

            <circle cx="546" cy="44" r="9.5" fill="#E53935" stroke="#FFFFFF" stroke-width="3.5" />
            <text x="546" y="26" text-anchor="middle" font-size="24" font-weight="900" fill="#E53935">408:1</text>
            <text x="546" y="296" text-anchor="middle" font-size="20" font-weight="800" fill="#1A1A1A">2021</text>

            <circle cx="676" cy="114" r="9" fill="#1E64D8" stroke="#FFFFFF" stroke-width="3.5" />
            <text x="668" y="96" text-anchor="middle" font-size="23" font-weight="900" fill="#1E64D8">281:1</text>
            <text x="676" y="296" text-anchor="middle" font-size="20" font-weight="900" fill="#1A1A1A">2024</text>
          </svg>
        </div>

        <div class="sb-kv red" style="margin:10px 0 0; border-left:5px solid var(--red); padding:16px 20px;">
          <div class="sb-kv-label" style="color:var(--red); font-size:22px;">60 年擴大逾 13 倍的關鍵引擎</div>
          <div class="sb-kv-text" style="font-size:22px;">
            拉開距離的不是月薪，而是<strong>股票選擇權與股權激勵</strong>（佔現代 CEO 總薪酬逾 80%）——讓高管直接共享股市估值暴漲！
          </div>
        </div>
      </div>

      <div class="sb-card blue" data-step="2" style="justify-content:space-between;">
        <div>
          <div style="display:flex; gap:18px; align-items:center; margin-bottom:16px;">
            <div style="position:relative; flex-shrink:0;">
              <img
                src="${IMG_BASE}/yale-campus.jpg"
                alt="Yale University Old Campus"
                style="width:188px; height:118px; object-fit:cover; border-radius:16px; border:3px solid var(--border); display:block;"
              />
              <img
                src="${IMG_BASE}/yale-shield.jpg"
                alt="Yale Shield"
                style="position:absolute; right:-10px; bottom:-10px; width:44px; height:44px; object-fit:contain; background:#FFFFFF; border-radius:10px; padding:4px; border:2px solid var(--yzu-blue); box-shadow:0 4px 10px rgba(0,0,0,0.12);"
              />
            </div>
            <div>
              <h3 style="color:var(--blue); margin-bottom:6px; font-size:27px;">🎓 耶魯大學 Top 1% 真相</h3>
              <div style="font-size:22px; font-weight:800; line-height:1.36; color:var(--ink);">
                <span style="color:var(--red);">Top 1%</span> 家庭學生 ＞ 整個 <span style="color:var(--muted);">Bottom 60%</span><br />
                <span style="font-size:21px; color:var(--muted); font-weight:700;">全美 38 所頂尖名校皆如此</span>
              </div>
            </div>
          </div>

          <div style="background:var(--bg-paper); border:2.5px solid var(--border); border-radius:18px; padding:16px 20px; margin-bottom:14px;">
            <div class="sb-hbar-row" style="margin-bottom:14px;">
              <div class="sb-hbar-head" style="font-size:21.5px;">
                <span style="color:var(--red);">Top 1% 富豪家庭（年收 &gt; 63 萬美元）</span>
                <span style="color:var(--red); font-size:25px;">18.7%</span>
              </div>
              <div class="sb-hbar-track" style="height:26px;">
                <div class="sb-hbar-fill" style="width:78%; background:var(--red);"></div>
              </div>
            </div>

            <div class="sb-hbar-row" style="margin-bottom:0;">
              <div class="sb-hbar-head" style="font-size:21.5px;">
                <span style="color:var(--muted);">Bottom 60% 家庭（年收 &lt; 6.5 萬美元）</span>
                <span style="color:var(--ink); font-size:25px;">16.3%</span>
              </div>
              <div class="sb-hbar-track" style="height:26px;">
                <div class="sb-hbar-fill" style="width:68%; background:#8C8880;"></div>
              </div>
            </div>
          </div>
        </div>

        <div class="sb-portrait">
          <img src="${IMG_BASE}/people/raj-chetty.jpg" alt="Raj Chetty" />
          <div>
            <div class="sb-portrait-name">Raj Chetty（哈佛經濟學家）</div>
            <div class="sb-portrait-desc">
              <em>Opportunity Insights (2017)</em>：串聯報稅與入學紀錄，證實財富差距直接複製為下一代教育與人脈起跑線。
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
});
