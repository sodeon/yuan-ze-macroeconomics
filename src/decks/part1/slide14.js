import { createBoardSlide, IMG_BASE } from '../../boardSlide.js';

export const slide14 = createBoardSlide({
  id: 'p1-slide-14',
  eyebrow: '12 真實人樣',
  eyebrowClass: 'green',
  title: '不只冷冰冰的數據：這行真正需要什麼樣的從業人員？',
  subtitle:
    '想服務資產破億的大老闆，做的不是 2C 業務話術，而是 2B 企業級的「長期深度信任」。',
  source:
    '高資產私人銀行從業真相｜經濟學視角：高資訊不對稱下的信任資本（Trust Capital）',
  notes: {
    'step-0':
      '這頁送給未來可能考慮進金融業的同學一個課本絕對不會寫的業界真相！',
    'step-1':
      '【互動提問】先指著上方插畫問大二生：「如果你是身家 5 億的企業老闆，你敢把家族資產交給左邊還是右邊？」大家看影視劇常誤以為私人銀行家要打扮得像時尚網紅、滿身名牌——在真實高資產市場剛好相反！',
    'step-2':
      '【左反例 vs 右高手】左側太過亮眼、走浮誇 2C 業務推銷路線，不但容易讓白手起家老闆與配偶立刻起戒心，急著報明牌、嘴不嚴更會瞬間出局；右側歷練沉穩、氣質專業可靠的資深女性顧問，像「企業財務長 ＋ 家庭醫師」般建立 2B 深度信任，先懂本業與家族焦慮、敢在狂熱時踩煞車，才能贏得十年託付！',
  },
  bodyHtml: `
    <div
      class="sb-art-frame"
      data-step="1"
      style="flex:0 0 320px; margin-bottom:16px; border-color:var(--ink);"
    >
      <div style="flex:1; min-height:0; display:flex; align-items:center; justify-content:center; background:#F8F7F4; overflow:hidden;">
        <img
          src="${IMG_BASE}/pb-persona-women-contrast.jpg"
          alt="浮誇 2C 業務路線 vs 沉穩專業 2B 資深女性顧問對比插圖"
          style="width:100%; height:100%; object-fit:contain;"
        />
      </div>
      <div class="sb-art-cap" style="font-size:21px; color:var(--ink); padding:9px 16px;">
        💬 課堂直覺測試：如果你是身家 5 億的企業老闆，你敢把家族資產交給左邊還是右邊？
      </div>
    </div>

    <div class="sb-grid-2" data-step="2">
      <div class="sb-card red" style="padding:18px 24px; border-top-width:9px; justify-content:center;">
        <h3 style="color:var(--red); font-size:25px; margin-bottom:10px;">
          ❌ 左側反例：太過亮眼／浮誇 2C 推銷路線
        </h3>
        <ul style="gap:10px;">
          <li style="font-size:21.5px; line-height:1.44;">
            <strong>過度搶眼與名牌堆砌：</strong>容易讓白手起家的企業老闆與配偶立刻起戒心（「賺我佣金穿這麼浮誇？懂實業嗎？」）。
          </li>
          <li style="font-size:21.5px; line-height:1.44;">
            <strong>2C 話術與嘴不嚴：</strong>急著報明牌、推高佣金結構債，隨口炫耀其他客戶名單 → 踩到隱私紅線直接出局！
          </li>
        </ul>
      </div>

      <div class="sb-card blue" style="padding:18px 24px; border-top-width:9px; justify-content:center;">
        <h3 style="color:var(--blue); font-size:25px; margin-bottom:10px;">
          ✅ 右側高手：歷練沉穩、專業可靠的資深顧問
        </h3>
        <ul style="gap:10px;">
          <li style="font-size:21.5px; line-height:1.44;">
            <strong>企業財務長 ＋ 家庭醫師的 2B 深度信任：</strong>氣質專業內斂、具「可託付感」，先花時間讀懂本業財報與家族隱憂。
          </li>
          <li style="font-size:21.5px; line-height:1.44;">
            <strong>敢踩煞車與絕對保密：</strong>市場狂熱時敢勸老闆先做防禦與稅務——幫躲過一次大跌，換來十年信任託付！
          </li>
        </ul>
      </div>
    </div>
  `,
});
