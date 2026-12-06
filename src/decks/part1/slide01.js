import { createBoardSlide } from '../../boardSlide.js';

export const slide01 = createBoardSlide({
  id: 'p1-slide-01',
  isCover: true,
  eyebrow: '元智大學總體經濟學 Ch12｜Part 1（70 分鐘）',
  eyebrowClass: 'blue',
  badgeRight: '第 1 節（50m）＋ 第 2 節前段（20m）',
  time: '2 min',
  title: '高資產客戶市場與總體經濟影響',
  subtitle:
    '從美台貧富差距、Yale 階級實證與資本主義的錢流出發，看懂平行金融世界、私募資本引擎與金錢邊界。',
  source: '元智大學管理學院｜總體經濟學 Ch12 專題（3 節 × 50 分鐘｜Part 1 共 70 分鐘）',
  notes: {
    'step-0':
      '【開場暖身】先拋一個暖身題：「各位大二同學，你們猜台灣淨資產超過新台幣 1 億元的人有多少？1 萬人？5 萬人？還是超過 10 萬人？」先吊胃口，不要急著公布答案。',
    'step-1':
      '【路線圖】介紹這 70 分鐘的三段旅程：前 50 分鐘帶大家走進平時看不見的高資產平行世界（貧富機制、客戶圖譜、三大支柱、跨國差異、真實從業人樣與守成/進攻哲學）；下課 10 分鐘回來後，用 20 分鐘看這筆龐大資金如何撬動股市、實體企業與總體經濟，最後回到金錢與人生的邊界。',
    'step-2':
      '【原 Ch10 銜接】點出底部核心提問：教科書用抽象符號 K 寫資本累積與儲蓄率 s，這 70 分鐘要打開黑盒子，看真實世界裡資本掌握在誰手裡、怎麼流動、又如何反過來影響每個人。',
  },
  bodyHtml: `
    <div data-step="1" style="margin-bottom: 14px; flex-shrink: 0;">
      <svg viewBox="0 0 1672 54" style="width:100%; height:54px; display:block;">
        <path d="M 80 27 L 1570 27" data-draw="1" fill="none" stroke="#1A1A1A" stroke-width="4" stroke-linecap="round" stroke-dasharray="10 10" />
        <polygon points="1592,27 1564,15 1564,39" fill="#1A1A1A" />
        <circle cx="268" cy="27" r="12" fill="#E53935" stroke="#FFFFFF" stroke-width="4" />
        <circle cx="836" cy="27" r="12" fill="#1E64D8" stroke="#FFFFFF" stroke-width="4" />
        <rect x="1032" y="8" width="216" height="38" rx="19" fill="#FEF7E0" stroke="#F4B400" stroke-width="3" />
        <text x="1140" y="33" text-anchor="middle" font-size="18" font-weight="900" fill="#8A5D00">☕ 50m 課間休息</text>
        <circle cx="1404" cy="27" r="12" fill="#1B8A5A" stroke="#FFFFFF" stroke-width="4" />
      </svg>
    </div>

    <div class="sb-grid-3" data-step="1">
      <div class="sb-card red">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
          <span class="sb-tag red">21 分鐘｜Slides 02–05</span>
        </div>
        <h3 style="color:var(--red);">Part 1｜為何拉開 × 認識世界</h3>
        <ul>
          <li>美台差距 <strong>66.9 倍</strong> × <strong>Yale Top 1%</strong></li>
          <li>資本主義「錢的流動」必然機制</li>
          <li>高資產世界的 <strong>6 種人種</strong></li>
          <li>誰 Qualify？台灣破億 <strong>12.3 萬人</strong></li>
        </ul>
      </div>

      <div class="sb-card blue">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
          <span class="sb-tag blue">29 分鐘｜Slides 06–11</span>
        </div>
        <h3 style="color:var(--blue);">Part 2｜服務・人樣・報酬哲學</h3>
        <ul>
          <li>三大支柱：<strong>成長・防禦・傳承</strong></li>
          <li>跨國對比：<strong>歐美 vs. 台灣亞洲</strong></li>
          <li>從業人員鮮活人樣與 <strong>2B 信任反例</strong></li>
          <li>守成 <strong>7~8%</strong> vs. 進攻 Alpha（下課斷點）</li>
        </ul>
      </div>

      <div class="sb-card green">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
          <span class="sb-tag green">20 分鐘｜Slides 12–16</span>
        </div>
        <h3 style="color:var(--green);">Part 3｜總經引擎與人生收束</h3>
        <ul>
          <li>驅動股市定價與美國 <strong>K 型消費</strong></li>
          <li><strong>創投（VC）</strong>與<strong>私募股權（PE）</strong></li>
          <li>哈佛快樂學（<strong>Arthur Brooks</strong>）</li>
          <li><strong>巴菲特</strong>如何衡量人生的成功</li>
        </ul>
      </div>
    </div>

    <div class="sb-takeaway" data-step="2">
      這 70 分鐘的核心提問：教科書用抽象符號 K 寫資本累積；但真實世界裡，<span style="color:#F4B400;">資本掌握在誰手裡？錢怎麼流？誰在服務他們？又如何反過來影響我們的經濟與人生？</span>
    </div>
  `,
});
