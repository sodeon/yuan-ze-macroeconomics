import { createBoardSlide, IMG_BASE } from '../../boardSlide.js';

export const slide16 = createBoardSlide({
  id: 'p1-slide-16',
  eyebrow: '14 穩健底盤',
  eyebrowClass: 'blue',
  title: '守成派解密：為何穩健目標偏偏鎖在「7% ~ 8%」？',
  subtitle:
    '不是隨口喊的數字，而是由「預期通膨 ＋ 每年提領 ＋ 稅費」精算出的家族永續平衡點。',
  source:
    '原 Ch10.4 Fisher 方程式（i = r + πᵉ）與 Tobin 貨幣成長模型｜經典 4% Rule 與 72 法則',
  notes: {
    'step-0':
      '為什麼私行簡報和家族憲法裡，守成派的長期目標總是不約而同鎖在 7% 到 8%？這其實是一道非常優雅的總經算式！',
    'step-1':
      '【算給學生看】假設一個家族有 3 億台幣，每年提領 3.5%（約 1,050 萬）當全家生活費，加上 2.5%~3% 預期通膨（守住購買力）與 ~1% 稅負及管理費，合計就是 7%~8%！只要投資組合長期穩穩做到 7~8%，他們就能「每年花一千萬，而且 50 年後實質本金一毛沒少」！同時點破定存 1.7% 扣掉通膨其實是 -0.8%（抱現金＝慢性變窮），以及虧 50% 要漲 100% 才回本的不對稱風險。',
    'step-2':
      '【原 Ch10.4 銜接】帶出底部兩位大師：Irving Fisher 的費雪方程式 i = r + πᵉ 提醒我們要看實質報酬，James Tobin 的貨幣成長模型也指出過度抱現金會排擠資本累積——這正是為何有錢人絕不會把幾億現金放銀行定存！',
  },
  bodyHtml: `
    <div
      data-step="1"
      style="display:flex; align-items:center; justify-content:space-between; gap:12px; background:#FFFFFF; border:3.5px solid var(--blue); border-radius:22px; padding:12px 20px; margin-bottom:14px; flex-shrink:0;"
    >
      <div style="flex:1; text-align:center; background:var(--red-soft); border-radius:14px; padding:10px 12px;">
        <div style="font-size:32px; font-weight:900; color:var(--red);">2.5% ~ 3%</div>
        <div style="font-size:21px; font-weight:800; color:var(--ink); margin-top:2px;">預期通膨（πᵉ）</div>
      </div>
      <div style="font-size:30px; font-weight:900; color:var(--blue);">＋</div>
      <div style="flex:1; text-align:center; background:var(--blue-soft); border-radius:14px; padding:10px 12px;">
        <div style="font-size:32px; font-weight:900; color:var(--blue);">3.5% ~ 4%</div>
        <div style="font-size:21px; font-weight:800; color:var(--ink); margin-top:2px;">年度提領（4% Rule）</div>
      </div>
      <div style="font-size:30px; font-weight:900; color:var(--blue);">＋</div>
      <div style="flex:0.75; text-align:center; background:var(--bg-paper); border-radius:14px; padding:10px 12px;">
        <div style="font-size:32px; font-weight:900; color:var(--muted);">~1%</div>
        <div style="font-size:21px; font-weight:800; color:var(--ink); margin-top:2px;">稅負與費率</div>
      </div>
      <div style="font-size:30px; font-weight:900; color:var(--blue);">＝</div>
      <div style="flex:1.15; text-align:center; background:var(--yzu-blue); color:#FFFFFF; border-radius:14px; padding:10px 14px;">
        <div style="font-size:34px; font-weight:900; color:#F4B400;">7% ~ 8%</div>
        <div style="font-size:21px; font-weight:800; margin-top:2px;">本金永續名目報酬</div>
      </div>
    </div>

    <div class="sb-grid-2" data-step="1" style="flex:1;">
      <div class="sb-card" style="padding:18px 24px; justify-content:center;">
        <h3 style="font-size:26px; margin-bottom:10px;">📐 數學的魔力與殘酷</h3>
        <ul style="gap:9px;">
          <li style="font-size:21.5px; line-height:1.42;">
            <strong>為何不能抱定存（1.7%）？</strong>扣掉 2.5% 通膨實質為 <strong style="color:var(--red);">-0.8%</strong>——抱現金等於慢性變窮。
          </li>
          <li style="font-size:21.5px; line-height:1.42;">
            <strong>72 法則複利：</strong>1 億穩健 7.5%，約 <strong style="color:var(--blue);">9.6 年自動翻倍變 2 億</strong>。
          </li>
          <li style="font-size:21.5px; line-height:1.42;">
            <strong>不對稱虧損：</strong>1 億虧 50% 剩 5,000 萬，須大漲 <strong style="color:var(--red);">100%</strong> 才回本！
          </li>
        </ul>
      </div>

      <div class="sb-card blue" style="padding:18px 24px; justify-content:center;">
        <h3 style="font-size:26px; color:var(--blue); margin-bottom:10px;">🧰 實務如何組出穩健 7% ~ 8%？</h3>
        <ul style="gap:9px;">
          <li style="font-size:21.5px; line-height:1.42;">
            <strong>投資級債券 / 私募信貸：</strong>提供 <strong>5% ~ 8%</strong> 穩定票息底盤。
          </li>
          <li style="font-size:21.5px; line-height:1.42;">
            <strong>全球大型龍頭股息 / 指數：</strong>長期名目 <strong>8% ~ 10%</strong> 抗通膨引擎。
          </li>
          <li style="font-size:21.5px; line-height:1.42;">
            <strong>核心收租不動產 / 基礎建設：</strong>具通膨轉嫁能力與低相關性，壓低波動。
          </li>
        </ul>
      </div>
    </div>

    <div class="sb-grid-2" data-step="2" style="margin-top:14px; flex:0 0 auto;">
      <div class="sb-portrait" style="padding:12px 18px;">
        <img src="${IMG_BASE}/people/irving-fisher.jpg" alt="Irving Fisher" style="width:100px; height:100px;" />
        <div>
          <div class="sb-portrait-name" style="font-size:23px;">Irving Fisher（費雪）</div>
          <div class="sb-portrait-desc">原 Ch10.4｜Fisher 方程式 <strong>i = r + πᵉ</strong>：名目報酬須先扣預期通膨。</div>
        </div>
      </div>

      <div class="sb-portrait" style="padding:12px 18px;">
        <img src="${IMG_BASE}/people/james-tobin.jpg" alt="James Tobin" style="width:100px; height:100px;" />
        <div>
          <div class="sb-portrait-name" style="font-size:23px;">James Tobin（托賓）</div>
          <div class="sb-portrait-desc">原 Ch10.4｜Tobin 貨幣成長模型：過度持有現金會排擠實質資本累積。</div>
        </div>
      </div>
    </div>
  `,
});
