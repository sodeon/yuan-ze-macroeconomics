import { createBoardSlide } from '../../boardSlide.js';

export const slide03 = createBoardSlide({
  id: 'p1-slide-03',
  eyebrow: '02 台灣演變',
  eyebrowClass: 'red',
  title: '台灣貧富差距近 30 年演變：從 16.8 倍擴大至 66.9 倍',
  subtitle:
    '三十年間家庭財富差距倍數擴大近四倍，頂端 10% 份額持續爬升、底層 50% 長期停滯在 4%–5%。',
  source:
    '資料來源：行政院主計總處歷次《家庭財富分配統計》、World Inequality Database (WID)',
  notes: {
    'step-0':
      '看完靜態橫切面，更關鍵的是看動態趨勢：台灣的財富差距是一直這麼大，還是這二三十年才急劇拉開？',
    'step-1':
      '【左側兩張趨勢圖】上圖是主計總處五等分位財富倍數：1991 年台灣剛經濟起飛時只有 16.8 倍，到了 2001 年約 26 倍、2011 年約 42 倍、2021 年直接衝上 66.9 倍，三十年擴大將近四倍！下圖對照 WID 台灣財富占比：2000 年代至今 Top 10% 從 ~53% 一路爬升到 ~60.9%，反觀 Bottom 50% 始終被壓在 4%–5% 幾乎動彈不得。',
    'step-2':
      '【右側三大結構推力】為什麼會這樣？三大結構力量同時作用：第一，都會與科學園區房價翻倍，放大槓桿持有者資產；第二，半導體與 AI 股權紅利高度集中在企業主與核心科技高管；第三，台灣受僱人員報酬占 GDP 份額長期下滑，經濟成長更多流向營業盈餘而非薪資。',
  },
  bodyHtml: `
    <div class="sb-grid-2-wide">
      <div class="sb-card" data-step="1" style="justify-content:space-between; gap:14px;">
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
            <h3 style="margin:0; font-size:26px; color:var(--red);">📈 主計總處：前 20% vs. 後 20% 財富倍數（30 年擴大近 4 倍）</h3>
          </div>
          <svg viewBox="0 0 820 218" style="width:100%; height:auto; display:block;">
            <line x1="72" y1="176" x2="764" y2="176" stroke="#1A1A1A" stroke-width="3" stroke-linecap="round" />
            <line x1="72" y1="126" x2="764" y2="126" stroke="#E5E1D8" stroke-width="1.5" stroke-dasharray="6 6" />
            <line x1="72" y1="76" x2="764" y2="76" stroke="#E5E1D8" stroke-width="1.5" stroke-dasharray="6 6" />
            <polygon points="116,176 116,142 324,124 532,92 740,42 740,176" fill="rgba(229,57,53,0.12)" />
            <path
              d="M 116 142 L 324 124 L 532 92 L 740 42"
              data-draw="1"
              fill="none"
              stroke="#E53935"
              stroke-width="5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <circle cx="116" cy="142" r="7.5" fill="#E53935" stroke="#FFFFFF" stroke-width="3" />
            <text x="116" y="126" text-anchor="middle" font-size="21" font-weight="800" fill="#1A1A1A">16.8 倍</text>
            <text x="116" y="206" text-anchor="middle" font-size="20" font-weight="700" fill="#66635C">1991</text>

            <circle cx="324" cy="124" r="7.5" fill="#E53935" stroke="#FFFFFF" stroke-width="3" />
            <text x="324" y="108" text-anchor="middle" font-size="21" font-weight="800" fill="#1A1A1A">~26 倍</text>
            <text x="324" y="206" text-anchor="middle" font-size="20" font-weight="700" fill="#66635C">2001</text>

            <circle cx="532" cy="92" r="7.5" fill="#E53935" stroke="#FFFFFF" stroke-width="3" />
            <text x="532" y="76" text-anchor="middle" font-size="21" font-weight="800" fill="#1A1A1A">~42 倍</text>
            <text x="532" y="206" text-anchor="middle" font-size="20" font-weight="700" fill="#66635C">2011</text>

            <circle cx="740" cy="42" r="9.5" fill="#E53935" stroke="#FFFFFF" stroke-width="3.5" />
            <text x="724" y="24" text-anchor="middle" font-size="24" font-weight="900" fill="#E53935">66.9 倍</text>
            <text x="740" y="206" text-anchor="middle" font-size="20" font-weight="900" fill="#1A1A1A">2021</text>
          </svg>
        </div>

        <div style="border-top:2.5px dashed var(--border); padding-top:12px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
            <h3 style="margin:0; font-size:26px; color:var(--blue);">📊 WID：Top 10% 持續走高 vs. Bottom 50% 長期停滯</h3>
          </div>
          <svg viewBox="0 0 820 206" style="width:100%; height:auto; display:block;">
            <line x1="72" y1="168" x2="764" y2="168" stroke="#1A1A1A" stroke-width="3" stroke-linecap="round" />
            <path
              d="M 124 66 L 432 54 L 740 40"
              data-draw="1"
              fill="none"
              stroke="#1E64D8"
              stroke-width="5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M 124 150 L 432 152 L 740 154"
              data-draw="1"
              fill="none"
              stroke="#757575"
              stroke-width="4.5"
              stroke-dasharray="10 7"
              stroke-linecap="round"
            />

            <circle cx="124" cy="66" r="7" fill="#1E64D8" stroke="#FFFFFF" stroke-width="3" />
            <text x="124" y="48" text-anchor="middle" font-size="21" font-weight="800" fill="#1E64D8">~53%</text>
            <circle cx="432" cy="54" r="7" fill="#1E64D8" stroke="#FFFFFF" stroke-width="3" />
            <text x="432" y="36" text-anchor="middle" font-size="21" font-weight="800" fill="#1E64D8">~57%</text>
            <circle cx="740" cy="40" r="8.5" fill="#1E64D8" stroke="#FFFFFF" stroke-width="3" />
            <text x="720" y="22" text-anchor="middle" font-size="23" font-weight="900" fill="#1E64D8">~60.9%</text>
            <text x="585" y="74" text-anchor="middle" font-size="20" font-weight="900" fill="#1E64D8">Top 10% 財富占比</text>

            <circle cx="124" cy="150" r="6.5" fill="#757575" stroke="#FFFFFF" stroke-width="2.5" />
            <circle cx="432" cy="152" r="6.5" fill="#757575" stroke="#FFFFFF" stroke-width="2.5" />
            <circle cx="740" cy="154" r="7" fill="#E53935" stroke="#FFFFFF" stroke-width="2.5" />
            <text x="432" y="138" text-anchor="middle" font-size="20" font-weight="800" fill="#66635C">Bottom 50% 停滯於 ~4%–5%（2024：~4.3%）</text>

            <text x="124" y="198" text-anchor="middle" font-size="20" font-weight="700" fill="#66635C">2000s</text>
            <text x="432" y="198" text-anchor="middle" font-size="20" font-weight="700" fill="#66635C">2015</text>
            <text x="740" y="198" text-anchor="middle" font-size="20" font-weight="900" fill="#1A1A1A">2024</text>
          </svg>
        </div>
      </div>

      <div class="sb-card red" data-step="2" style="justify-content:space-between;">
        <h3 style="color:var(--red); margin-bottom:10px;">🔍 三大結構推力：為何 30 年越拉越開？</h3>

        <div style="display:flex; flex-direction:column; gap:14px; flex:1; justify-content:center;">
          <div class="sb-kv red" style="margin:0; border-left:5px solid var(--red); padding:16px 20px;">
            <div class="sb-kv-label" style="color:var(--red); font-size:22px;">1. 都會與科學園區房價翻倍</div>
            <div class="sb-kv-text" style="font-size:22px;">
              雙北、竹北、中科與南科房價長期大漲；早期持房者享房貸槓桿增值，無房受薪族置產門檻大幅墊高。
            </div>
          </div>

          <div class="sb-kv blue" style="margin:0; border-left:5px solid var(--blue); padding:16px 20px;">
            <div class="sb-kv-label" style="color:var(--blue); font-size:22px;">2. 科技／AI 股權紅利高度集中</div>
            <div class="sb-kv-text" style="font-size:22px;">
              半導體、IC 設計與 AI 供應鏈市值暴漲，配股與資本利得高度集中於企業大股東與核心高階主管。
            </div>
          </div>

          <div class="sb-kv yellow" style="margin:0; border-left:5px solid var(--yzu-yellow); padding:16px 20px;">
            <div class="sb-kv-label" style="color:#8A5D00; font-size:22px;">3. 受僱薪資占 GDP 份額長期下滑</div>
            <div class="sb-kv-text" style="font-size:22px;">
              台灣經濟成長果實更多流向<strong>企業營業盈餘（資本報酬）</strong>，一般受僱勞動薪資占比長期偏低。
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
});
