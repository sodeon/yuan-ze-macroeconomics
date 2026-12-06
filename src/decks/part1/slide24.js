import { createBoardSlide } from '../../boardSlide.js';

export const slide24 = createBoardSlide({
  id: 'p1-slide-24',
  eyebrow: '附錄｜理論對照',
  eyebrowClass: 'ink',
  title: '附錄：高資產專題如何對接原 Ch10《經濟成長理論》？',
  subtitle:
    '確認完整總體經濟學學術脈絡——省去重度微分方程推導，保留最核心的經濟直覺與實證案例。',
  source: '對應原始課本計畫 docs/ch10-original-plan.md（第十章ptx.pptx）',
  notes: {
    'step-0':
      '這頁為附錄備用頁（供授課對照或學生考前總複習使用），證明整套 Part 1 實務案例完全緊扣總經正統理論。',
    'step-1':
      '【七大理論無縫對應】從流量 vs 存量與 AK 模型（66.9 倍、M2 與 r > g）、人力資本 H 跨代複製（Yale Top 1% > Bottom 60%）、Lucas Paradox（歐美 vs 台灣亞洲跨境流向）、Fisher 方程式與 Tobin 貨幣模型（為何鎖定 7~8%）、時間偏好率 λ（進攻派願鎖 7~10 年）、Schumpeter 創造性破壞與 Romer R&D（VC/PE 改造台灣傳產），一直到邊際效用遞減法則（哈佛快樂學）。',
    'step-2':
      '【刻意捨棄清單】對大二學生來說，Harrod-Domar 刃鋒推導、Peacock/Sato、Bernoulli 方程與 Levhari-Patinkin 微分方程證明太過抽離實務，本課程刻意捨棄，換取真正帶得走的總經世界觀。',
  },
  bodyHtml: `
    <div data-step="1" style="flex:1; min-height:0; display:flex; flex-direction:column; justify-content:center;">
      <table class="sb-table" style="font-size:21px;">
        <thead>
          <tr>
            <th style="width:27%; padding:9px 14px;">Part 1 實務主題</th>
            <th style="width:30%; padding:9px 14px;">對應原 Ch10 / 總經核心概念</th>
            <th style="width:43%; padding:9px 14px;">大二生核心直覺（免重度微積分）</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style="padding:8px 14px;">台美財富、M2 錢流與 r &gt; g</td>
            <td style="padding:8px 14px;"><strong style="color:var(--red);">存量 vs. 流量 / AK 模型（10.3）</strong></td>
            <td style="padding:8px 14px;">資本報酬不遞減＋資金先流股市，差距不自動收斂。</td>
          </tr>
          <tr>
            <td style="padding:8px 14px;">Yale Top 1% &gt; Bottom 60%</td>
            <td style="padding:8px 14px;"><strong style="color:var(--blue);">人力資本 H 跨代複製（10.3）</strong></td>
            <td style="padding:8px 14px;">資本優勢轉化為頂級教育與人脈，強化長期分化。</td>
          </tr>
          <tr>
            <td style="padding:8px 14px;">歐美 vs. 台灣亞洲跨境流向</td>
            <td style="padding:8px 14px;"><strong style="color:var(--blue);">Lucas Paradox / 制度因素</strong></td>
            <td style="padding:8px 14px;">產權與法治安全比紙面高報酬更吸引全球資本。</td>
          </tr>
          <tr>
            <td style="padding:8px 14px;">為何不抱現金、鎖定 7% ~ 8%</td>
            <td style="padding:8px 14px;"><strong style="color:var(--blue);">Fisher 方程式 &amp; Tobin 模型</strong></td>
            <td style="padding:8px 14px;">現金被預期通膨 πᵉ 侵蝕，報酬須打敗通膨與提領。</td>
          </tr>
          <tr>
            <td style="padding:8px 14px;">進攻派願鎖資金 7 ~ 10 年</td>
            <td style="padding:8px 14px;"><strong style="color:var(--green);">時間偏好率 λ / 跨期選擇</strong></td>
            <td style="padding:8px 14px;">耐心資本延後流動性，換取非流動性溢價與複利。</td>
          </tr>
          <tr>
            <td style="padding:8px 14px;">VC 投新創、PE 改造傳產</td>
            <td style="padding:8px 14px;"><strong style="color:var(--green);">Schumpeter 創新 &amp; Romer R&amp;D</strong></td>
            <td style="padding:8px 14px;">風險資本承擔試錯成本，點燃 TFP 生產力升級。</td>
          </tr>
          <tr>
            <td style="padding:8px 14px;">哈佛快樂研究（降低不快樂）</td>
            <td style="padding:8px 14px;"><strong style="color:#8A5D00;">邊際效用遞減法則</strong></td>
            <td style="padding:8px 14px;">跨過安全門檻後，每多一單位金錢快樂迅速趨緩。</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div
      class="sb-kv blue"
      data-step="2"
      style="margin:12px 0 0; border-left:5px solid var(--blue); padding:12px 20px; flex-shrink:0;"
    >
      <div class="sb-kv-text" style="font-size:21px;">
        <strong>刻意捨棄清單（避免陷入重度微積分）：</strong>Harrod–Domar 刃鋒推導、Peacock / Sato、Bernoulli 方程與 Levhari–Patinkin 微分方程證明。
      </div>
    </div>
  `,
});
