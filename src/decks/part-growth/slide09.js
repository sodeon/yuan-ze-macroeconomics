import { IMG_BASE, createBoardSlide } from '../../boardSlide.js';

export const slide09 = createBoardSlide({
  id: 'pt-slide-09',
  title: 'Romer 內生研發模型：AI 如何把「外生 A」變自我加速引擎？',
  eyebrow: '09 知識經濟（2/2）· 課本 10.3.2 Romer R&D',
  eyebrowClass: 'green',
  badgeRight: '📌 建議嵌入 Part 2 自動化科研 / 少子化',
  time: '3 min',
  subtitle: '想法具「非敵對性」＋「知識外溢」——當 AI 加入研發團隊，正式打破少子化的人口限制！',
  source: '對齊課本 Ch10.3.2（Slides 40–42）：邊做邊學、知識外溢、專利保護與 Romer R&D 平衡成長三引擎',
  notes: {
    'step-0':
      '2018 諾貝爾經濟學獎得主 Paul Romer 完成了這場 80 年接力賽的最後一棒！',
    'step-1':
      '他指出「想法（Ideas）」跟「實體機器」本質不同：一顆 GPU 同時只能給一個人用，但一份論文、一套 AI 演算法可以讓全球 80 億人同時用（非敵對性），還會產生知識外溢與總體規模報酬遞增！',
    'step-2':
      '看課本的 Romer 成長公式 gA = θ · γ · N：過去大家擔心台灣少子化（N 縮小）會拖垮創新，但 2026 的 AI 自動化科研（如 Jeff Dean 談的 Discovery Loop 與 Isomorphic Labs）正把研發人力 γ 與效率 θ 放大百倍，這正是 Part 2 探討 AI 新 Frontier 最深的總經底座！',
  },
  bodyHtml: `
    <div class="sb-grid-2-left" style="align-items:stretch;">
      <div data-step="1" style="display:flex; flex-direction:column; gap:15px; min-height:0;">
        <div class="sb-formula green" style="font-size:31px;">
          g<sub>A</sub> = θ · γ · N
          <div class="sb-formula-sub">技術成長率 ＝ 研發效率 θ × 研發人才比率 γ × 人口/市場規模 N</div>
        </div>

        <div class="sb-card soft" style="background:#FFFFFF; flex:1; justify-content:center; padding:18px 24px;">
          <h3 style="font-size:24.5px; color:var(--green); margin-bottom:10px;">🧠 知識的三大超能力（課本 10.3.2）</h3>
          <ul style="gap:10px;">
            <li style="font-size:20.5px;"><b>非敵對性（Non-rival）</b>：一顆晶片同時只能給一家用；但一套演算法可讓全人類同時複製使用！</li>
            <li style="font-size:20.5px;"><b>邊做邊學與知識外溢</b>：個別廠商看來規模報酬固定，但全社會疊加出<b>總體規模報酬遞增</b>。</li>
            <li style="font-size:20.5px;"><b>政府政策（專利／租稅／研發）</b>：同時具備「水準效果」與「永久成長率效果」！</li>
          </ul>
        </div>

        <div class="sb-portrait green" style="padding:12px 18px;">
          <img src="${IMG_BASE}/people/paul-romer.jpg" alt="Paul Romer" />
          <div>
            <div class="sb-portrait-name">Paul Romer（羅默）｜2018 諾貝爾經濟學獎</div>
            <div class="sb-portrait-desc">內生成長理論奠基人：將技術進步 A 內生化為理性 R&amp;D 與專利誘因的產物。</div>
          </div>
        </div>
      </div>

      <div data-step="2" style="display:flex; flex-direction:column; gap:15px; min-height:0;">
        <div class="sb-card green" style="flex:1; justify-content:center; gap:14px; padding:20px 24px;">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <h3 style="margin:0; font-size:25.5px; color:var(--green);">🚀 課本 Romer 三引擎 × 2026 AI 破局</h3>
            <span class="sb-tag red">打開 Solow 黑盒子！</span>
          </div>

          <div style="display:flex; flex-direction:column; gap:13px;">
            <div class="sb-kv green" style="margin:0;">
              <div class="sb-kv-label" style="color:var(--green);">① 研發勞動比率（γ）→ AI 代理人軍隊（/swarm）</div>
              <div class="sb-kv-text">過去受限於頂尖博士人數；2026 起 1 位科學家可指揮 24 小時 AI 研發代理群，等於把有效 γ 倍增！</div>
            </div>
            <div class="sb-kv blue" style="margin:0;">
              <div class="sb-kv-label" style="color:var(--blue);">② 研發生產效率（θ）→ 自動化科研閉環</div>
              <div class="sb-kv-text">從 AlphaFold 到 Isomorphic Labs，AI 把原本 10 年的新藥／材料試錯壓縮成數週，θ 指數躍升！</div>
            </div>
            <div class="sb-kv yellow" style="margin:0;">
              <div class="sb-kv-label" style="color:var(--yellow);">③ 總人口規模（N）→ 破解台灣少子化魔咒</div>
              <div class="sb-kv-text">少子化讓台灣實體人口 N 下滑；但唯有透過 <b>AI 放大 γ × θ</b> 並輸出全球市場，才能穩住 g<sub>A</sub> 成長！</div>
            </div>
          </div>
        </div>

        <div class="sb-portrait blue" style="padding:12px 18px;">
          <img src="${IMG_BASE}/people/jeff-dean.jpg" alt="Jeff Dean" />
          <div>
            <div class="sb-portrait-name">Jeff Dean｜Google 首席科學家・自動化科研先驅</div>
            <div class="sb-portrait-desc">「當 AI 開始設計更好的 AI 晶片與演算法，技術進步率 g<sub>A</sub> 本身將進入自我加速閉環！」</div>
          </div>
        </div>
      </div>
    </div>
  `,
});
