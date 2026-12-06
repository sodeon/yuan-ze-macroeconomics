import { createBoardSlide, bindClickVideoModal, IMG_BASE, VIDEO_BASE } from '../../boardSlide.js';

export const slide22 = createBoardSlide({
  id: 'p1-slide-22',
  eyebrow: '20 價值收束 I',
  eyebrowClass: 'yellow',
  title: '金錢的邊界：哈佛快樂學教授給年輕人的關鍵洞見',
  subtitle:
    '當經濟學的「邊際效用遞減」遇見哈佛快樂科學——看清錢能買到什麼、買不到什麼。',
  source:
    'Arthur C. Brooks（哈佛商學院）｜經濟學核心：邊際效用遞減法則（Diminishing Marginal Utility）',
  notes: {
    'step-0':
      '哈佛商學院專門研究快樂科學的教授 Arthur C. Brooks，用一句極準的話道破金錢和大腦的關係。',
    'step-1':
      '【名言與幸福感曲線】「金錢不會增加快樂，它只會降低不快樂。」因為大腦處理痛苦跟快樂是兩條不同神經迴路！在紅色「財務安全門檻」左側，沒錢繳房租或看醫生時，錢極度關鍵，能立刻幫你止痛；但跨過門檻到右側，曲線迅速趨平——從 1 億變成 10 億不會讓你變十倍快樂，反而伴隨向上比較、怕失去資產的焦慮與人際猜忌。這正是大一學過的「邊際效用遞減」！',
    'step-2':
      '【4 種正確花錢法】那賺到錢之後到底怎麼花，才能真的轉換成快樂？Arthur Brooks 提出四原則：① 買與愛人的體驗、② 買回自由時間（外包雜事）、③ 存下緊急安全感、④ 給予與利他產生意義感。',
  },
  bodyHtml: `
    <div
      class="sb-card dark"
      data-step="1"
      style="flex:0 0 auto; flex-direction:row; align-items:center; justify-content:space-between; gap:26px; padding:16px 26px; margin-bottom:16px;"
    >
      <div style="display:flex; align-items:center; gap:24px; flex:1; min-width:0;">
        <img
          src="${IMG_BASE}/people/arthur-brooks.jpg"
          alt="Arthur C. Brooks"
          style="width:168px; height:168px; border-radius:50%; object-fit:cover; object-position:center 18%; border:5px solid var(--yzu-yellow); flex-shrink:0;"
        />
        <div>
          <div style="font-size:32px; font-weight:900; line-height:1.25; margin-bottom:6px; color:#FFFFFF;">
            「金錢不會增加快樂，它只會降低不快樂。」
          </div>
          <div style="font-size:20px; color:#D4D0C8; font-style:italic; line-height:1.35; margin-bottom:5px;">
            “Money does not increase happiness, it only reduces unhappiness; beyond a certain point, it doesn’t matter how much you have.”
          </div>
          <div style="font-size:20px; font-weight:800; color:#93C5FD;">
            — Arthur C. Brooks｜哈佛商學院教授、快樂學權威
          </div>
        </div>
      </div>
      <button
        type="button"
        class="sb-video-trigger"
        data-video-trigger="brooks"
        data-interactive="true"
        aria-label="播放 Arthur Brooks 訪談影片"
      >
        <img src="${IMG_BASE}/video-posters/arthur-brooks-poster.jpg" alt="Arthur Brooks C-SPAN 影片縮圖" />
        <span class="sb-video-play-circle">▶</span>
        <span class="sb-video-pill">點擊播放（1:49・繁中字幕）</span>
      </button>
    </div>

    <div class="sb-grid-2-wide" style="flex:1;">
      <div class="sb-card" data-step="1" style="padding:18px 24px; justify-content:space-between;">
        <h3 style="font-size:26px; margin-bottom:6px;">📉 金錢 vs. 主觀幸福感：邊際效用遞減曲線</h3>
        <svg viewBox="0 0 760 250" style="width:100%; height:auto; display:block; flex:1;">
          <rect x="64" y="54" width="232" height="154" fill="#EAF1FC" opacity="0.65" />
          <line x1="64" y1="208" x2="730" y2="208" stroke="#1A1A1A" stroke-width="3.5" stroke-linecap="round" />
          <line x1="64" y1="208" x2="64" y2="22" stroke="#1A1A1A" stroke-width="3.5" stroke-linecap="round" />
          <line x1="296" y1="24" x2="296" y2="208" stroke="#E53935" stroke-width="3" stroke-dasharray="8 7" />
          <rect x="196" y="12" width="200" height="34" rx="17" fill="#FDECEC" stroke="#E53935" stroke-width="2.5" />
          <text x="296" y="36" text-anchor="middle" font-size="19.5" font-weight="900" fill="#E53935">財務安全門檻</text>

          <path
            d="M 68 198 C 132 182, 200 94, 296 78 C 408 60, 560 56, 712 54"
            data-draw="1"
            fill="none"
            stroke="#1E64D8"
            stroke-width="5.5"
            stroke-linecap="round"
          />
          <circle cx="296" cy="78" r="9" fill="#E53935" stroke="#FFFFFF" stroke-width="3" />

          <text x="180" y="186" text-anchor="middle" font-size="19.5" font-weight="900" fill="#1E64D8">大幅「降低不快樂」</text>
          <text x="180" y="158" text-anchor="middle" font-size="18" font-weight="700" fill="#444">消除房租、溫飽與醫療焦慮</text>
          <text x="515" y="126" text-anchor="middle" font-size="20" font-weight="900" fill="#555">跨過安全線後曲線迅速趨平</text>
          <text x="515" y="156" text-anchor="middle" font-size="18" font-weight="700" fill="#66635C">1 億 → 10 億反增比較、守財焦慮與猜忌</text>

          <text x="726" y="238" text-anchor="end" font-size="19" font-weight="800" fill="#1A1A1A">財富 / 所得規模 →</text>
          <text x="24" y="118" text-anchor="middle" font-size="19" font-weight="800" fill="#1A1A1A" transform="rotate(-90 24 118)">主觀幸福感</text>
        </svg>
      </div>

      <div class="sb-card green" data-step="2" style="padding:18px 26px; justify-content:center;">
        <h3 style="color:var(--green); font-size:26px; margin-bottom:6px;">✨ 錢怎麼花才真的能變快樂？</h3>
        <div style="font-size:21px; color:var(--muted); font-weight:700; margin-bottom:12px;">
          Arthur Brooks 的 4 種正確花錢原則：
        </div>
        <ul style="gap:11px;">
          <li style="font-size:22px;"><strong>① 買體驗：</strong>與愛人、朋友共度難忘的人生回憶。</li>
          <li style="font-size:22px;"><strong>② 買時間：</strong>外包瑣事、買回自主權與自由時間。</li>
          <li style="font-size:22px;"><strong>③ 存安全感：</strong>建立財務底氣與緊急預備金。</li>
          <li style="font-size:22px;"><strong>④ 去給予：</strong>利他與幫助他人，創造深層意義感。</li>
        </ul>
      </div>
    </div>
  `,
  onMount(board) {
    const vid = bindClickVideoModal(board, {
      triggerSelector: '[data-video-trigger="brooks"]',
      src: `${VIDEO_BASE}/arthur-brooks-happiness.mp4`,
      poster: `${IMG_BASE}/video-posters/arthur-brooks-poster.jpg`,
      title: 'Arthur C. Brooks（哈佛教授）談金錢與快樂：4 種讓錢帶來幸福的方式（C-SPAN・繁體中文字幕）',
    });
    return { onSlideLeave: () => vid.close() };
  },
});
