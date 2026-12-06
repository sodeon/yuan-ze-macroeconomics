import { createBoardSlide, IMG_BASE } from '../../boardSlide.js';

export const slide16 = createBoardSlide({
  id: 'p1-slide-16',
  eyebrow: '15 終極結尾',
  eyebrowClass: 'blue',
  time: '4 min',
  title: '終極結尾：全球最成功投資人，如何衡量人生的成功？',
  subtitle: '看懂整個高資產資本世界之後，別忘了用正確的尺來量自己的人生。',
  source: 'Warren Buffett（2001, University of Georgia）｜Part 1（70m）完美收束 → 銜接 Part 2 AI 經濟',
  notes: {
    'step-0':
      '收尾刻意放慢語速，給全場留 2 秒安靜留白，讓巴菲特的話沉進大二生心裡。',
    'step-1':
      '【巴菲特的成功尺標】巴菲特管了一輩子幾千億美元，是地表最懂複利的人，但他在 2001 年喬治亞大學演講對大學生說：「我看過很多身家數十億、卻在晚年辦壽宴沒人真心想來的富豪——那叫做徹底失敗。真正衡量成功的尺，是那些你希望他們愛你的人之中，究竟有多少人真的愛你。」',
    'step-2':
      '【給元智大二生的三句帶走】1. 看懂資本規則（跨過消除不快樂的安全線）；2. 看清產業與職業本質（2B 信任與專業人品最值錢）；3. 守住人生尺標（駕馭金錢，而不是被金錢綁架）。Part 1（70 分鐘）完美收束，緊接著進入 Part 2：AI 如何影響未來經濟！',
  },
  bodyHtml: `
    <div
      data-step="1"
      style="background:linear-gradient(135deg, #0E2240 0%, #1E3A5F 100%); color:#FFFFFF; border-radius:26px; padding:30px 38px; display:flex; align-items:center; gap:34px; border:3.5px solid var(--ink); box-shadow:8px 8px 0 rgba(26,26,26,0.1); margin-bottom:24px; flex-shrink:0;"
    >
      <img
        src="${IMG_BASE}/people/warren-buffett.jpg"
        alt="Warren Buffett"
        style="width:128px; height:128px; border-radius:50%; object-fit:cover; object-position:center 16%; border:4px solid rgba(255,255,255,0.45); flex-shrink:0;"
      />
      <div>
        <div style="font-size:31px; font-weight:900; line-height:1.42; margin-bottom:12px;">
          「當你到了我這個年紀，衡量人生真正的成功，<br />
          不是你銀行帳戶裡有多少錢，<br />
          而是<span style="color:#F4B400;">那些你希望他們愛你的人之中，究竟有多少人真的愛你。</span>」
        </div>
        <div style="font-size:18.5px; color:#CBD5E1; font-style:italic; line-height:1.45; margin-bottom:10px;">
          “When you get to my age, you'll really measure your success in life by how many of the people you want to have love you actually do love you.”
        </div>
        <div style="font-size:19px; font-weight:800; color:#93C5FD;">
          — Warren Buffett（巴菲特）｜波克夏董事長・2001 年喬治亞大學演講
        </div>
      </div>
    </div>

    <div class="sb-grid-3" data-step="2" style="flex:1;">
      <div class="sb-card blue">
        <span class="sb-tag blue" style="align-self:flex-start; margin-bottom:10px;">Takeaway 01</span>
        <h3 style="color:var(--blue);">看懂資本規則</h3>
        <p style="font-size:21px; line-height:1.55;">
          搞懂通膨、複利與錢的流動，讓未來的自己有底氣跨過「消除不快樂」的財務安全線。
        </p>
      </div>

      <div class="sb-card green">
        <span class="sb-tag green" style="align-self:flex-start; margin-bottom:10px;">Takeaway 02</span>
        <h3 style="color:var(--green);">看清專業本質</h3>
        <p style="font-size:21px; line-height:1.55;">
          無論進金融業做 2B 信任顧問，或透過股市與 PE 看懂實體經濟，<strong>專業厚度與人品</strong>永遠最值錢。
        </p>
      </div>

      <div class="sb-card yellow">
        <span class="sb-tag yellow" style="align-self:flex-start; margin-bottom:10px;">Takeaway 03</span>
        <h3 style="color:#8A5D00;">守住人生尺標</h3>
        <p style="font-size:21px; line-height:1.55;">
          金錢是極好的工具，但<strong>愛、健康、自由時間與被信任的關係</strong>，才是買不到的終極資產。
        </p>
      </div>
    </div>
  `,
});
