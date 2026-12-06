import { createBoardSlide, IMG_BASE } from '../../boardSlide.js';

export const slide08 = createBoardSlide({
  id: 'p1-slide-08',
  eyebrow: '07 真實人樣',
  eyebrowClass: 'green',
  time: '5 min',
  title: '不只冷冰冰的數據：這行真正需要什麼樣的從業人員？',
  subtitle:
    '想服務資產破億的大老闆，做的不是 2C 業務話術，而是 2B 企業級的「長期深度信任」。',
  source: '高資產私人銀行從業真相｜經濟學視角：高資訊不對稱下的信任資本（Trust Capital）',
  notes: {
    'step-0':
      '這頁送給未來可能考慮進金融業的同學一個課本絕對不會寫的業界真相！',
    'step-1':
      '【互動提問】先指著上方插畫問大二生：「如果你是身家 5 億的工廠老闆，你敢把退休金交給左邊還是右邊？」大家看電影常以為私人銀行家一定要像超模、開跑車、穿滿身名牌——大錯特錯！',
    'step-2':
      '【反例 vs 真實高手】外表太光鮮像網紅、一坐下就報明牌、愛炫耀嘴不嚴（隱私是絕對紅線），老闆立刻起戒心。真正的高手「外表不用太好看，但要有可託付感」——沉穩低調、做 2B 企業級深度信任，花半年先聽懂本業財報與家族焦慮，更敢在市場狂熱時踩煞車！從總經看，信任資本能大幅降低金融中介的交易成本。',
  },
  bodyHtml: `
    <div
      class="sb-art-frame"
      data-step="1"
      style="flex:0 0 296px; margin-bottom:16px; border-color:var(--ink);"
    >
      <div style="flex:1; min-height:0; display:flex; align-items:center; justify-content:center; background:#F8F7F4; overflow:hidden;">
        <img
          src="${IMG_BASE}/pb-persona-contrast.jpg"
          alt="浮誇 2C 業務反例 vs 沉穩專業 2B 顧問人樣對比插圖"
          style="width:100%; height:100%; object-fit:contain;"
        />
      </div>
      <div class="sb-art-cap" style="font-size:18.5px; color:var(--ink);">
        💬 課堂直覺測試：如果你是身家 5 億的傳產工廠老闆，你敢把家族資產交給左邊還是右邊？
      </div>
    </div>

    <div class="sb-grid-2" data-step="2">
      <div class="sb-card red" style="padding:18px 24px; border-top-width:9px;">
        <h3 style="color:var(--red); font-size:24px; margin-bottom:10px;">
          ❌ 業界反例：為何「太搶眼／太業務」反而失敗？
        </h3>
        <ul style="gap:8px;">
          <li style="font-size:19.5px; line-height:1.42;">
            <strong>外表太光鮮像網紅、滿身名牌：</strong>白手起家老闆立刻起戒心（「你賺我佣金穿這麼浮誇？你懂實業嗎？」）。
          </li>
          <li style="font-size:19.5px; line-height:1.42;">
            <strong>2C 推銷思維：</strong>一坐下就報明牌、背話術、急著推高佣金結構債或保單，把客戶當月底業績數字。
          </li>
          <li style="font-size:19.5px; line-height:1.42;">
            <strong>愛炫耀、嘴不嚴：</strong>隨口提「我另一個上市老闆也買這檔」→ 隱私是絕對紅線，瞬間拉黑出局！
          </li>
        </ul>
      </div>

      <div class="sb-card blue" style="padding:18px 24px; border-top-width:9px;">
        <h3 style="color:var(--blue); font-size:24px; margin-bottom:10px;">
          ✅ 真實高手人樣：「企業財務長 ＋ 家庭醫師」
        </h3>
        <ul style="gap:8px;">
          <li style="font-size:19.5px; line-height:1.42;">
            <strong>外表不用太好看，但有「可託付感」：</strong>耐看、乾淨低調、沉穩不浮躁，讓人覺得把十億交給你很安心。
          </li>
          <li style="font-size:19.5px; line-height:1.42;">
            <strong>2B 顧問式深度信任：</strong>花半年先聽懂本業、財報、供應鏈與沒說出口的家族焦慮，不急著賣商品。
          </li>
          <li style="font-size:19.5px; line-height:1.42;">
            <strong>敢踩煞車的專業勇氣 ＋ 絕對保密：</strong>狂熱時敢勸老闆先做防禦與稅務——幫躲過一次大跌，換十年託付！
          </li>
        </ul>
      </div>
    </div>
  `,
});
