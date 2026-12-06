import { createBoardSlide } from '../../boardSlide.js';

export const slide04 = createBoardSlide({
  id: 'p1-slide-04',
  eyebrow: '03 美國現況',
  eyebrowClass: 'blue',
  title: '美國貧富差距現況：前 10% 掌握七成財富與九成股市',
  subtitle:
    '全球最大資本市場的財富金字塔更為陡峭，底層一半美國家庭幾乎與股市紅利絕緣。',
  source:
    '資料來源：Federal Reserve DFA (2024–2025)、Saez & Zucman、World Inequality Database (WID)',
  notes: {
    'step-0':
      '看完台灣，把鏡頭切到全球資本主義心臟——美國。你會發現兩國結構高度相似，但美國極端頂端更陡峭！',
    'step-1':
      '【左側美國五層結構】根據聯準會 DFA 與 Saez-Zucman / WID 最新統計：美國底層 50% 家庭合計僅佔約 2.3% 總財富（持有股票比例不到 2%，資產多為扣除房貸與學貸後的薄弱淨值）；前 10% 掌握高達 67%–70% 總財富，並獨佔全美近 88%–90% 股市資產！前 1% 握有 32%–34%，前 0.1% 達 15%–20%，最頂端 0.01% 億萬富豪階層就獨佔 9%–11%。',
    'step-2':
      '【右側台美橫向對比】把台美放一起看：兩國皆呈現底層 50% 只佔 2%–4%、頂端 10% 掌握逾 60%–70% 的共同規律；差異在於美國擁有全球最強股市與科技巨頭資本化機器，使 Top 0.01% 占比高達台灣的兩到三倍！',
  },
  bodyHtml: `
    <div class="sb-grid-2-wide">
      <div class="sb-card blue" data-step="1" style="justify-content:space-between;">
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
            <h3 style="color:var(--blue); margin:0;">🇺🇸 美國總財富五層集中度（Fed DFA / WID）</h3>
            <span class="sb-tag blue">2024–2025</span>
          </div>

          <table class="sb-table" style="font-size:21px;">
            <thead>
              <tr>
                <th style="width:22%; padding:11px 14px;">財富階層</th>
                <th style="width:20%; padding:11px 14px;">財富占比</th>
                <th style="width:26%; padding:11px 14px;">視覺比例</th>
                <th style="width:32%; padding:11px 14px;">核心資產特徵</th>
              </tr>
            </thead>
            <tbody>
              <tr style="background:var(--red-soft);">
                <td style="padding:11px 14px;"><strong style="color:var(--red);">Bottom 50%</strong></td>
                <td style="padding:11px 14px;"><strong style="color:var(--red);">~2.3%</strong></td>
                <td style="padding:11px 14px;">
                  <div class="sb-hbar-track" style="height:22px;">
                    <div class="sb-hbar-fill" style="width:4%; background:var(--red);"></div>
                  </div>
                </td>
                <td style="padding:11px 14px;">持股 &lt; 2%，多為房貸／學貸淨值</td>
              </tr>
              <tr style="background:var(--blue-soft);">
                <td style="padding:11px 14px;"><strong style="color:var(--blue);">Top 10%</strong></td>
                <td style="padding:11px 14px;"><strong style="color:var(--blue);">~67%–70%</strong></td>
                <td style="padding:11px 14px;">
                  <div class="sb-hbar-track" style="height:22px;">
                    <div class="sb-hbar-fill" style="width:94%; background:var(--blue);"></div>
                  </div>
                </td>
                <td style="padding:11px 14px;">掌握全美 <strong>88%–90%</strong> 股市資產</td>
              </tr>
              <tr>
                <td style="padding:11px 14px;"><strong>Top 1%</strong></td>
                <td style="padding:11px 14px;"><strong style="color:var(--yzu-blue);">~32%–34%</strong></td>
                <td style="padding:11px 14px;">
                  <div class="sb-hbar-track" style="height:22px;">
                    <div class="sb-hbar-fill" style="width:48%; background:var(--yzu-blue);"></div>
                  </div>
                </td>
                <td style="padding:11px 14px;">企業股權、私募與核心金融資產</td>
              </tr>
              <tr>
                <td style="padding:11px 14px;"><strong>Top 0.1%</strong></td>
                <td style="padding:11px 14px;"><strong style="color:var(--purple);">~15%–20%</strong></td>
                <td style="padding:11px 14px;">
                  <div class="sb-hbar-track" style="height:22px;">
                    <div class="sb-hbar-fill" style="width:26%; background:var(--purple);"></div>
                  </div>
                </td>
                <td style="padding:11px 14px;">超高資產家族與創辦人階層</td>
              </tr>
              <tr>
                <td style="padding:11px 14px;"><strong>Top 0.01%</strong></td>
                <td style="padding:11px 14px;"><strong style="color:var(--ink);">~9%–11%</strong></td>
                <td style="padding:11px 14px;">
                  <div class="sb-hbar-track" style="height:22px;">
                    <div class="sb-hbar-fill" style="width:15%; background:var(--ink);"></div>
                  </div>
                </td>
                <td style="padding:11px 14px;">億萬富豪極端頂端階層</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="sb-kv blue" style="margin:14px 0 0; border-left:5px solid var(--blue);">
          <div class="sb-kv-text">
            <strong>極端對比：</strong>美國最頂端 <strong>0.01%</strong>（約 1.3 萬戶）握有的財富（9%–11%），是底層 <strong>50%</strong>（約 6,600 萬戶）總和的四倍以上！
          </div>
        </div>
      </div>

      <div class="sb-card red" data-step="2" style="justify-content:space-between;">
        <h3 style="color:var(--red); margin-bottom:10px;">🌏 台美橫向對比亮點</h3>

        <div style="display:flex; flex-direction:column; gap:14px; flex:1; justify-content:center;">
          <div class="sb-kv red" style="margin:0; padding:16px 20px;">
            <div class="sb-kv-label" style="color:var(--red); font-size:22px;">底層 50%：兩國皆僅佔 2%–4%</div>
            <div class="sb-kv-text" style="font-size:22px;">
              🇹🇼 台灣 <strong>~4.3%</strong> vs. 🇺🇸 美國 <strong>~2.3%</strong><br />
              絕大多數受薪家庭以勞動薪資維生，幾乎缺乏能複利增值的資本存量。
            </div>
          </div>

          <div class="sb-kv blue" style="margin:0; padding:16px 20px;">
            <div class="sb-kv-label" style="color:var(--blue); font-size:22px;">頂端 10%：皆握逾 60%–70% 總財富</div>
            <div class="sb-kv-text" style="font-size:22px;">
              🇹🇼 台灣 <strong>~60.9%</strong> vs. 🇺🇸 美國 <strong>~67%–70%</strong><br />
              決定金融市場定價與高端消費動能的，都是這群少數高資產階層。
            </div>
          </div>

          <div class="sb-kv" style="margin:0; padding:16px 20px; border-left:5px solid var(--ink);">
            <div class="sb-kv-label" style="color:var(--ink); font-size:22px;">為何美國極端頂端（0.01%）更陡峭？</div>
            <div class="sb-kv-text" style="font-size:22px;">
              🇺🇸 <strong>9%–11%</strong> vs. 🇹🇼 <strong>~3.8%</strong>——全球科技巨頭與華爾街股權資本化，造就規模空前的超級富豪集中度。
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
});
