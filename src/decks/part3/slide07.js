import { createBoardSlide } from '../../boardSlide.js';

export const slide07 = createBoardSlide({
  id: 'p3-slide-07',
  eyebrow: '附錄｜原 Ch10 總經對照表 · 07 / 07',
  eyebrowClass: 'ink',
  badgeRight: '教學設計檢核',
  time: '附錄',
  title: '附錄：15 分鐘霖宏實戰復盤 vs. 原 Ch10 總經對照',
  subtitle: '依專案規範檢核：哪些原課本《第十章ptx.pptx》經濟成長理論概念自然融入實戰復盤，哪些刻意捨棄以維持節奏。',
  source: '對應專案底稿：docs/part3-linhong-15min-script.md 與 docs/ch10-original-plan.md',
  notes: {
    'step-0':
      '這一頁是給老師自己參考的教學設計對照表，正式上課不必停留講解。',
    'step-1':
      '若於課後 Q&A 時學生問起「今天的霖宏復盤跟課本第十章《經濟成長理論》有什麼關聯」，可立即切換此頁展示五項自然融入的核心概念。',
    'step-2':
      '所有股價、月營收與財報數據皆已查核截至 2026 年 12 月 4 日；未來授課前可依最新公開數據微調更新。',
  },
  bodyHtml: `
    <div data-step="1" style="flex:1; min-height:0; display:flex; flex-direction:column; justify-content:center;">
      <table class="sb-table" style="font-size:19.5px;">
        <thead>
          <tr>
            <th style="width:26%; padding:13px 18px;">原《第十章》課本概念</th>
            <th style="width:15%; padding:13px 16px;">融入評估</th>
            <th style="width:12%; padding:13px 16px;">對應頁次</th>
            <th style="padding:13px 18px;">大二實戰轉譯方式（如何無痕帶入課堂）</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style="padding:12px 18px;"><strong>10.3.2 外溢效果（Spillover）</strong></td>
            <td style="padding:12px 16px;"><span class="sb-tag green" style="font-size:16.5px;">✅ 核心融入</span></td>
            <td style="padding:12px 16px; font-weight:800;">Slide 03</td>
            <td style="padding:12px 18px;">對比課本「正面知識外溢」與股市實務「產能暫時外溢 vs. 資金比價外溢」：點破為何營收 +31% 卻留不住毛利。</td>
          </tr>
          <tr>
            <td style="padding:12px 18px;"><strong>10.3.2 AK 模型 / 規模報酬遞增</strong></td>
            <td style="padding:12px 16px;"><span class="sb-tag green" style="font-size:16.5px;">✅ 核心融入</span></td>
            <td style="padding:12px 16px; font-weight:800;">Slide 02</td>
            <td style="padding:12px 18px;">解釋為何頂尖 AI 載板龍頭（Ibiden、欣興）毛利率衝上 29%~32%、強者恆強，而中下層硬板廠（霖宏）毛利僅 3%~8%。</td>
          </tr>
          <tr>
            <td style="padding:12px 18px;"><strong>10.1 Schumpeter 波動性成長</strong></td>
            <td style="padding:12px 16px;"><span class="sb-tag blue" style="font-size:16.5px;">✅ 概念融入</span></td>
            <td style="padding:12px 16px; font-weight:800;">Slide 04</td>
            <td style="padding:12px 18px;">科技浪潮從來不是平滑直線，而是伴隨估值大幅修正與籌碼清洗的劇烈波動，搭配高 Beta 下行壓力測試。</td>
          </tr>
          <tr>
            <td style="padding:12px 18px;"><strong>10.3.1 制度與政策不確定性</strong></td>
            <td style="padding:12px 16px;"><span class="sb-tag blue" style="font-size:16.5px;">✅ 概念融入</span></td>
            <td style="padding:12px 16px; font-weight:800;">Slide 06</td>
            <td style="padding:12px 18px;">解釋美國期中選舉「選前壓抑、選後釋放」的總經機制：分裂國會降低極端政策風險，讓市場回歸基本面。</td>
          </tr>
          <tr>
            <td style="padding:12px 18px;"><strong>10.2 / 10.3.1 人力資本 H</strong></td>
            <td style="padding:12px 16px;"><span class="sb-tag blue" style="font-size:16.5px;">✅ 收斂呼應</span></td>
            <td style="padding:12px 16px; font-weight:800;">Slide 05–06</td>
            <td style="padding:12px 18px;">透過老師公開復盤認錯與「別純信我」，鼓勵大二生把時間投資在獨立財報閱讀與風險判斷力上。</td>
          </tr>
          <tr>
            <td style="padding:12px 18px;"><strong>Harrod-Domar / Tobin / 黃金律推導</strong></td>
            <td style="padding:12px 16px;"><span class="sb-tag" style="background:#EFECE6; color:#55524B; font-size:16.5px;">❌ 建議略過</span></td>
            <td style="padding:12px 16px; color:#757575;">—</td>
            <td style="padding:12px 18px;">純理論微分推導與最後 15 分鐘實戰復盤調性不合，強塞只會打斷情緒張力，留給課本自修即可。</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="sb-takeaway blue" data-step="2" style="margin-top:16px; padding:14px 24px; font-size:19.5px; text-align:left; font-weight:700;">
      📌 <strong>數據截止與免責備忘：</strong>本模組所有股價、月營收與財報數據均查核至 <strong>2026 年 12 月 4 日</strong>（霖宏 34.45 元、欣興 788 元、Ibiden ¥6,052；月營收至 2026/10、季報至 2026 Q3）。上課前若最新營收或股價更新，只需同步調整對應數據即可。
    </div>
  `,
});
