import { IMG_BASE, VIDEO_BASE, bindClickVideoModal, createBoardSlide } from '../../boardSlide.js';

export const slide13c = createBoardSlide({
  id: 'p2-slide-13c',
  eyebrow: 'Palantir 執行長特寫 · NYT DealBook 專訪',
  eyebrowClass: 'purple',
  title: 'Alex Karp 談閱讀障礙：無法照劇本走，反而逼出獨立思考',
  subtitle: '當 AI 越來越精通世上所有標準劇本（Playbook），「不照劇本思考」反而成為最稀缺的優勢',
  source: '來源：The New York Times DealBook Summit 專訪（Alex Karp｜Palantir 共同創辦人暨執行長）',
  notes:
    '介紹完 Palantir 的商業模式與首爾快閃熱潮，最後花一分半鐘看執行長 Alex Karp 自己在紐約時報 DealBook 峰會的真實告白。他從小有嚴重閱讀障礙（Dyslexia），過去一直藏在心裡，卻認為這是塑造他一生的關鍵——因為閱讀障礙讓他根本照不了任何標準劇本，被迫用完全獨立於他人的方式思考。這正好呼應整個 AI 時代給大二生的核心提醒：AI 最擅長照劇本做到滿分，而人類真正的護城河是跳脫劇本的獨立判斷！',
  bodyHtml: `
    <div
      class="sb-card dark"
      data-step="1"
      style="flex:0 0 auto; flex-direction:row; align-items:center; justify-content:space-between; gap:26px; padding:20px 28px; margin-bottom:20px;"
    >
      <div style="display:flex; align-items:center; gap:26px; flex:1; min-width:0;">
        <img
          src="${IMG_BASE}/people/alex-karp.jpg"
          alt="Alex Karp"
          style="width:162px; height:162px; border-radius:50%; object-fit:cover; object-position:center 18%; border:5px solid var(--yzu-yellow); flex-shrink:0;"
        />
        <div>
          <div style="font-size:29px; font-weight:900; line-height:1.38; margin-bottom:8px; color:#FFFFFF;">
            「如果你有嚴重閱讀障礙，你根本照不了任何劇本——世上沒有閱讀障礙者能精通的標準劇本，<span style="color:#F4B400;">因此我們學會了自由思考。</span>」
          </div>
          <div style="font-size:19.5px; color:#D4D0C8; font-style:italic; line-height:1.35; margin-bottom:6px;">
            “If you are massively dyslexic, you cannot play a playbook. There is no playbook a dyslexic can master — and therefore we learn to think freely.”
          </div>
          <div style="font-size:20px; font-weight:800; color:#93C5FD;">
            — Alex Karp｜Palantir 共同創辦人暨 CEO（NYT DealBook Summit）
          </div>
        </div>
      </div>
      <button
        type="button"
        class="sb-video-trigger"
        data-video-trigger="karp-dyslexia"
        data-interactive="true"
        aria-label="播放 Alex Karp 談閱讀障礙專訪影片（含繁體中文字幕）"
        style="width:300px; height:170px;"
      >
        <img src="${IMG_BASE}/video-posters/alex-karp-dyslexia-poster.jpg" alt="Alex Karp 談閱讀障礙專訪影片縮圖" />
        <span class="sb-video-play-circle">▶</span>
        <span class="sb-video-pill">點擊播放（1:27・繁中字幕）</span>
      </button>
    </div>

    <div class="sb-grid-2" data-step="2" style="flex:1;">
      <div class="sb-card purple" style="justify-content:center;">
        <h3 style="color:var(--purple); margin-bottom:12px;">🧠 閱讀障礙帶來的反直覺優勢</h3>
        <ul style="gap:12px;">
          <li><strong>與文字保持距離：</strong>一般人讀越多書越容易被既定框架同化；他反而被迫用自己的方式重新推演世界。</li>
          <li><strong>反劇本公司（Anti-Playbook）：</strong>從 Ontology 到 Bootcamp，Palantir 幾乎每個關鍵決策起初都被市場罵「愚蠢」。</li>
        </ul>
      </div>
      <div class="sb-card green" style="justify-content:center;">
        <h3 style="color:var(--green); margin-bottom:12px;">🎓 給 AI 時代大二生的啟發</h3>
        <ul style="gap:12px;">
          <li><strong>AI 是地表最強「照劇本」機器：</strong>凡是寫在教科書與 SOP 裡的標準解法，模型都能秒殺。</li>
          <li><strong>獨立思考才是稀缺資產：</strong>把劣勢轉化為獨特視角、敢於質疑主流共識，才是下一代真正難以被取代的價值。</li>
        </ul>
      </div>
    </div>
  `,
  onMount(board) {
    const vid = bindClickVideoModal(board, {
      triggerSelector: '[data-video-trigger="karp-dyslexia"]',
      src: `${VIDEO_BASE}/alex-karp-dyslexia.mp4`,
      poster: `${IMG_BASE}/video-posters/alex-karp-dyslexia-poster.jpg`,
      title: 'Alex Karp（Palantir CEO）談閱讀障礙與獨立思考（NYT DealBook・繁體中文字幕）',
    });
    return { onSlideLeave: () => vid.close() };
  },
});
