import { createBoardSlide } from '../../boardSlide.js';

export const slide01 = createBoardSlide({
  id: 'p2-slide-01',
  isCover: true,
  eyebrow: '01 開場 · 總體經濟學 Ch12',
  eyebrowClass: 'blue',
  time: '1 min',
  title: 'AI 如何影響未來的經濟？',
  subtitle: '從多代理人協作、工作分工重組與商業成本下降，回到台灣真實的總體經濟處境',
  source: '元智大學大二上・總體經濟學 Ch12 專題（Part 2 獨立簡報）',
  notes:
    '這節課我們不談抽象的科幻想像，而是用經濟學家的視角，一步步拆解 AI 正在改變的三件事：工作怎麼分、過去不划算的生意怎麼變可行，以及這股浪潮落到台灣身上時，我們面對哪些機會與隱憂。',
  bodyHtml: `
    <div class="sb-grid-4" style="margin-top:24px; flex:1; align-items:stretch;">
      <div class="sb-card red" data-step="1">
        <div style="font-size:18px; font-weight:800; color:var(--red); margin-bottom:10px;">Part A · 現場觀察</div>
        <h3>技術走得多快</h3>
        <p style="margin-top:6px;">從 Jascha 的演講、2025→2027 演進，到一個指令啟動多代理人團隊。</p>
      </div>
      <div class="sb-card blue" data-step="1">
        <div style="font-size:18px; font-weight:800; color:var(--blue); margin-bottom:10px;">Part B · 第一層變化</div>
        <h3>對既有工作的影響</h3>
        <p style="margin-top:6px;">聯準會與 Indeed 的就業數據、職涯階梯斷裂，以及 ATM 與馬車夫的歷史對照。</p>
      </div>
      <div class="sb-card green" data-step="1">
        <div style="font-size:18px; font-weight:800; color:var(--green); margin-bottom:10px;">Part C · 第二層變化</div>
        <h3>成本門檻下移</h3>
        <p style="margin-top:6px;">從資安經濟邏輯與互動滑桿談起，誠實拆解四家代表企業的商業模式、成績與爭議。</p>
      </div>
      <div class="sb-card yellow" data-step="1">
        <div style="font-size:18px; font-weight:800; color:var(--yellow); margin-bottom:10px;">Part D · 台灣處境</div>
        <h3>一人團隊與台灣數據</h3>
        <p style="margin-top:6px;">一人公司興起、台灣版荷蘭病、Risk Capital 解方與台美巴菲特指標思辨。</p>
      </div>
    </div>
    <div class="sb-takeaway" data-step="2" style="margin-top:26px;">
      這堂課想陪大家一起想清楚的問題：當「執行的成本」大幅下降，哪些工作會改變？台灣與你們的位置又在哪裡？
    </div>
  `,
});
