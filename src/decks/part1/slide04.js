import { createBoardSlide } from '../../boardSlide.js';

export const slide04 = createBoardSlide({
  id: 'p1-slide-04',
  eyebrow: '03 生態圖譜',
  eyebrowClass: 'blue',
  time: '4 min',
  title: '高資產客戶是一整個世界：裡面有「各式各樣的人種」',
  subtitle:
    '撕掉「開超跑、住豪宅」的單一標籤——現實中他們背景、脾氣、焦慮與理財需求天差地遠。',
  source: '高資產實務客群圖譜｜對應原 Ch10.3.1 人力資本 H 轉實體資本 K 與跨代累積路徑',
  notes: {
    'step-0':
      '千萬別用偶像劇想像「有錢人」——他們不是同一種人，而是一個完整、多元的平行世界。',
    'step-1':
      '帶過 6 種最常見的真實畫像：台灣最大宗其實是極度低調的傳產隱形冠軍（穿 Polo 衫開國產車、帳上數億）；接著是股權高度集中的科技新貴、重視名聲不分家的老錢家族、吃體力青春飯的頂尖專業與明星、多國稅務焦慮的全球公民，以及最容易踩雷的突然致富者。',
    'step-2':
      '【金句收尾】一位 65 歲彰化精密零件廠老闆、一位 35 歲新竹 IC 設計主管、與一位歐洲百年酒莊繼承人，雖然帳戶同樣有 1,000 萬美元，但他們怕的事情與需求完全是六個不同宇宙！',
  },
  bodyHtml: `
    <div data-step="1" style="display:grid; grid-template-columns:repeat(3, 1fr); gap:20px; flex:1; min-height:0;">
      <div class="sb-card blue" style="padding:18px 22px; border-top-width:9px;">
        <h3 style="font-size:24px; margin-bottom:8px;">🏭 1. 傳產隱形冠軍（台灣最大宗）</h3>
        <p style="font-size:19.5px; line-height:1.45;">
          精密機械、螺絲、紡織、化工出口商老闆。常穿 Polo 衫、開國產車，帳上動輒數億。<br />
          <strong style="color:var(--red);">痛點：</strong>企業與家產不分、二代不接班。
        </p>
      </div>

      <div class="sb-card green" style="padding:18px 22px; border-top-width:9px;">
        <h3 style="font-size:24px; margin-bottom:8px;">💻 2. 科技新貴與創辦人</h3>
        <p style="font-size:19.5px; line-height:1.45;">
          半導體、IC 設計、AI 軟體高管與創辦人。資產高度集中於單一公司股票與 RSU。<br />
          <strong style="color:var(--red);">痛點：</strong>單股波動大、高稅率、沒時間管錢。
        </p>
      </div>

      <div class="sb-card yellow" style="padding:18px 22px; border-top-width:9px;">
        <h3 style="font-size:24px; margin-bottom:8px;">🏛️ 3. 老錢家族（Old Money）</h3>
        <p style="font-size:19.5px; line-height:1.45;">
          跨三代以上望族、地主或百年企業後代，行事低調、高度重視家族名聲。<br />
          <strong style="color:var(--red);">痛點：</strong>不分家、防揮霍與婚姻財產外流。
        </p>
      </div>

      <div class="sb-card purple" style="padding:18px 22px; border-top-width:9px;">
        <h3 style="font-size:24px; margin-bottom:8px;">🩺 4. 頂尖專業與明星</h3>
        <p style="font-size:19.5px; line-height:1.45;">
          名醫、律所合夥人、外資高管、運動員與演藝明星。高現金流但吃個人體力與青春飯。<br />
          <strong style="color:var(--blue);">需求：</strong>急需將主動收入轉為被動資產。
        </p>
      </div>

      <div class="sb-card blue" style="padding:18px 22px; border-top-width:9px;">
        <h3 style="font-size:24px; margin-bottom:8px;">✈️ 5. 跨境移動的全球公民</h3>
        <p style="font-size:19.5px; line-height:1.45;">
          孩子在美念書、工廠在台或東南亞、資產分放新加坡與瑞士。<br />
          <strong style="color:var(--red);">痛點：</strong>多國稅務身分、匯率與地緣風險。
        </p>
      </div>

      <div class="sb-card red" style="padding:18px 22px; border-top-width:9px;">
        <h3 style="font-size:24px; margin-bottom:8px;">⚡ 6. 突然致富者（Sudden Wealth）</h3>
        <p style="font-size:19.5px; line-height:1.45;">
          賣掉公司套現、大筆土地都更或繼承巨額遺產，資產瞬間跳十倍。<br />
          <strong style="color:var(--red);">風險：</strong>心態跟不上暴富，最容易踩雷或被詐騙。
        </p>
      </div>
    </div>

    <div class="sb-takeaway" data-step="2">
      課堂金句：一位 65 歲彰化傳產老闆、一位 35 歲新竹 AI 創辦人、與一位歐洲百年酒莊繼承人——帳戶同樣 1,000 萬美元，<span style="color:#F4B400;">風險承受度卻是六個不同宇宙！</span>
    </div>
  `,
});
