import { createBoardSlide } from '../../boardSlide.js';

export const slide06 = createBoardSlide({
  id: 'p1-slide-06',
  eyebrow: '05 底層機制',
  eyebrowClass: 'red',
  title: '為什麼資本主義下，「錢的流動」必然拉大貧富差距？',
  subtitle:
    '這不是因為誰比較邪惡，而是現代貨幣與企業體系的「資金管線結構（Cantillon Effect）」決定的必然結果。',
  source: '資料來源：Federal Reserve DFA / SCF；坎蒂隆效應（Cantillon Effect）與資產價格傳導管道',
  notes: {
    'step-0':
      '請同學用「水管」想像總體經濟的錢怎麼流——古典理論假設貨幣中立（錢多一倍、物價薪資一起漲一倍），但現實世界的錢是分層流動的。',
    'step-1':
      '【四階段管線】政府印鈔救市、做建設標案或降息放水，錢不會平均掉在每個大二生戶頭，必定先經過大企業與金融體系；企業由大股東與富人主宰，員工領固定薪資、超額利潤與股價估值暴增歸股東；Fed 統計美國 Top 10% 持有近 90% 股票（Top 1% 逾一半），股市大漲九成紅利自動流向頂端！',
    'step-2':
      '【景氣循環不對稱痛感】更殘酷的是景氣反轉時：通膨來襲，基層食衣住行佔所得 70%+、購買力直接腰斬，富人房租與企業定價反而上調；景氣衰退，基層裁員賤賣資產，富人手握現金與質借額度反而趁崩盤低檔抄底！對照原 Ch10.3.2 AK 模型，初期資本優勢會不斷放大。',
  },
  bodyHtml: `
    <div data-step="1" style="display:grid; grid-template-columns: 1fr 44px 1fr 44px 1fr 44px 1fr; align-items:stretch; gap:0; margin-bottom:20px;">
      <div class="sb-card blue" style="padding:18px 20px; border-top-width:9px;">
        <span class="sb-tag blue" style="align-self:flex-start; margin-bottom:8px;">STEP 1｜源頭</span>
        <h3 style="font-size:25px; margin-bottom:8px;">🏛️ 政府放水／財政</h3>
        <p style="font-size:21.5px; line-height:1.45; color:#222;">
          救市印鈔、公共標案、產業補貼與降息寬鬆——錢不會平均掉在路人頭上。
        </p>
      </div>

      <div style="display:flex; align-items:center; justify-content:center;">
        <svg viewBox="0 0 44 40" style="width:44px; height:40px;">
          <path d="M 4 20 L 34 20 M 24 10 L 36 20 L 24 30" data-draw="1" fill="none" stroke="#E53935" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </div>

      <div class="sb-card blue" style="padding:18px 20px; border-top-width:9px;">
        <span class="sb-tag blue" style="align-self:flex-start; margin-bottom:8px;">STEP 2｜必經管線</span>
        <h3 style="font-size:25px; margin-bottom:8px;">🏢 先經過企業體系</h3>
        <p style="font-size:21.5px; line-height:1.45; color:#222;">
          銀行優先放貸給大企業；標案與補貼先流進供應鏈與企業資本支出。
        </p>
      </div>

      <div style="display:flex; align-items:center; justify-content:center;">
        <svg viewBox="0 0 44 40" style="width:44px; height:40px;">
          <path d="M 4 20 L 34 20 M 24 10 L 36 20 L 24 30" data-draw="1" fill="none" stroke="#E53935" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </div>

      <div class="sb-card red" style="padding:18px 20px; border-top-width:9px;">
        <span class="sb-tag red" style="align-self:flex-start; margin-bottom:8px;">STEP 3｜分配結構</span>
        <h3 style="font-size:25px; margin-bottom:8px;">👔 企業由富人主宰</h3>
        <p style="font-size:21.5px; line-height:1.45; color:#222;">
          員工領<strong>固定薪資</strong>；擴張帶來的超額利潤與估值暴增，歸<strong>大股東與資本方</strong>。
        </p>
      </div>

      <div style="display:flex; align-items:center; justify-content:center;">
        <svg viewBox="0 0 44 40" style="width:44px; height:40px;">
          <path d="M 4 20 L 34 20 M 24 10 L 36 20 L 24 30" data-draw="1" fill="none" stroke="#E53935" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </div>

      <div class="sb-card red" style="padding:18px 20px; border-top-width:9px; background:#FFF8F8;">
        <span class="sb-tag red" style="align-self:flex-start; margin-bottom:8px;">STEP 4｜股市歸宿</span>
        <h3 style="font-size:25px; margin-bottom:8px; color:var(--red);">📈 九成紅利歸頂端</h3>
        <p style="font-size:21.5px; line-height:1.45; color:#222;">
          美國 <strong>Top 10% 持有近 90% 股票</strong>（Top 1% 逾一半），股市創高紅利自動流向頂端。
        </p>
      </div>
    </div>

    <div class="sb-grid-2" data-step="2">
      <div class="sb-card green" style="justify-content:center;">
        <h3 style="color:var(--green);">☀️ 景氣好／貨幣寬鬆時：資產倍數拉開</h3>
        <ul>
          <li>富人手握企業股權、股票與精華房產，資產隨資金行情<strong>倍數上漲</strong>。</li>
          <li>一般受薪族薪資緩步微調，等錢流到薪水袋時，房價與資產價格早就先漲完。</li>
        </ul>
      </div>

      <div class="sb-card red" style="justify-content:center; background:#FFFDFD;">
        <h3 style="color:var(--red);">🌧️ 經濟不佳（通膨或衰退）：窮人比富人更痛</h3>
        <ul>
          <li><strong>通膨來襲：</strong>基層食衣住行佔所得 <strong>70%+</strong>、無抗通膨資產，購買力縮水；富人房租與企業定價反能轉嫁。</li>
          <li><strong>景氣衰退：</strong>基層面臨裁員、被迫賤賣資產；富人手握現金與質借額度，反而在崩盤時<strong>低檔抄底</strong>！</li>
        </ul>
      </div>
    </div>
  `,
});
