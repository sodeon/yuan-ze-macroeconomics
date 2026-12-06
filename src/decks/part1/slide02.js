import { createBoardSlide, IMG_BASE } from '../../boardSlide.js';

export const slide02 = createBoardSlide({
  id: 'p1-slide-02',
  eyebrow: '01 總經起點',
  eyebrowClass: 'red',
  time: '5 min',
  title: '起點：美台貧富差距——從 66.9 倍到耶魯「Top 1% 真相」',
  subtitle:
    '先區分總經第一課「流量（所得）」vs.「存量（財富）」，再看財富集中如何直接映射到下一代的菁英起跑線。',
  source:
    '資料來源：主計總處《家庭財富分配統計》、Fed DFA、Raj Chetty et al. (2017) Opportunity Insights / NYT',
  notes: {
    'step-0':
      '很多大二生以為「有錢就是年薪高」，其實總經第一課要分清楚「流量（年所得）」和「存量（累積財富）」的天壤之別。',
    'step-1':
      '【左側硬數據】台灣主計總處統計：年所得差距僅 6.1 倍，但前 20% 家庭平均淨資產 5,133 萬 vs 後 20% 僅 77 萬，差距高達 66.9 倍（30 年前僅 16.8 倍）！美國 Fed 數據更誇張：Top 10% 掌握約 67%~70% 總財富（Top 1% 獨佔逾 30%），底層 50% 合計僅 2.5%。【右側 Yale】在耶魯大學，來自全美前 1% 富豪家庭的學生（18.7%），比整個中下層 60% 家庭學生總和（16.3%）還要多！',
    'step-2':
      '【Raj Chetty 實證與原 Ch10 銜接】哈佛經濟學家 Raj Chetty 串聯全美報稅與大學入學紀錄發現全美 38 所頂尖名校皆如此。對照原 Ch10.3.1 人力資本 H 與 10.2.3 不收斂：頂端資本會直接轉化為頂級教育與人脈，使跨代差距更難自動收斂。',
  },
  bodyHtml: `
    <div class="sb-grid-2">
      <div class="sb-card red" data-step="1" style="justify-content:space-between;">
        <div>
          <h3 style="color:var(--red);">📊 美台財富差距硬數據（存量 ≫ 流量）</h3>
          <div class="sb-kv red" style="display:flex; justify-content:space-between; align-items:center; gap:16px; padding:18px 22px; margin-bottom:20px;">
            <div>
              <div class="sb-kv-label" style="color:var(--red); font-size:21px;">🇹🇼 台灣家庭財富差距（主計總處）</div>
              <div class="sb-kv-text" style="font-size:20px;">
                前 20%（<strong>5,133 萬</strong>）vs. 後 20%（<strong>77 萬</strong>）<br />
                30 年前僅 <strong>16.8 倍</strong>；同年「年所得」差距僅 <strong>6.1 倍</strong>
              </div>
            </div>
            <div class="sb-big-num" style="color:var(--red); flex-shrink:0;">66.9倍</div>
          </div>

          <div style="font-size:22px; font-weight:900; margin-bottom:14px; color:var(--ink);">
            🇺🇸 美國家庭財富占比（聯準會 Fed DFA）
          </div>

          <div class="sb-hbar-row">
            <div class="sb-hbar-head">
              <span>Top 10% 家庭（其中 Top 1% 獨佔逾 30%）</span>
              <span style="color:var(--blue);">~67%–70%</span>
            </div>
            <div class="sb-hbar-track">
              <div class="sb-hbar-fill" style="width:70%; background:var(--blue);"></div>
            </div>
          </div>

          <div class="sb-hbar-row" style="margin-bottom:0;">
            <div class="sb-hbar-head">
              <span>Bottom 50% 家庭（底層一半美國人合計）</span>
              <span style="color:var(--red);">~2.5%</span>
            </div>
            <div class="sb-hbar-track">
              <div class="sb-hbar-fill" style="width:4%; background:var(--red);"></div>
            </div>
          </div>
        </div>

        <div class="sb-kv" style="margin:14px 0 0; border-left:5px solid var(--ink);">
          <div class="sb-kv-text" style="font-size:19.5px;">
            <strong>關鍵洞見：</strong>薪資差距看得出輪廓，但真正拉開階級距離的是<strong>長期複利滾出的資產存量</strong>。
          </div>
        </div>
      </div>

      <div class="sb-card blue" data-step="1" style="justify-content:space-between;">
        <div>
          <div style="display:flex; gap:18px; align-items:center; margin-bottom:16px;">
            <div style="position:relative; flex-shrink:0;">
              <img
                src="${IMG_BASE}/yale-campus.jpg"
                alt="Yale University Old Campus"
                style="width:200px; height:124px; object-fit:cover; border-radius:16px; border:3px solid var(--border); display:block;"
              />
              <img
                src="${IMG_BASE}/yale-shield.jpg"
                alt="Yale Shield"
                style="position:absolute; right:-10px; bottom:-10px; width:44px; height:44px; object-fit:contain; background:#FFFFFF; border-radius:10px; padding:4px; border:2px solid var(--yzu-blue); box-shadow:0 4px 10px rgba(0,0,0,0.12);"
              />
            </div>
            <div>
              <h3 style="color:var(--blue); margin-bottom:6px;">🎓 耶魯大學（Yale）震撼實證</h3>
              <div style="font-size:21px; font-weight:800; line-height:1.38; color:var(--ink);">
                <span style="color:var(--red);">Top 1%</span> 家庭學生人數 ＞ 整個 <span style="color:var(--muted);">Bottom 60%</span><br />
                <span style="font-size:18px; color:var(--muted); font-weight:700;">（當然更遠高於 Bottom 50%！全美 38 所頂尖名校皆如此）</span>
              </div>
            </div>
          </div>

          <div style="background:var(--bg-paper); border:2.5px solid var(--border); border-radius:18px; padding:18px 20px; margin-bottom:14px;">
            <div class="sb-hbar-row" style="margin-bottom:14px;">
              <div class="sb-hbar-head" style="font-size:20px;">
                <span style="color:var(--red);">來自 Top 1% 富豪家庭（年收 &gt; 63 萬美元）</span>
                <span style="color:var(--red); font-size:24px;">18.7%</span>
              </div>
              <div class="sb-hbar-track" style="height:26px;">
                <div class="sb-hbar-fill" style="width:78%; background:var(--red);"></div>
              </div>
            </div>

            <div class="sb-hbar-row" style="margin-bottom:10px;">
              <div class="sb-hbar-head" style="font-size:20px;">
                <span style="color:var(--muted);">來自 Bottom 60% 家庭（年收 &lt; 6.5 萬美元）</span>
                <span style="color:var(--ink); font-size:24px;">16.3%</span>
              </div>
              <div class="sb-hbar-track" style="height:26px;">
                <div class="sb-hbar-fill" style="width:68%; background:#8C8880;"></div>
              </div>
            </div>

            <div style="font-size:17px; color:var(--muted); font-weight:700;">
              僅佔人口 1% 的家庭，卻佔耶魯將近 1/5 席次，人數勝過佔六成人口的家庭總和。
            </div>
          </div>
        </div>

        <div class="sb-portrait" data-step="2">
          <img src="${IMG_BASE}/people/raj-chetty.jpg" alt="Raj Chetty" />
          <div>
            <div class="sb-portrait-name">Raj Chetty（哈佛經濟學家｜Opportunity Insights）</div>
            <div class="sb-portrait-desc">
              <em>Mobility Report Cards (2017)</em>：串聯全美報稅與大學入學紀錄，揭示財富差距直接複製為下一代教育與人脈起跑線。
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
});
