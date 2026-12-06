import { createBoardSlide } from '../../boardSlide.js';

export const slide09 = createBoardSlide({
  id: 'p1-slide-09',
  eyebrow: '08 生態圖譜',
  eyebrowClass: 'blue',
  title: '高資產世界生態：6 種人種 × 職業運動員破產實證',
  subtitle:
    '撕掉「開超跑、住豪宅」的單一標籤——就算年薪數億，沒有資產管理紀律一樣迅速歸零。',
  source:
    '資料來源：高資產實務客群圖譜、Sports Illustrated、NBER 職業運動員財務破產研究',
  notes: {
    'step-0':
      '千萬別用偶像劇想像「有錢人」——他們不是同一種人，而是一個背景、脾氣與焦慮天差地遠的平行世界。',
    'step-1':
      '【六種真實畫像】台灣最大宗是極度低調的傳產隱形冠軍（穿 Polo 衫、帳上數億）；接著是股權集中的科技新貴、重視名聲不分家的老錢家族、吃體力青春飯的頂尖專業與明星、多國稅務焦慮的全球公民，以及最容易踩雷的突然致富者。',
    'step-2':
      '【美國職業運動員破產警鐘】特別看第四與第六類的交集！根據 Sports Illustrated 與 NBER 統計：高達 78% 的 NFL 球員在退休 2 年內陷入財務危機或破產，60% 的 NBA 球員在退休 5 年內破產！這是最震撼的實證——「高收入流量 ≠ 永續財富存量」，高薪若沒有轉成穩健資產配置，退休瞬間歸零！',
  },
  bodyHtml: `
    <div data-step="1" style="display:grid; grid-template-columns:repeat(3, 1fr); gap:16px; flex:1; min-height:0;">
      <div class="sb-card blue" style="padding:16px 20px; border-top-width:9px;">
        <h3 style="font-size:24px; margin-bottom:6px;">🏭 1. 傳產隱形冠軍（台灣大宗）</h3>
        <p style="font-size:21px; line-height:1.42;">
          精密機械、螺絲、紡織出口商，低調穿 Polo 衫但帳上數億。<strong style="color:var(--red);">痛點：</strong>家產與公司不分、二代不接班。
        </p>
      </div>

      <div class="sb-card green" style="padding:16px 20px; border-top-width:9px;">
        <h3 style="font-size:24px; margin-bottom:6px;">💻 2. 科技新貴與創辦人</h3>
        <p style="font-size:21px; line-height:1.42;">
          半導體、IC 設計、AI 高管，身家綁定單一股票與 RSU。<strong style="color:var(--red);">痛點：</strong>單股波動大、高稅率、沒時間管錢。
        </p>
      </div>

      <div class="sb-card yellow" style="padding:16px 20px; border-top-width:9px;">
        <h3 style="font-size:24px; margin-bottom:6px;">🏛️ 3. 老錢家族（Old Money）</h3>
        <p style="font-size:21px; line-height:1.42;">
          跨三代以上望族、地主或百年企業後代，重視家族名聲。<strong style="color:var(--red);">痛點：</strong>不分家、防揮霍與婚姻外流。
        </p>
      </div>

      <div class="sb-card purple" style="padding:16px 20px; border-top-width:9px;">
        <h3 style="font-size:24px; margin-bottom:6px;">🩺 4. 頂尖專業與職業明星</h3>
        <p style="font-size:21px; line-height:1.42;">
          名醫、律所合夥人、職業運動員與演藝明星，吃體力青春飯。<strong style="color:var(--blue);">需求：</strong>急需將高薪轉為被動資產。
        </p>
      </div>

      <div class="sb-card blue" style="padding:16px 20px; border-top-width:9px;">
        <h3 style="font-size:24px; margin-bottom:6px;">✈️ 5. 跨境移動的全球公民</h3>
        <p style="font-size:21px; line-height:1.42;">
          孩子留美、工廠在台或東南亞、資產分放星瑞。<strong style="color:var(--red);">痛點：</strong>多國稅務身分、匯率與地緣風險。
        </p>
      </div>

      <div class="sb-card red" style="padding:16px 20px; border-top-width:9px;">
        <h3 style="font-size:24px; margin-bottom:6px;">⚡ 6. 突然致富者（Sudden Wealth）</h3>
        <p style="font-size:21px; line-height:1.42;">
          賣公司套現、都更分回或繼承巨額遺產，身家瞬間跳十倍。<strong style="color:var(--red);">風險：</strong>心態失衡，最容易踩雷受騙。
        </p>
      </div>
    </div>

    <div
      data-step="2"
      style="margin-top:16px; background:#FFF8F0; border:3.5px solid var(--red); border-radius:22px; padding:16px 24px; display:flex; align-items:center; justify-content:space-between; gap:24px; flex-shrink:0;"
    >
      <div style="display:flex; gap:14px; flex-shrink:0;">
        <div style="background:var(--red); color:#FFFFFF; border-radius:16px; padding:12px 20px; text-align:center;">
          <div style="font-size:34px; font-weight:900; line-height:1.05;">78%</div>
          <div style="font-size:21px; font-weight:800; margin-top:4px;">NFL 退休 2 年內破產／危機</div>
        </div>
        <div style="background:var(--yzu-yellow); color:var(--ink); border-radius:16px; padding:12px 20px; text-align:center;">
          <div style="font-size:34px; font-weight:900; line-height:1.05;">60%</div>
          <div style="font-size:21px; font-weight:800; margin-top:4px;">NBA 退休 5 年內破產</div>
        </div>
      </div>

      <div style="flex:1;">
        <div style="font-size:22px; font-weight:900; color:var(--red); margin-bottom:4px;">
          🏀 美國職業運動員破產警鐘（Sports Illustrated / NBER）
        </div>
        <div style="font-size:21.5px; font-weight:700; line-height:1.42; color:var(--ink);">
          實證證明<strong>「高收入流量 ≠ 永續財富存量」</strong>——缺乏資產隔離與紀律配置，高薪停發瞬間財富即歸零。
        </div>
      </div>
    </div>
  `,
});
