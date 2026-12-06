import { IMG_BASE, createBoardSlide } from '../../boardSlide.js';

export const slide07 = createBoardSlide({
  id: 'pt-slide-07',
  title: '為什麼 2026 的資本更像 AK？從 r > g 到 AI 算力飛輪',
  eyebrow: '07 AK 模型（2/2）· 當代三線實證',
  eyebrowClass: 'purple',
  badgeRight: '📌 橫跨 Part 1 / Part 2 / Part 3',
  time: '2.5 min',
  subtitle: '當「資本 K」從生鏽機器升級為「算力 ＋ 資料 ＋ 軟體 ＋ 頂級人才」，贏家通吃成為數學必然',
  source: '整合連結：Part 1（Piketty r > g）、Part 2（AI 算力飛輪）、Part 3（Ibiden / 欣興 vs. 霖宏）',
  notes: {
    'step-0':
      '以前同學讀 AK 模型會懷疑：「怎麼可能有不會報酬遞減的資本？」2026 年的真實世界給了三個最鮮明的案例！',
    'step-1':
      '只要把 K 廣義定義為「實體算力＋演算法＋專有資料＋頂級人力資本」，它就會出現自我強化的飛輪效應——完美串起我們三節課的 Part 1 貧富差距 r > g、Part 2 AI 巨頭算力飛輪與 Part 3 欣興對決霖宏！',
    'step-2':
      '看皮凱提實證百年財富史、看黃仁勳用 CUDA＋GPU 把半導體變成規模報酬遞增的 AI 工廠——這三個看似無關的故事，在總經底層其實是同一條數學式：Y = AK！',
  },
  bodyHtml: `
    <div class="sb-grid-3" style="margin-bottom:18px; flex:1; min-height:0;">
      <div class="sb-card red" data-step="1" style="justify-content:space-between; padding:22px 24px;">
        <div>
          <span class="sb-tag red" style="margin-bottom:12px;">對應 Part 1 · 高資產與貧富差距</span>
          <h3 style="font-size:26px;">Piketty 鐵律：r &gt; g</h3>
          <p style="font-size:21px; margin-top:8px;">
            當頂級金融資本能配置全球科技龍頭與私募股權，資本報酬率 <b>r</b> 不會因部位變大而遞減，長期高於薪資成長 <b>g</b>。
          </p>
        </div>
        <div class="sb-kv red" style="margin:14px 0 0;">
          <div class="sb-kv-text" style="font-size:19.5px;"><b>台灣 66.9 倍財富差</b>與 <b>Yale Top 1%</b>，正是 AK 不收斂邏輯的真實寫照。</div>
        </div>
      </div>

      <div class="sb-card purple" data-step="1" style="justify-content:space-between; padding:22px 24px;">
        <div>
          <span class="sb-tag purple" style="margin-bottom:12px;">對應 Part 2 · AI 科技平台</span>
          <h3 style="font-size:26px;">算力 × 資料自我飛輪</h3>
          <p style="font-size:21px; margin-top:8px;">
            GPU 叢集越大 → 模型越強 → 吸乾全球企業與開發者資料 → 現金流再投入下一代算力，<b>邊際複製成本趨近於零</b>！
          </p>
        </div>
        <div class="sb-kv purple" style="margin:14px 0 0;">
          <div class="sb-kv-text" style="font-size:19.5px;"><b>NVIDIA / Palantir / AppLovin</b> 展現 sA 遠大於折舊的指數起飛。</div>
        </div>
      </div>

      <div class="sb-card blue" data-step="1" style="justify-content:space-between; padding:22px 24px;">
        <div>
          <span class="sb-tag blue" style="margin-bottom:12px;">對應 Part 3 · 台股 PCB 實戰</span>
          <h3 style="font-size:26px;">龍頭 AK vs. 二線 Solow</h3>
          <p style="font-size:21px; margin-top:8px;">
            <b>日本 Ibiden、台灣欣興</b>靠先進封裝載板認證與規模壁壘，毛利率逼近 <b>30%</b>、越做越賺。
          </p>
        </div>
        <div class="sb-kv blue" style="margin:14px 0 0;">
          <div class="sb-kv-text" style="font-size:19.5px;">反觀中下層 <b>霖宏（5464）</b>無定價權，毛利僅 3~8%，深陷傳統報酬遞減。</div>
        </div>
      </div>
    </div>

    <div class="sb-grid-2" data-step="2" style="flex:0 0 auto;">
      <div class="sb-portrait red" style="padding:14px 20px;">
        <img src="${IMG_BASE}/people/thomas-piketty.jpg" alt="Thomas Piketty" />
        <div>
          <div class="sb-portrait-name">Thomas Piketty（皮凱提）｜《21 世紀資本論》</div>
          <div class="sb-portrait-desc">實證百年財富史：當資本報酬不遞減（r &gt; g），財富集中將自我強化，不會自動收斂。</div>
        </div>
      </div>
      <div class="sb-portrait purple" style="padding:14px 20px;">
        <img src="${IMG_BASE}/people/jensen-huang.jpg" alt="Jensen Huang" />
        <div>
          <div class="sb-portrait-name">Jensen Huang（黃仁勳）｜NVIDIA 執行長</div>
          <div class="sb-portrait-desc">硬體算力＋CUDA 軟體生態結合成「廣義資本 K」，把半導體變成規模報酬遞增的 AI 工廠。</div>
        </div>
      </div>
    </div>
  `,
});
