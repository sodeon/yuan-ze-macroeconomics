import { IMG_BASE, createBoardSlide } from '../../boardSlide.js';

export const slide26 = createBoardSlide({
  id: 'p2-slide-26',
  eyebrow: '26 總結 · 給大二生的三個方向',
  eyebrowClass: 'yellow',
  time: '2 min',
  title: '總結：當執行變得容易，哪些能力反而更值得花時間累積？',
  subtitle: '回到開場 Jascha 提到的 Taste——不必焦慮於跟模型比速度，把力氣放在真正稀缺的地方',
  source: '課堂收斂：品味（Taste）× 驗證與擔責 × 人際信任與長期資本觀念',
  notes:
    '最後留給大家三個很務實的方向：第一，多觀察真實世界、培養發現好問題的品味；第二，練習檢查與驗證 AI 產出的能力，成為敢為結果負責的人；第三，珍惜人與人之間的信任，並提早建立正確的長期投資與資本觀念。',
  bodyHtml: `
    <div class="sb-grid-3" data-step="1" style="margin-bottom:22px;">
      <div class="sb-card green">
        <div class="sb-tag green" style="align-self:flex-start; margin-bottom:14px;">01 問題意識</div>
        <h3>品味與判斷力<br/>（Taste）</h3>
        <p style="margin-top:12px;">模型可以很快給出十種答案，但「哪個問題真正值得做？什麼設計真正體貼使用者？」依然高度依賴人類的經驗與感受。</p>
      </div>
      <div class="sb-card blue">
        <div class="sb-tag blue" style="align-self:flex-start; margin-bottom:14px;">02 品質把關</div>
        <h3>驗證與承擔責任<br/>（Verification）</h3>
        <p style="margin-top:12px;">當產出變得廉價，能設計檢核標準、看出隱蔽錯誤，並願意為最終結果簽字負責的人，會越來越受重用。</p>
      </div>
      <div class="sb-card yellow">
        <div class="sb-tag yellow" style="align-self:flex-start; margin-bottom:14px;">03 長期累積</div>
        <h3>人際信任與資本觀念</h3>
        <p style="margin-top:12px;">真實的人際合作與信任無法被複製；同時在年輕時就建立紀律的理財與資本配置觀念，讓時間站在自己這一邊。</p>
      </div>
    </div>
    <div class="sb-portrait green" data-step="2" style="flex-shrink:0; padding:18px 26px;">
      <img src="${IMG_BASE}/people/jascha-sohl-dickstein.jpg" alt="Jascha Sohl-Dickstein" />
      <div>
        <div class="sb-portrait-name">呼應開場：Jascha Sohl-Dickstein 的提醒</div>
        <div class="sb-portrait-desc">不必跟 AI 比誰背得多、寫得快——從大學時期開始，練習當提出好問題的人、懂驗證把關的人，也是願意動手解決身邊小問題的人。</div>
      </div>
    </div>
  `,
});
