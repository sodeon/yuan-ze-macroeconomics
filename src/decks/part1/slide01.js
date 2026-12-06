import { createBoardSlide } from '../../boardSlide.js';

export const slide01 = createBoardSlide({
  id: 'p1-slide-01',
  isCover: true,
  eyebrow: '元智大學總體經濟學 Ch10｜Part 1',
  eyebrowClass: 'blue',
  badgeRight: '高資產客戶市場專題',
  title: '高資產客戶市場與總體經濟影響',
  subtitle:
    '從台美貧富差距、資金管線與公司制度出發，看懂平行金融世界、私募資本引擎與金錢邊界。',
  source: '元智大學管理學院｜總體經濟學 Ch10 專題｜Part 1：高資產客戶市場與總體經濟影響',
  notes: {
    'step-0':
      '【開場暖身】先拋一個暖身題：「各位大二同學，你們猜台灣淨資產超過新台幣 1 億元的人有多少？1 萬人？5 萬人？還是超過 10 萬人？」先吊胃口，不要急著公布答案。',
    'step-1':
      '【課程地圖】介紹 Part 1 的三大主軸：第一主軸看台美財富分位、CEO 薪資落差、資金管線與現代公司制度，認識高資產世界的人種與門檻；第二主軸拆解私行三大支柱、跨國差異、真實從業人樣、守成與進攻哲學以及創業與傳承的財富增速；第三主軸拉高到股市、K 型消費、VC/PE 與金錢邊界。',
    'step-2':
      '【核心提問】教科書常常用抽象符號 K 寫資本累積與儲蓄率 s，本單元要打開黑盒子，看真實世界裡資本掌握在誰手裡、怎麼流動、又如何反過來影響每個人。',
  },
  bodyHtml: `
    <div data-step="1" style="margin-bottom: 16px; flex-shrink: 0;">
      <svg viewBox="0 0 1672 48" style="width:100%; height:48px; display:block;">
        <path d="M 80 24 L 1570 24" data-draw="1" fill="none" stroke="#1A1A1A" stroke-width="4" stroke-linecap="round" stroke-dasharray="10 10" />
        <polygon points="1592,24 1564,12 1564,36" fill="#1A1A1A" />
        <circle cx="272" cy="24" r="12" fill="#E53935" stroke="#FFFFFF" stroke-width="4" />
        <circle cx="836" cy="24" r="12" fill="#1E64D8" stroke="#FFFFFF" stroke-width="4" />
        <circle cx="1400" cy="24" r="12" fill="#1B8A5A" stroke="#FFFFFF" stroke-width="4" />
      </svg>
    </div>

    <div class="sb-grid-3" data-step="1">
      <div class="sb-card red">
        <div style="margin-bottom:10px;">
          <span class="sb-tag red">主軸一｜貧富與機制</span>
        </div>
        <h3 style="color:var(--red);">為何拉開 × 認識世界</h3>
        <ul>
          <li>台美財富五層分位與 <strong>30 年演變</strong></li>
          <li>CEO 薪資落差 × <strong>Yale Top 1%</strong></li>
          <li>資金管線、<strong>M2</strong> 與公司代理制度</li>
          <li>高資產 <strong>6 種人種</strong>與破億門檻</li>
        </ul>
      </div>

      <div class="sb-card blue">
        <div style="margin-bottom:10px;">
          <span class="sb-tag blue">主軸二｜私行與哲學</span>
        </div>
        <h3 style="color:var(--blue);">服務・人樣・報酬哲學</h3>
        <ul>
          <li>三大支柱：<strong>成長・防禦・傳承</strong></li>
          <li>跨國對比：<strong>歐美 vs. 台灣亞洲</strong></li>
          <li>資深顧問人樣與 <strong>2B 信任反例</strong></li>
          <li>守成 <strong>7~8%</strong>・進攻 Alpha・創業 vs. 傳承</li>
        </ul>
      </div>

      <div class="sb-card green">
        <div style="margin-bottom:10px;">
          <span class="sb-tag green">主軸三｜總經與人生</span>
        </div>
        <h3 style="color:var(--green);">總經引擎與價值收束</h3>
        <ul>
          <li>股市定價底盤與美國 <strong>K 型消費</strong></li>
          <li><strong>創投（VC）</strong>與<strong>私募股權（PE）</strong></li>
          <li>資本雙面刃（<strong>r &gt; g</strong>）結構隱憂</li>
          <li>哈佛快樂學 × <strong>巴菲特</strong>成功尺標</li>
        </ul>
      </div>
    </div>

    <div
      class="sb-card dark"
      data-step="2"
      style="margin-top:18px; flex:0 0 auto; padding:18px 28px; flex-direction:row; align-items:center; justify-content:center; text-align:center;"
    >
      <p style="font-size:24px; font-weight:800; line-height:1.45; color:#FFFFFF;">
        核心提問：教科書用抽象符號 <strong>K</strong> 寫資本累積；但在真實世界裡，<span style="color:#F4B400;">資本掌握在誰手裡？錢怎麼流？誰在服務他們？又如何影響我們的經濟與人生？</span>
      </p>
    </div>
  `,
});
