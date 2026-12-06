import { IMG_BASE, createBoardSlide } from '../../boardSlide.js';

export const slide08 = createBoardSlide({
  id: 'p2-slide-08',
  eyebrow: '08 Part B · 經濟史對照',
  eyebrowClass: 'blue',
  time: '2.5 min',
  title: '總經經典問題：AI 會像「ATM 機」，還是「汽車取代馬車夫」？',
  subtitle: '技術進步未必必然減少總就業，關鍵在於它是否擴大了整體經濟的餅',
  source: '理論對接原 Ch10.3.1：Solow 中性技術（資本替代）vs. Harrod 中性技術（勞動擴增）',
  notes:
    '經濟史給過我們兩種截然不同的劇本。ATM 出現後銀行櫃員沒有消失，因為開分行成本降低、銀行把人力轉向更高附加價值的理財服務；但汽車出現後，馬車夫確實永久退出歷史。接下來我們從 1980 年起看台灣金融業橫跨 45 年的真實數據。',
  bodyHtml: `
    <div class="sb-grid-2" data-step="1" style="flex:1; margin-bottom:22px; min-height:0;">
      <div class="sb-card green" style="justify-content:center;">
        <div class="sb-tag green" style="align-self:flex-start; margin-bottom:12px;">劇本 A｜需求擴大・職務轉型</div>
        <h3 style="margin-bottom:14px;">ATM 提款機的經驗（美 1970s／台 1985 起）</h3>
        <ul style="gap:12px;">
          <li>單一分行所需現金櫃員減少，降低了設立分行的成本</li>
          <li>銀行擴展服務據點，並將人力轉向理財規劃與企業金融</li>
          <li>當整體金融產值擴大，從業總人數反而穩步成長</li>
        </ul>
      </div>
      <div class="sb-card red" style="justify-content:center;">
        <div class="sb-tag red" style="align-self:flex-start; margin-bottom:12px;">劇本 B｜純粹替代・產業退場</div>
        <h3 style="margin-bottom:14px;">汽車取代馬車夫（1900–1930）</h3>
        <ul style="gap:12px;">
          <li>內燃機在速度、成本與載重上全面超越馬匹</li>
          <li>沒有衍生出需要馬車夫承接的新型高階任務</li>
          <li>原職務在二十年間幾乎完全退出勞動市場</li>
        </ul>
      </div>
    </div>
    <div class="sb-grid-2" data-step="2" style="flex:0 0 auto;">
      <div class="sb-portrait">
        <img src="${IMG_BASE}/people/daron-acemoglu.jpg" alt="Daron Acemoglu" />
        <div>
          <div class="sb-portrait-name">Daron Acemoglu｜2024 諾貝爾經濟學獎</div>
          <div class="sb-portrait-desc">核心分野在於技術是「單純省人力（So-so Automation）」，還是創造了「需要人類的新任務」。</div>
        </div>
      </div>
      <div class="sb-portrait yellow">
        <img src="${IMG_BASE}/people/robert-solow.jpg" alt="Robert Solow" />
        <div>
          <div class="sb-portrait-name">Robert Solow｜1987 諾貝爾經濟學獎</div>
          <div class="sb-portrait-desc">長期工資與就業取決於技術進步能否提高人類勞動的邊際生產力。</div>
        </div>
      </div>
    </div>
  `,
});
