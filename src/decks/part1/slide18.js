import { createBoardSlide, IMG_BASE } from '../../boardSlide.js';

export const slide18 = createBoardSlide({
  id: 'p1-slide-18',
  eyebrow: '16 財富增速',
  eyebrowClass: 'yellow',
  title: '創業 vs. 資產傳承：誰累積財富更快？',
  subtitle:
    '守成複利靠時間慢慢翻倍，創業靠股權估值倍數爆發——拆解 Forbes 億萬富豪榜與川普雙軌案例。',
  source:
    '資料來源：Forbes World’s Billionaires List (2024–2025) & Forbes Self-Made Score 評分系統',
  notes: {
    'step-0':
      '討論完「守成 7~8%」與「進攻 Alpha」，大家一定好奇：在真實世界的最頂端，究竟是靠繼承傳承累積財富比較快，還是靠創業？',
    'step-1':
      '【左側 Forbes 億萬富豪實證】拆解 Forbes 全球億萬富豪榜的自力致富分數（Self-Made Score 1–10 分）：高達約 67% 是白手起家創業者（Score 6–10），只有約 33% 屬於繼承起家（Score 1–5）！背後的數學很清楚：守成複利一年 7~8%，要 10 年才翻 1 倍；但創業一旦成功，是把企業獲利乘上資本市場 20–40 倍本益比（PE Multiple）並透過 IPO 瞬間變現，數年就能創造數十倍跳躍。',
    'step-2':
      '【右側川普雙軌活教材】最精彩的混合雙軌案例正是 Donald Trump（唐納・川普），Forbes 給他的 Self-Made Score 是 4 / 10：他一方面擁有父親 Fred Trump 留下的紐約地產帝國與早期資金信用擔保（傳承底氣），另一方面大舉進軍曼哈頓高槓桿地產開發、全球品牌授權、實境秀媒體到 DJT 上市股權放大（創業倍數）——看懂川普，就看懂「傳承底盤 × 創業倍數」的複合引擎！',
  },
  bodyHtml: `
    <div class="sb-grid-2">
      <div class="sb-card blue" data-step="1" style="justify-content:space-between;">
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <h3 style="color:var(--blue); margin:0; font-size:27px;">📊 Forbes 全球億萬富豪榜拆解</h3>
            <span class="sb-tag blue">Self-Made Score</span>
          </div>

          <div style="margin-bottom:14px;">
            <div style="display:flex; justify-content:space-between; font-size:22px; font-weight:900; margin-bottom:8px;">
              <span style="color:var(--green);">🚀 白手起家創業（Score 6–10）：~67%</span>
              <span style="color:#8A5D00;">🏛️ 繼承起家（Score 1–5）：~33%</span>
            </div>
            <div style="display:flex; height:48px; border-radius:14px; overflow:hidden; border:3px solid var(--ink); font-size:22px; font-weight:900;">
              <div style="width:67%; background:var(--green); color:#FFFFFF; display:flex; align-items:center; justify-content:center;">
                ~67% 創業股權爆發
              </div>
              <div style="width:33%; background:var(--yzu-yellow); color:var(--ink); display:flex; align-items:center; justify-content:center; border-left:3px solid var(--ink);">
                ~33% 繼承
              </div>
            </div>
          </div>

          <div class="sb-kv blue" style="margin-bottom:12px; border-left:5px solid var(--blue); padding:14px 18px;">
            <div class="sb-kv-label" style="color:var(--blue); font-size:21.5px;">🐢 被動資產傳承（守成複利 7% ~ 8% / 年）</div>
            <div class="sb-kv-text" style="font-size:21.5px;">
              依 72 法則約 <strong>10 年翻 1 倍</strong>；極度穩健抗通膨，但受限於複利斜率，難以在短時間內實現跨階層爆發。
            </div>
          </div>

          <div class="sb-kv green" style="margin:0; border-left:5px solid var(--green); padding:14px 18px;">
            <div class="sb-kv-label" style="color:var(--green); font-size:21.5px;">🚀 主動創業股權（估值倍數 × 上市流動性）</div>
            <div class="sb-kv-text" style="font-size:21.5px;">
              透過技術與商業模式把獲利乘上資本市場 <strong>20–40 倍本益比</strong>，數年內創造數十倍財富躍遷——這正是創業遠快於傳承的數學真相！
            </div>
          </div>
        </div>
      </div>

      <div class="sb-card yellow" data-step="2" style="justify-content:space-between;">
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <h3 style="color:#8A5D00; margin:0; font-size:27px;">⚖️ 混合雙軌活教材：唐納・川普</h3>
            <span class="sb-stat-pill yellow" style="border:2.5px solid #8A5D00;">Forbes Score：4 / 10</span>
          </div>

          <div class="sb-portrait yellow" style="margin-bottom:14px; padding:12px 18px;">
            <img src="${IMG_BASE}/people/donald-trump.jpg" alt="Donald Trump" />
            <div>
              <div class="sb-portrait-name">Donald Trump（唐納・川普）</div>
              <div class="sb-portrait-desc">
                同時具備「家族資產傳承底盤」與「創業高槓桿品牌變現」的經典雙軌案例。
              </div>
            </div>
          </div>

          <div class="sb-kv" style="margin-bottom:12px; border-left:5px solid #8A5D00; padding:13px 18px;">
            <div class="sb-kv-label" style="color:#8A5D00; font-size:21.5px;">① 家族傳承底盤（Inherited Base）</div>
            <div class="sb-kv-text" style="font-size:21.5px;">
              承接父親 Fred Trump 紐約地產帝國、早期信用擔保與資金借貸，提供敢於承擔風險的初始資本底氣。
            </div>
          </div>

          <div class="sb-kv green" style="margin:0; border-left:5px solid var(--green); padding:13px 18px;">
            <div class="sb-kv-label" style="color:var(--green); font-size:21.5px;">② 創業槓桿與個人品牌擴張（Multiplier）</div>
            <div class="sb-kv-text" style="font-size:21.5px;">
              切入曼哈頓高槓桿地產開發、全球商標授權、媒體節目到 <strong>DJT 上市股權</strong>——完美展現「<strong>傳承給底氣 × 創業給倍數</strong>」。
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
});
