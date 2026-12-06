import { createBoardSlide, bindClickVideoModal, IMG_BASE, VIDEO_BASE } from '../../boardSlide.js';

export const slide23 = createBoardSlide({
  id: 'p1-slide-23',
  eyebrow: '20 終極結尾',
  eyebrowClass: 'blue',
  title: '終極結尾：全球最成功投資人，如何衡量人生的成功？',
  subtitle: '看懂整個高資產資本世界之後，別忘了用正確的尺來量自己的人生。',
  source:
    'Warren Buffett（2001, University of Georgia）｜Part 1 收束 → 銜接 Part 2 AI 經濟',
  notes: {
    'step-0':
      '收尾刻意放慢語速，給全場留安靜留白，讓巴菲特的話沉進大二生心裡。',
    'step-1':
      '【巴菲特的成功尺標】巴菲特管了一輩子幾千億美元，是地表最懂複利的人，但他在 2001 年喬治亞大學演講對大學生說：「我看過很多身家數十億、卻在晚年辦壽宴沒人真心想來的富豪——那叫做徹底失敗。真正衡量成功的尺，是那些你希望他們愛你的人之中，究竟有多少人真的愛你。」',
    'step-2':
      '【給元智大二生的三個帶走】1. 看懂資本規則（跨過消除不快樂的安全線）；2. 看清產業與職業本質（2B 信任與專業人品最值錢）；3. 守住人生尺標（駕馭金錢，而不是被金錢綁架）。Part 1 收束，緊接著進入 Part 2：AI 如何影響未來經濟！',
  },
  bodyHtml: `
    <div
      data-step="1"
      style="background:linear-gradient(135deg, #0E2240 0%, #1E3A5F 100%); color:#FFFFFF; border-radius:26px; padding:22px 28px; display:flex; align-items:center; justify-content:space-between; gap:26px; border:3.5px solid var(--ink); box-shadow:8px 8px 0 rgba(26,26,26,0.1); margin-bottom:20px; flex-shrink:0;"
    >
      <div style="display:flex; align-items:center; gap:26px; flex:1; min-width:0;">
        <img
          src="${IMG_BASE}/people/warren-buffett.jpg"
          alt="Warren Buffett"
          style="width:180px; height:180px; border-radius:50%; object-fit:cover; object-position:center 16%; border:5px solid rgba(255,255,255,0.5); flex-shrink:0;"
        />
        <div>
          <div style="font-size:28px; font-weight:900; line-height:1.36; margin-bottom:8px;">
            「當你到了我這個年紀，衡量人生真正的成功，不是你銀行帳戶裡有多少錢，而是<span style="color:#F4B400;">那些你希望他們愛你的人之中，究竟有多少人真的愛你。</span>」
          </div>
          <div style="font-size:19.5px; color:#CBD5E1; font-style:italic; line-height:1.36; margin-bottom:6px;">
            “When you get to my age, you'll really measure your success in life by how many of the people you want to have love you actually do love you.”
          </div>
          <div style="font-size:20px; font-weight:800; color:#93C5FD;">
            — Warren Buffett（巴菲特）｜波克夏董事長・大學演講經典段落
          </div>
        </div>
      </div>
      <button
        type="button"
        class="sb-video-trigger"
        data-video-trigger="buffett"
        data-interactive="true"
        aria-label="播放巴菲特演講影片"
      >
        <img src="${IMG_BASE}/video-posters/warren-buffett-poster.jpg" alt="Warren Buffett 演講影片縮圖" />
        <span class="sb-video-play-circle">▶</span>
        <span class="sb-video-pill">點擊播放（1:20・繁中字幕）</span>
      </button>
    </div>

    <div class="sb-grid-3" data-step="2" style="flex:1;">
      <div class="sb-card blue">
        <span class="sb-tag blue" style="align-self:flex-start; margin-bottom:10px;">Takeaway 01</span>
        <h3 style="color:var(--blue);">看懂資本規則</h3>
        <p style="font-size:22px; line-height:1.5;">
          搞懂通膨、複利與錢的流動，讓未來的自己有底氣跨過「消除不快樂」的財務安全線。
        </p>
      </div>

      <div class="sb-card green">
        <span class="sb-tag green" style="align-self:flex-start; margin-bottom:10px;">Takeaway 02</span>
        <h3 style="color:var(--green);">看清專業本質</h3>
        <p style="font-size:22px; line-height:1.5;">
          無論進金融業做 2B 信任顧問，或透過股市與 PE 看懂實體經濟，<strong>專業厚度與人品</strong>永遠最值錢。
        </p>
      </div>

      <div class="sb-card yellow">
        <span class="sb-tag yellow" style="align-self:flex-start; margin-bottom:10px;">Takeaway 03</span>
        <h3 style="color:#8A5D00;">守住人生尺標</h3>
        <p style="font-size:22px; line-height:1.5;">
          金錢是極好的工具，但<strong>愛、健康、自由時間與被信任的關係</strong>，才是買不到的終極資產。
        </p>
      </div>
    </div>
  `,
  onMount(board) {
    const vid = bindClickVideoModal(board, {
      triggerSelector: '[data-video-trigger="buffett"]',
      src: `${VIDEO_BASE}/warren-buffett-success.mp4`,
      poster: `${IMG_BASE}/video-posters/warren-buffett-poster.jpg`,
      title: 'Warren Buffett（巴菲特）談如何衡量人生的成功（原聲演講・繁體中文字幕）',
    });
    return { onSlideLeave: () => vid.close() };
  },
});
