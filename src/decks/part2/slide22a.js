import { IMG_BASE, VIDEO_BASE, bindClickVideoModal, createBoardSlide } from '../../boardSlide.js';

export const slide22a = createBoardSlide({
  id: 'p2-slide-22a',
  eyebrow: '延伸影音 · Jeff Bezos 談 Risk Capital（NYT DealBook）',
  eyebrowClass: 'blue',
  time: '2 min',
  title: 'Jeff Bezos：美國科技稱霸的真正秘密，80% 來自 Risk Capital',
  subtitle: '不是銀行體系（歐洲銀行也很好），而是「願為只有 10% 成功率的點子，押注五千萬美元種子資金」的風險資本',
  source: '來源：The New York Times DealBook Summit 專訪（Jeff Bezos｜Amazon 創辦人・Blue Origin 創辦人）',
  notes:
    '承接上一頁台灣不容易拿到 Risk Capital 的現實，花一分鐘看 Amazon 創辦人 Jeff Bezos 在紐約時報 DealBook 峰會上怎麼講這件事。他直言：為什麼大型科技巨頭幾乎都誕生在美國？十分裡有八分是因為美國有全世界最強的 Risk Capital（風險資本）體系——這跟銀行體系無關，歐洲的銀行一樣很發達；差別在於，在美國你可以為一個「只有 10% 成功機率」的瘋狂點子募到 5,000 萬美元種子輪，因為背後的投資人算的是「整體期望值（Expected Value）為正」。這正好把我們 Part 1 講的「銀行 vs. 創投分工」跟 Part 2 台灣的處境串成一條線！',
  bodyHtml: `
    <div
      class="sb-card dark"
      data-step="1"
      style="flex:0 0 auto; flex-direction:row; align-items:center; justify-content:space-between; gap:26px; padding:20px 28px; margin-bottom:20px;"
    >
      <div style="display:flex; align-items:center; gap:26px; flex:1; min-width:0;">
        <img
          src="${IMG_BASE}/people/jeff-bezos.jpg"
          alt="Jeff Bezos"
          style="width:162px; height:162px; border-radius:50%; object-fit:cover; object-position:center 18%; border:5px solid var(--yzu-yellow); flex-shrink:0;"
        />
        <div>
          <div style="font-size:28px; font-weight:900; line-height:1.38; margin-bottom:8px; color:#FFFFFF;">
            「不是銀行體系——歐洲的銀行也很好。差別在於你能募到 5,000 萬美元種子資金，去做一件<span style="color:#F4B400;">只有 10% 成功率</span>的事，因為整體期望值仍是正的。」
          </div>
          <div style="font-size:19px; color:#D4D0C8; font-style:italic; line-height:1.35; margin-bottom:6px;">
            “It’s not the banking system — Europe has a good banking system. Here you can raise $50M of seed capital for something with a 10% chance of working, because the expected value is still positive.”
          </div>
          <div style="font-size:20px; font-weight:800; color:#93C5FD;">
            — Jeff Bezos｜Amazon 創辦人（NYT DealBook Summit）
          </div>
        </div>
      </div>
      <button
        type="button"
        class="sb-video-trigger"
        data-video-trigger="bezos-risk-capital"
        data-interactive="true"
        aria-label="播放 Jeff Bezos 談 Risk Capital 專訪影片（含繁體中文字幕）"
        style="width:300px; height:170px;"
      >
        <img src="${IMG_BASE}/video-posters/jeff-bezos-risk-capital-poster.jpg" alt="Jeff Bezos 談 Risk Capital 專訪影片縮圖" />
        <span class="sb-video-play-circle">▶</span>
        <span class="sb-video-pill">點擊播放（1:12・繁中字幕）</span>
      </button>
    </div>

    <div class="sb-grid-2" data-step="2" style="flex:1;">
      <div class="sb-card blue" style="justify-content:center;">
        <h3 style="color:var(--blue); margin-bottom:12px;">🏦 呼應 Part 1：為什麼「好銀行」換不到科技巨頭？</h3>
        <ul style="gap:12px;">
          <li><strong>銀行看下檔風險：</strong>放款頂多賺固定利息，承擔不起 90% 的倒閉率，因此歐洲與台灣的好銀行都只敢借給成熟資產。</li>
          <li><strong>Risk Capital 看正期望值：</strong>10 家倒 9 家沒關係，只要 1 家成長 100 倍，整體期望值仍大幅為正——這套制度極難被他國複製。</li>
        </ul>
      </div>
      <div class="sb-card green" style="justify-content:center;">
        <h3 style="color:var(--green); margin-bottom:12px;">🇹🇼 台灣與大二生的兩層反思</h3>
        <ul style="gap:12px;">
          <li><strong>總經層面：</strong>一個國家的創新速度，不只看人才與技術，更取決於金融體系有沒有「輸得起」的風險資本池。</li>
          <li><strong>個人行動：</strong>既然台灣難以複製矽谷式 $50M 種子輪，AI 讓個人用極低成本試錯、直接靠全球營收成長，正是台灣年輕人繞過資本短板的新槓桿。</li>
        </ul>
      </div>
    </div>
  `,
  onMount(board) {
    const vid = bindClickVideoModal(board, {
      triggerSelector: '[data-video-trigger="bezos-risk-capital"]',
      src: `${VIDEO_BASE}/jeff-bezos-risk-capital.mp4`,
      poster: `${IMG_BASE}/video-posters/jeff-bezos-risk-capital-poster.jpg`,
      title: 'Jeff Bezos 談為何 Risk Capital 是美國成功的關鍵（NYT DealBook・繁體中文字幕）',
    });
    return { onSlideLeave: () => vid.close() };
  },
});
