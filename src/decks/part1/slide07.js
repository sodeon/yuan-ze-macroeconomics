import { createBoardSlide } from '../../boardSlide.js';

export const slide07 = createBoardSlide({
  id: 'p1-slide-07',
  eyebrow: '06 貨幣實證',
  eyebrowClass: 'blue',
  title: '底層機制實證：美國 M2 貨幣供給 vs. S&P 500 長期走勢',
  subtitle:
    '1980 至 2026 年，美元 M2 擴張近 15 倍、S&P 500 飆漲逾 50 倍——抱現金與抱資產的命運徹底分岔。',
  source:
    '資料來源：Federal Reserve Economic Data (FRED M2SL)、S&P Dow Jones Indices（1980–2026）',
  notes: {
    'step-0':
      '剛才講完坎蒂隆效應的理論管線，這頁直接拿近半個世紀最硬的美國實證數據，讓大家親眼看見貨幣擴張與資產價格的驚人連動。',
    'step-1':
      '【雙軸走勢圖】藍線是美國 FRED M2 廣義貨幣供給：從 1980 年的 1.6 兆美元，一路印到 2008 年 8.2 兆、2019 年 15.4 兆、2022 年 21.3 兆、2026 年突破 23.4 兆美元（擴張約 14.6 倍）！再看綠線 S&P 500 指數：從 1980 年 136 點一路奔向 2026 年 7,200 點以上，暴漲超過 50 倍！',
    'step-2':
      '【兩張對比卡】這張圖直接宣告「抱現金」的宿命：貨幣供給長期膨脹必然稀釋現金購買力；而資金依照 Cantillon Effect 優先流入企業與股市，讓持有優質股權與資產的頂端階層享受超過 50 倍的複利放大。',
  },
  bodyHtml: `
    <div class="sb-card" data-step="1" style="padding:18px 24px; margin-bottom:18px; flex:1.35; justify-content:space-between;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
        <h3 style="margin:0; font-size:26px;">📊 1980–2026 美國 M2 貨幣供給（兆美元）與 S&amp;P 500 指數雙軸對照</h3>
        <div style="display:flex; gap:14px; align-items:center;">
          <span class="sb-tag blue">━ FRED M2（左軸：~14.6x）</span>
          <span class="sb-tag green">━ S&amp;P 500（右軸：&gt;50x）</span>
        </div>
      </div>

      <svg viewBox="0 0 1560 326" style="width:100%; height:auto; display:block;">
        <!-- Horizontal grid lines -->
        <line x1="110" y1="274" x2="1450" y2="274" stroke="#1A1A1A" stroke-width="3.5" stroke-linecap="round" />
        <line x1="110" y1="216" x2="1450" y2="216" stroke="#E5E1D8" stroke-width="1.5" stroke-dasharray="6 6" />
        <line x1="110" y1="158" x2="1450" y2="158" stroke="#E5E1D8" stroke-width="1.5" stroke-dasharray="6 6" />
        <line x1="110" y1="100" x2="1450" y2="100" stroke="#E5E1D8" stroke-width="1.5" stroke-dasharray="6 6" />
        <line x1="110" y1="44" x2="1450" y2="44" stroke="#E5E1D8" stroke-width="1.5" stroke-dasharray="6 6" />

        <!-- Left Y-axis (M2 Blue) -->
        <line x1="110" y1="40" x2="110" y2="274" stroke="#1E64D8" stroke-width="3" />
        <text x="98" y="279" text-anchor="end" font-size="18" font-weight="800" fill="#1E64D8">$0T</text>
        <text x="98" y="221" text-anchor="end" font-size="18" font-weight="800" fill="#1E64D8">$7T</text>
        <text x="98" y="163" text-anchor="end" font-size="18" font-weight="800" fill="#1E64D8">$14T</text>
        <text x="98" y="105" text-anchor="end" font-size="18" font-weight="800" fill="#1E64D8">$21T</text>
        <text x="98" y="49" text-anchor="end" font-size="18" font-weight="800" fill="#1E64D8">$28T</text>
        <text x="110" y="24" text-anchor="middle" font-size="18" font-weight="900" fill="#1E64D8">M2（兆美元）</text>

        <!-- Right Y-axis (S&P 500 Green) -->
        <line x1="1450" y1="40" x2="1450" y2="274" stroke="#1B8A5A" stroke-width="3" />
        <text x="1462" y="279" text-anchor="start" font-size="18" font-weight="800" fill="#1B8A5A">0</text>
        <text x="1462" y="221" text-anchor="start" font-size="18" font-weight="800" fill="#1B8A5A">1,875</text>
        <text x="1462" y="163" text-anchor="start" font-size="18" font-weight="800" fill="#1B8A5A">3,750</text>
        <text x="1462" y="105" text-anchor="start" font-size="18" font-weight="800" fill="#1B8A5A">5,625</text>
        <text x="1462" y="49" text-anchor="start" font-size="18" font-weight="800" fill="#1B8A5A">7,500</text>
        <text x="1450" y="24" text-anchor="middle" font-size="18" font-weight="900" fill="#1B8A5A">S&amp;P 500</text>

        <!-- Area under S&P 500 -->
        <polygon points="110,274 110,270 301,264 493,234 684,246 876,175 1067,156 1259,93 1450,53 1450,274" fill="rgba(27,138,90,0.10)" />

        <!-- M2 Series (Blue, max $28T) -->
        <path
          d="M 110 261 L 301 247 L 493 234 L 684 207 L 876 148 L 1067 99 L 1259 91 L 1450 82"
          data-draw="1"
          fill="none"
          stroke="#1E64D8"
          stroke-width="5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />

        <!-- S&P 500 Series (Green, max 7500) -->
        <path
          d="M 110 270 L 301 264 L 493 234 L 684 246 L 876 175 L 1067 156 L 1259 93 L 1450 53"
          data-draw="1"
          fill="none"
          stroke="#1B8A5A"
          stroke-width="5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />

        <!-- M2 Dots & Labels (Blue) -->
        <circle cx="110" cy="261" r="6.5" fill="#1E64D8" stroke="#FFFFFF" stroke-width="2.5" />
        <text x="146" y="242" text-anchor="middle" font-size="19" font-weight="800" fill="#1E64D8">$1.6T</text>

        <circle cx="301" cy="247" r="6.5" fill="#1E64D8" stroke="#FFFFFF" stroke-width="2.5" />
        <text x="301" y="230" text-anchor="middle" font-size="19" font-weight="800" fill="#1E64D8">$3.3T</text>

        <circle cx="493" cy="234" r="6.5" fill="#1E64D8" stroke="#FFFFFF" stroke-width="2.5" />
        <text x="493" y="214" text-anchor="middle" font-size="19" font-weight="800" fill="#1E64D8">$4.9T</text>

        <circle cx="684" cy="207" r="6.5" fill="#1E64D8" stroke="#FFFFFF" stroke-width="2.5" />
        <text x="684" y="188" text-anchor="middle" font-size="19" font-weight="800" fill="#1E64D8">$8.2T</text>

        <circle cx="876" cy="148" r="7" fill="#1E64D8" stroke="#FFFFFF" stroke-width="2.5" />
        <text x="876" y="128" text-anchor="middle" font-size="20" font-weight="800" fill="#1E64D8">$15.4T</text>

        <circle cx="1067" cy="99" r="7" fill="#1E64D8" stroke="#FFFFFF" stroke-width="2.5" />
        <text x="1067" y="79" text-anchor="middle" font-size="20" font-weight="900" fill="#1E64D8">$21.3T</text>

        <circle cx="1259" cy="91" r="7" fill="#1E64D8" stroke="#FFFFFF" stroke-width="2.5" />
        <text x="1259" y="71" text-anchor="middle" font-size="20" font-weight="900" fill="#1E64D8">$22.3T</text>

        <circle cx="1450" cy="82" r="8.5" fill="#1E64D8" stroke="#FFFFFF" stroke-width="3" />
        <text x="1408" y="114" text-anchor="middle" font-size="21" font-weight="900" fill="#1E64D8">$23.4T</text>

        <!-- S&P 500 Dots & Labels (Green) -->
        <circle cx="110" cy="270" r="6.5" fill="#1B8A5A" stroke="#FFFFFF" stroke-width="2.5" />
        <text x="172" y="294" text-anchor="middle" font-size="18.5" font-weight="800" fill="#1B8A5A">S&amp;P 136</text>

        <circle cx="301" cy="264" r="6.5" fill="#1B8A5A" stroke="#FFFFFF" stroke-width="2.5" />
        <text x="364" y="294" text-anchor="middle" font-size="18.5" font-weight="800" fill="#1B8A5A">330</text>

        <circle cx="493" cy="234" r="6.5" fill="#1B8A5A" stroke="#FFFFFF" stroke-width="2.5" />
        <text x="518" y="262" text-anchor="middle" font-size="19" font-weight="800" fill="#1B8A5A">1,320</text>

        <circle cx="684" cy="246" r="6.5" fill="#1B8A5A" stroke="#FFFFFF" stroke-width="2.5" />
        <text x="720" y="266" text-anchor="middle" font-size="19" font-weight="800" fill="#1B8A5A">903</text>

        <circle cx="876" cy="175" r="7" fill="#1B8A5A" stroke="#FFFFFF" stroke-width="2.5" />
        <text x="876" y="206" text-anchor="middle" font-size="20" font-weight="800" fill="#1B8A5A">3,231</text>

        <circle cx="1067" cy="156" r="7" fill="#1B8A5A" stroke="#FFFFFF" stroke-width="2.5" />
        <text x="1067" y="186" text-anchor="middle" font-size="20" font-weight="800" fill="#1B8A5A">3,840</text>

        <circle cx="1259" cy="93" r="7.5" fill="#1B8A5A" stroke="#FFFFFF" stroke-width="2.5" />
        <text x="1259" y="126" text-anchor="middle" font-size="20" font-weight="900" fill="#1B8A5A">5,900</text>

        <circle cx="1450" cy="53" r="9" fill="#1B8A5A" stroke="#FFFFFF" stroke-width="3" />
        <text x="1400" y="42" text-anchor="middle" font-size="22" font-weight="900" fill="#1B8A5A">7,200+</text>

        <!-- X-axis Year Labels -->
        <text x="110" y="308" text-anchor="middle" font-size="20" font-weight="700" fill="#66635C">1980</text>
        <text x="301" y="308" text-anchor="middle" font-size="20" font-weight="700" fill="#66635C">1990</text>
        <text x="493" y="308" text-anchor="middle" font-size="20" font-weight="700" fill="#66635C">2000</text>
        <text x="684" y="308" text-anchor="middle" font-size="20" font-weight="700" fill="#66635C">2008</text>
        <text x="876" y="308" text-anchor="middle" font-size="20" font-weight="700" fill="#66635C">2019</text>
        <text x="1067" y="308" text-anchor="middle" font-size="20" font-weight="700" fill="#66635C">2022</text>
        <text x="1259" y="308" text-anchor="middle" font-size="20" font-weight="800" fill="#1A1A1A">2025</text>
        <text x="1450" y="308" text-anchor="middle" font-size="20" font-weight="900" fill="#1A1A1A">2026</text>
      </svg>
    </div>

    <div class="sb-grid-2" data-step="2" style="flex:0.65;">
      <div class="sb-card red" style="padding:18px 24px; justify-content:center;">
        <h3 style="color:var(--red); font-size:26px; margin-bottom:8px;">💸 為什麼「抱現金」必然輸給貨幣擴張？</h3>
        <p style="font-size:22px; line-height:1.48;">
          46 年來美元 M2 膨脹近 <strong>14.6 倍</strong>（2020–2022 單次疫情即激增逾 6 兆美元）。只把錢鎖在現金與定存，購買力必然持續被貨幣供給稀釋。
        </p>
      </div>

      <div class="sb-card green" style="padding:18px 24px; justify-content:center;">
        <h3 style="color:var(--green); font-size:26px; margin-bottom:8px;">🚀 資產持有者享受 Cantillon Effect 複利放大</h3>
        <p style="font-size:22px; line-height:1.48;">
          新增貨幣優先流進企業盈利與股市估值，帶動 S&amp;P 500 飆漲逾 <strong>50 倍</strong>——這正是頂端 10% 持有近九成美股，財富差距持續擴張的實證證據。
        </p>
      </div>
    </div>
  `,
});
