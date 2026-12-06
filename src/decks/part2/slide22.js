import { createBoardSlide } from '../../boardSlide.js';

export const slide22 = createBoardSlide({
  id: 'p2-slide-22',
  eyebrow: '22 給元智同學的一封信 · Risk Capital 的 AI 解方',
  eyebrowClass: 'green',
  time: '3 min',
  title: '台灣不容易拿到 Risk Capital，但在 AI 時代，你們有了新的路',
  subtitle: '誠實面對台灣早期創投稀缺的現實——當開發與試錯成本驟降，你不必再等別人點頭才能開始',
  source: '寫給大二同學：台灣資金結構偏保守，但 AI 第一次把「啟動門檻」拉到個人可負擔的範圍',
  notes:
    '這一頁我想很真誠地跟大家聊一件事。很多有想法的台灣年輕人常覺得挫折：矽谷有很多願意陪你賠錢試錯的 Risk Capital（風險資本），但台灣資金習慣流向成熟硬體、房地產或高股息 ETF，早期創業確實很難募資。但這也是 AI 時代最讓人感到希望的地方——過去沒有三千萬你組不起團隊，現在一兩個人就能做出產品、直接用客戶現金流養活自己，甚至跨海對接全球市場。不要因為台灣環境保守，就先替自己畫地自限。',
  bodyHtml: `
    <div style="display:flex; flex-direction:column; gap:20px; flex:1; min-height:0;">
      <div class="sb-kv" data-step="1" style="background:#FFFFFF; border:3px solid var(--border); margin:0; padding:16px 24px; flex-shrink:0;">
        <div class="sb-kv-label" style="color:var(--muted);">先誠實看見現實</div>
        <div class="sb-kv-text" style="font-size:22px;">台灣的資本文化偏向穩健配息、硬體製造與不動產，早期願意承擔高失敗率的 <b>Risk Capital（風險資本）</b> 確實比美國稀缺許多。</div>
      </div>
      <div class="sb-grid-3" data-step="1" style="flex:1;">
        <div class="sb-card green">
          <div class="sb-tag green" style="align-self:flex-start; margin-bottom:12px;">解方 01</div>
          <h3 style="font-size:26px;">把啟動成本降到接近零<br/>（靠現金流長大）</h3>
          <p style="margin-top:10px;">過去做產品得先募資養十人團隊；現在一兩個人善用 AI 工具就能完成原型與上線，用第一批付費用戶的營收養活自己（Bootstrapping），不再非靠創投不可。</p>
        </div>
        <div class="sb-card blue">
          <div class="sb-tag blue" style="align-self:flex-start; margin-bottom:12px;">解方 02</div>
          <h3 style="font-size:26px;">市場面向全球<br/>資本自然會跨海而來</h3>
          <p style="margin-top:10px;">軟體、跨境金流與網路社群沒有國界。當你的產品在海外已有真實付費用戶與成長曲線，就能直接對接 YC、國際天使或海外早期資本，不必受限本地池子。</p>
        </div>
        <div class="sb-card yellow">
          <div class="sb-tag yellow" style="align-self:flex-start; margin-bottom:12px;">解方 03</div>
          <h3 style="font-size:26px;">從身邊 61% 的服務業<br/>找到第一個真實客戶</h3>
          <p style="margin-top:10px;">台灣有滿滿還沒數位化的診所、餐飲、工廠與中小企業。不需要一開始就做宏大題目——先認真幫身邊一位老闆省下每天兩小時，就是最紮實的起點。</p>
        </div>
      </div>
      <div class="sb-takeaway yellow" data-step="2" style="margin-top:0;">
        給在座各位：你們生在一個「不需要大資本、也能用好奇心與品味動手做東西」的年代——趁還在大學、試錯成本最低的時候，放心去試一次。
      </div>
    </div>
  `,
});
