import { createBoardSlide } from '../../boardSlide.js';

export const slide06 = createBoardSlide({
  id: 'p3-slide-06',
  eyebrow: '六、放眼 2027 · 全課收尾 · 06 / 07',
  eyebrowClass: 'green',
  badgeRight: '1950–2022 歷史實證',
  time: '2.5 min',
  title: '放眼 2027：期中選舉後一年都是好年，可期（別純信我！）',
  subtitle: '2026 年 11 月美國剛完成期中選舉（分裂國會），歷史 19 戰 19 勝確實給了 2027 樂觀理由；但獨立懷疑才是最高段位。',
  source: '資料來源：S&P 500 歷史統計（1950–2022 共 19 次期中選舉後 12 個月報酬）｜原 Ch10：10.3.1 制度政策不確定性 × 人力資本 H',
  notes: {
    'step-0':
      '講完這麼沉重的復盤，最後我們還是要抬起頭、放眼以後！大家知道上個月——2026 年 11 月——美國剛辦完期中選舉。',
    'step-1':
      '看左邊這張華爾街最愛引用的歷史柱狀圖：從 1950 年以來整整 19 次美國期中選舉，選後 12 個月的 S&P 500 表現竟然是 19 戰 19 勝、100% 全部收紅，平均漲幅 15% 到 16.9%！背後有很紮實的總經邏輯：選前充滿政策不確定性，企業不敢投資；選完分裂國會底定，極端政策過不了關，不確定性消除，市場就會回到企業獲利與聯準會利率基本面。所以放眼 2027 年，確實「可期」！',
    'step-2':
      '但我最後一定要在括號裡加上四個字——「別純信我！」第一，19 次全勝只是小樣本統計，不是物理定律；第二，就算大盤是好年，選錯結構與高 Beta 照樣賠大錢；第三，你們剛才親眼看到，連講台上的老師都會在霖宏上看錯！守住你自己的總經框架、財報常識與獨立思考（Taste），祝大家 2027 年既保持樂觀、也保持清醒，謝謝大家！',
  },
  bodyHtml: `
    <div class="sb-grid-2-wide" style="grid-template-columns: 1.22fr 0.78fr; gap:24px; flex:1; min-height:0;">
      <!-- Left: S&P 500 Post-Midterm 12M Returns Bar Chart -->
      <div class="sb-card" data-step="1" style="padding:18px 22px 14px; justify-content:space-between;">
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; gap:10px;">
            <h3 style="margin:0; font-size:23px;">📈 美國期中選舉後 12 個月 S&amp;P 500 報酬（1982–2022）</h3>
            <span class="sb-stat-pill green" style="font-size:19px; padding:5px 15px;">1950 起 19 戰 19 勝 · 均漲 +16%</span>
          </div>
          <div style="font-size:19px; color:#66635C; font-weight:600; margin-top:4px;">
            1950–2022 共 19 次期中選舉後 12 個月 100% 收紅（下圖完整呈現近 11 次紀錄）
          </div>
        </div>

        <svg viewBox="0 0 820 335" style="width:100%; max-height:295px; height:auto; display:block;">
          <!-- Axes -->
          <line x1="60" y1="28" x2="60" y2="292" stroke="#D4D0C8" stroke-width="2.2"/>
          <line x1="60" y1="292" x2="802" y2="292" stroke="#1A1A1A" stroke-width="3" stroke-linecap="round"/>

          <!-- Y scale: 0..32% -> 8px per 1% -> y = 292 - val * 8 -->
          <line x1="60" y1="212" x2="802" y2="212" stroke="#EFECE6" stroke-width="1.8" stroke-dasharray="5,4"/>
          <line x1="60" y1="132" x2="802" y2="132" stroke="#EFECE6" stroke-width="1.8" stroke-dasharray="5,4"/>
          <line x1="60" y1="52" x2="802" y2="52" stroke="#EFECE6" stroke-width="1.8" stroke-dasharray="5,4"/>

          <!-- Historical Avg +16% (y = 292 - 128 = 164) animated via GSAP -->
          <path d="M 60 164 L 802 164" data-draw="1" fill="none" stroke="#1B8A5A" stroke-width="2.8" stroke-opacity="0.7"/>
          <text x="798" y="154" text-anchor="end" font-size="16" font-weight="900" fill="#1B8A5A" paint-order="stroke" stroke="#FFFFFF" stroke-width="4">歷史平均 ~+16%</text>

          <text x="50" y="298" text-anchor="end" font-size="16" font-weight="600" fill="#757575">0%</text>
          <text x="50" y="218" text-anchor="end" font-size="16" font-weight="600" fill="#757575">10%</text>
          <text x="50" y="138" text-anchor="end" font-size="16" font-weight="600" fill="#757575">20%</text>
          <text x="50" y="58" text-anchor="end" font-size="16" font-weight="600" fill="#757575">30%</text>

          <!-- 12 slots: x start 76, step 60, bar width 40 -->
          <!-- 1982: 20.8% -> h=166.4, y=125.6 -->
          <rect x="76" y="125.6" width="40" height="166.4" rx="6" fill="#1B8A5A"/>
          <text x="96" y="116" text-anchor="middle" font-size="15.5" font-weight="800" fill="#1B8A5A">21%</text>
          <text x="96" y="319" text-anchor="middle" font-size="15.5" font-weight="700" fill="#55524B">1982</text>

          <!-- 1986: 2.5% -> h=20, y=272 -->
          <rect x="136" y="272" width="40" height="20" rx="5" fill="#6CC39B"/>
          <text x="156" y="262" text-anchor="middle" font-size="15.5" font-weight="800" fill="#1B8A5A">3%</text>
          <text x="156" y="319" text-anchor="middle" font-size="15.5" font-weight="700" fill="#55524B">1986</text>

          <!-- 1990: 27.2% -> h=217.6, y=74.4 -->
          <rect x="196" y="74.4" width="40" height="217.6" rx="6" fill="#1B8A5A"/>
          <text x="216" y="64" text-anchor="middle" font-size="15.5" font-weight="800" fill="#1B8A5A">27%</text>
          <text x="216" y="319" text-anchor="middle" font-size="15.5" font-weight="700" fill="#55524B">1990</text>

          <!-- 1994: 25.7% -> h=205.6, y=86.4 -->
          <rect x="256" y="86.4" width="40" height="205.6" rx="6" fill="#1B8A5A"/>
          <text x="276" y="76" text-anchor="middle" font-size="15.5" font-weight="800" fill="#1B8A5A">26%</text>
          <text x="276" y="319" text-anchor="middle" font-size="15.5" font-weight="700" fill="#55524B">1994</text>

          <!-- 1998: 24.1% -> h=192.8, y=99.2 -->
          <rect x="316" y="99.2" width="40" height="192.8" rx="6" fill="#1B8A5A"/>
          <text x="336" y="89" text-anchor="middle" font-size="15.5" font-weight="800" fill="#1B8A5A">24%</text>
          <text x="336" y="319" text-anchor="middle" font-size="15.5" font-weight="700" fill="#55524B">1998</text>

          <!-- 2002: 18.2% -> h=145.6, y=146.4 -->
          <rect x="376" y="146.4" width="40" height="145.6" rx="6" fill="#1B8A5A"/>
          <text x="396" y="136" text-anchor="middle" font-size="15.5" font-weight="800" fill="#1B8A5A">18%</text>
          <text x="396" y="319" text-anchor="middle" font-size="15.5" font-weight="700" fill="#55524B">2002</text>

          <!-- 2006: 8.9% -> h=71.2, y=220.8 -->
          <rect x="436" y="220.8" width="40" height="71.2" rx="6" fill="#4BAE82"/>
          <text x="456" y="211" text-anchor="middle" font-size="15.5" font-weight="800" fill="#1B8A5A">9%</text>
          <text x="456" y="319" text-anchor="middle" font-size="15.5" font-weight="700" fill="#55524B">2006</text>

          <!-- 2010: 5.7% -> h=45.6, y=246.4 -->
          <rect x="496" y="246.4" width="40" height="45.6" rx="6" fill="#6CC39B"/>
          <text x="516" y="236" text-anchor="middle" font-size="15.5" font-weight="800" fill="#1B8A5A">6%</text>
          <text x="516" y="319" text-anchor="middle" font-size="15.5" font-weight="700" fill="#55524B">2010</text>

          <!-- 2014: 3.1% -> h=24.8, y=267.2 -->
          <rect x="556" y="267.2" width="40" height="24.8" rx="5" fill="#6CC39B"/>
          <text x="576" y="257" text-anchor="middle" font-size="15.5" font-weight="800" fill="#1B8A5A">3%</text>
          <text x="576" y="319" text-anchor="middle" font-size="15.5" font-weight="700" fill="#55524B">2014</text>

          <!-- 2018: 11.6% -> h=92.8, y=199.2 -->
          <rect x="616" y="199.2" width="40" height="92.8" rx="6" fill="#4BAE82"/>
          <text x="636" y="189" text-anchor="middle" font-size="15.5" font-weight="800" fill="#1B8A5A">12%</text>
          <text x="636" y="319" text-anchor="middle" font-size="15.5" font-weight="700" fill="#55524B">2018</text>

          <!-- 2022: 9.5% -> h=76, y=216 -->
          <rect x="676" y="216" width="40" height="76" rx="6" fill="#4BAE82"/>
          <text x="696" y="206" text-anchor="middle" font-size="15.5" font-weight="800" fill="#1B8A5A">10%</text>
          <text x="696" y="319" text-anchor="middle" font-size="15.5" font-weight="700" fill="#55524B">2022</text>

          <!-- 2026 -> 2027? -->
          <rect x="736" y="164" width="44" height="128" rx="7" fill="#FEF7E0" stroke="#C98A00" stroke-width="3" stroke-dasharray="6,4"/>
          <text x="758" y="236" text-anchor="middle" font-size="30" font-weight="900" fill="#C98A00">?</text>
          <text x="758" y="319" text-anchor="middle" font-size="16" font-weight="900" fill="#C98A00">2027?</text>
        </svg>

        <div style="background:#F2FAF6; border:2px solid #C3E6D5; border-radius:14px; padding:10px 16px; font-size:19.5px; line-height:1.4; font-weight:600; color:#1A1A1A;">
          <strong style="color:#1B8A5A;">為何常走多？</strong>選前政策不確定性壓抑估值 → 選後分裂國會鎖死極端政策 → 資金重回聯準會利率路徑與企業獲利基本面（華爾街預估 2027 S&amp;P 500 盈餘成長 ~+16%）。
        </div>
      </div>

      <!-- Right: Don't Blindly Trust Me! -->
      <div data-step="2" style="display:flex; flex-direction:column; gap:10px; min-height:0;">
        <div class="sb-card dark" style="padding:13px 18px; border-radius:20px; flex:0 0 auto; box-shadow:none;">
          <div style="font-size:23px; font-weight:900; color:#FDE047; margin-bottom:4px;">⚠️ 可期，但「別純信我！」</div>
          <div style="font-size:19.5px; color:#E5E7EB; font-weight:600; line-height:1.35;">
            剛復盤完自己看錯霖宏，最後這 3 把防身鑰匙比任何明牌都值錢：
          </div>
        </div>

        <div class="sb-kv yellow" style="margin:0; border:2.5px solid #F2D37D; border-radius:18px; padding:10px 16px; flex:1; display:flex; flex-direction:column; justify-content:center;">
          <div class="sb-kv-label" style="color:#8A5D00; font-size:20px;">① 19 戰 19 勝 ≠ 物理定律</div>
          <div class="sb-kv-text" style="font-size:19.5px; line-height:1.38;">
            19 次只是小樣本統計！通膨反撲、AI 資本支出轉折或地緣黑天鵝，隨時都能製造「第 20 次例外」。
          </div>
        </div>

        <div class="sb-kv" style="margin:0; background:#FFFFFF; border:2.5px solid #DCD8CE; border-radius:18px; padding:10px 16px; flex:1; display:flex; flex-direction:column; justify-content:center;">
          <div class="sb-kv-label" style="color:#1A1A1A; font-size:20px;">② 大盤好年 ≠ 隨便買都會賺</div>
          <div class="sb-kv-text" style="font-size:19.5px; line-height:1.38;">
            2026 年欣興大漲 +260%，同板塊霖宏卻從高點摔掉 68%——買錯產業位置與高 Beta，多頭年照樣虧大錢。
          </div>
        </div>

        <div class="sb-kv green" style="margin:0; border:2.5px solid #B4E2CB; border-radius:18px; padding:10px 16px; flex:1; display:flex; flex-direction:column; justify-content:center;">
          <div class="sb-kv-label" style="color:#1B8A5A; font-size:20px;">③ 獨立思考（Taste）才是護城河</div>
          <div class="sb-kv-text" style="font-size:19.5px; line-height:1.38;">
            連講台上的老師都會看錯！別盲信老師、外資或歷史口訣；用總經框架＋財報數據＋風險紀律做自己的判斷。
          </div>
        </div>
      </div>
    </div>

    <!-- Full-Course Finale Banner -->
    <div class="sb-takeaway green" data-step="2" style="margin-top:16px; padding:14px 26px; font-size:21.5px;">
      🎓 三節課總結：市場永遠獎勵「敬畏風險、看懂結構、獨立思考」的人——祝大家 2027 年，既保持樂觀，也保持清醒！
    </div>
  `,
});
