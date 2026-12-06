import { createBoardSlide, IMG_BASE } from '../../boardSlide.js';

export const slide15 = createBoardSlide({
  id: 'p1-slide-15',
  eyebrow: '14 價值收束 I',
  eyebrowClass: 'yellow',
  time: '4 min',
  title: '金錢的邊界：哈佛快樂學教授給年輕人的關鍵洞見',
  subtitle:
    '當經濟學的「邊際效用遞減」遇見哈佛快樂科學——看清錢能買到什麼、買不到什麼。',
  source: 'Arthur C. Brooks（哈佛商學院）｜經濟學核心：邊際效用遞減法則（Diminishing Marginal Utility）',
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
      style="flex:0 0 auto; flex-direction:row; align-items:center; gap:28px; padding:20px 32px; margin-bottom:18px;"
    >
      <img
        src="${IMG_BASE}/people/arthur-brooks.jpg"
        alt="Arthur C. Brooks"
        style="width:108px; height:108px; border-radius:50%; object-fit:cover; object-position:center 18%; border:4px solid var(--yzu-yellow); flex-shrink:0;"
      />
      <div>
        <div style="font-size:34px; font-weight:900; line-height:1.3; margin-bottom:6px; color:#FFFFFF;">
          「金錢不會增加快樂，它只會降低不快樂。」
        </div>
        <div style="font-size:19px; color:#D4D0C8; font-style:italic; line-height:1.4; margin-bottom:6px;">
          “Money does not increase happiness, it only reduces unhappiness; beyond a certain point, it doesn’t matter how much you have.”
        </div>
        <div style="font-size:18.5px; font-weight:800; color:#93C5FD;">
          — Arthur C. Brooks｜哈佛商學院教授、快樂學權威（《打造你想要的人生》作者）
        </div>
      </div>
    </div>

    <div class="sb-grid-2-wide" style="flex:1;">
      <div class="sb-card" data-step="1" style="padding:18px 24px; justify-content:space-between;">
        <h3 style="font-size:25px; margin-bottom:8px;">📉 金錢 vs. 主觀幸福感：邊際效用遞減曲線</h3>
        <svg viewBox="0 0 760 250" style="width:100%; height:auto; display:block; flex:1;">
          <rect x="64" y="54" width="232" height="154" fill="#EAF1FC" opacity="0.65" />
          <line x1="64" y1="208" x2="730" y2="208" stroke="#1A1A1A" stroke-width="3.5" stroke-linecap="round" />
          <line x1="64" y1="208" x2="64" y2="22" stroke="#1A1A1A" stroke-width="3.5" stroke-linecap="round" />
          <line x1="296" y1="24" x2="296" y2="208" stroke="#E53935" stroke-width="3" stroke-dasharray="8 7" />
          <rect x="202" y="14" width="188" height="32" rx="16" fill="#FDECEC" stroke="#E53935" stroke-width="2" />
          <text x="296" y="36" text-anchor="middle" font-size="18" font-weight="900" fill="#E53935">財務安全門檻</text>

          <path
            d="M 68 198 C 132 182, 200 94, 296 78 C 408 60, 560 56, 712 54"
            data-draw="1"
            fill="none"
            stroke="#1E64D8"
            stroke-width="5.5"
            stroke-linecap="round"
          />
          <circle cx="296" cy="78" r="9" fill="#E53935" stroke="#FFFFFF" stroke-width="3" />

          <text x="180" y="186" text-anchor="middle" font-size="18.5" font-weight="900" fill="#1E64D8">大幅「降低不快樂」</text>
          <text x="180" y="160" text-anchor="middle" font-size="16" font-weight="700" fill="#555">消除房租、溫飽與醫療焦慮</text>
          <text x="515" y="128" text-anchor="middle" font-size="19" font-weight="900" fill="#66635C">跨過安全線後曲線迅速趨平</text>
          <text x="515" y="156" text-anchor="middle" font-size="16.5" font-weight="700" fill="#66635C">1 億 → 10 億反增比較、守財焦慮與人際猜忌</text>

          <text x="726" y="236" text-anchor="end" font-size="18" font-weight="800" fill="#1A1A1A">財富 / 所得規模 →</text>
          <text x="24" y="118" text-anchor="middle" font-size="18" font-weight="800" fill="#1A1A1A" transform="rotate(-90 24 118)">主觀幸福感</text>
        </svg>
      </div>

      <div class="sb-card green" data-step="2" style="padding:20px 26px; justify-content:center;">
        <h3 style="color:var(--green); font-size:25px; margin-bottom:6px;">✨ 錢怎麼花才真的能變快樂？</h3>
        <div style="font-size:18.5px; color:var(--muted); font-weight:700; margin-bottom:14px;">
          Arthur Brooks 提出的 4 種正確花錢原則：
        </div>
        <ul style="gap:12px;">
          <li style="font-size:21px;"><strong>① 買體驗：</strong>與愛人、朋友共度難以取代的人生回憶。</li>
          <li style="font-size:21px;"><strong>② 買時間：</strong>外包瑣事、買回自主權與自由時間。</li>
          <li style="font-size:21px;"><strong>③ 存安全感：</strong>建立財務底氣與緊急預備金。</li>
          <li style="font-size:21px;"><strong>④ 去給予：</strong>利他與幫助他人，創造深層意義感。</li>
        </ul>
      </div>
    </div>
  `,
});
