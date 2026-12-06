import { createBoardSlide } from '../../boardSlide.js';

export const slide10 = createBoardSlide({
  id: 'p1-slide-10',
  eyebrow: '09 Entry Gate',
  eyebrowClass: 'blue',
  title: '誰才 Qualify 高資產？全球門檻與台灣「12.3 萬人真相」',
  subtitle:
    '私人銀行看的不只是「含自住房的總身家」，更核心的是「可投資金融資產（Investable Assets）」。',
  source:
    '資料來源：中信銀 × BCG《臺灣超高資產客群財富洞察報告》、金管會「財管 2.0」認定標準',
  notes: {
    'step-0':
      '現在揭曉開場暖身題的答案，同時建立金融界最重要的常識：總身家不等於可投資金融資產。',
    'step-1':
      '【左側 4 階梯＋台灣 12.3 萬人】全球私行以「可投資金融資產」分 4 階：100 萬美元（約 3,200 萬台幣）才是 HNWI 私行入場券；3,000 萬美元（10 億台幣起跳）是 UHNWI 家族辦公室層級。而台灣淨資產破億高達 12.3 萬人（2029 年預估達 15.5 萬人），淨資產 ≥ 10 億約 8,000 人——相當於每 190 個台灣人就有 1 位億萬富翁！',
    'step-2':
      '【金管會財管 2.0】提醒同學：台北很多家庭房子值 4,000 萬，但房子要自己住，不算可投資資產！所以金管會財管 2.0 將「不含自住房的可投資資產 ≥ 1 億台幣」（或該行放 3,000 萬＋1 億聲明）設為富豪戶法定門檻。台灣長期高儲蓄率（s）與出口順差累積出龐大民間資本池。',
  },
  bodyHtml: `
    <div class="sb-grid-2-wide">
      <div class="sb-card" data-step="1" style="justify-content:space-between;">
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <h3 style="margin:0; font-size:27px;">全球私人銀行 4 階梯（可投資金融資產）</h3>
            <span class="sb-tag blue">Entry Gate = USD 1M</span>
          </div>
          <table class="sb-table" style="font-size:21px;">
            <thead>
              <tr>
                <th style="width:24%; padding:11px 14px;">層級</th>
                <th style="width:23%; padding:11px 14px;">國際門檻（美元）</th>
                <th style="width:22%; padding:11px 14px;">約合台幣</th>
                <th style="width:31%; padding:11px 14px;">主要服務模式</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style="padding:10px 14px;"><strong>Mass Affluent</strong></td>
                <td style="padding:10px 14px;">10 萬 ~ 100 萬</td>
                <td style="padding:10px 14px;">300 萬 ~ 3,000 萬</td>
                <td style="padding:10px 14px;">銀行財管 VIP、基金 / 保單</td>
              </tr>
              <tr style="background:var(--blue-soft);">
                <td style="padding:10px 14px;"><strong style="color:var(--blue);">HNWI（高資產）</strong></td>
                <td style="padding:10px 14px;"><strong>100 萬 ~ 500 萬</strong></td>
                <td style="padding:10px 14px;">3,200 萬 ~ 1.6 億</td>
                <td style="padding:10px 14px;"><strong>私行入場券</strong>、專屬配置</td>
              </tr>
              <tr>
                <td style="padding:10px 14px;"><strong style="color:var(--blue);">VHNW（極高資產）</strong></td>
                <td style="padding:10px 14px;"><strong>500 萬 ~ 3,000 萬</strong></td>
                <td style="padding:10px 14px;">1.6 億 ~ 9.6 億</td>
                <td style="padding:10px 14px;">客製配置、信託、私募配額</td>
              </tr>
              <tr style="background:var(--red-soft);">
                <td style="padding:10px 14px;"><strong style="color:var(--red);">UHNWI（超高資產）</strong></td>
                <td style="padding:10px 14px;"><strong style="color:var(--red);">3,000 萬以上</strong></td>
                <td style="padding:10px 14px;"><strong style="color:var(--red);">10 億起跳</strong></td>
                <td style="padding:10px 14px;">單一 / 聯合家族辦公室</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="sb-kv" style="margin:12px 0 0; border-left:5px solid var(--blue);">
          <div class="sb-kv-text" style="font-size:21.5px;">
            <strong>金融界常識：</strong>台北自住房值 4,000 萬不算「可投資資產」——房子要自己住，無法拿去配置債券或私募基金。
          </div>
        </div>
      </div>

      <div style="display:flex; flex-direction:column; gap:18px; min-height:0;">
        <div class="sb-card blue" data-step="1" style="flex:1.08; justify-content:center;">
          <h3 style="color:var(--blue); margin-bottom:6px;">🇹🇼 台灣淨資產破億人口</h3>
          <div style="display:flex; align-items:baseline; gap:14px; margin-bottom:10px;">
            <div class="sb-big-num" style="color:var(--blue);">12.3 萬人</div>
            <span class="sb-tag blue">2029 預估 15.5 萬</span>
          </div>
          <ul style="gap:8px;">
            <li style="font-size:22px;">個人淨資產 ≥ 10 億台幣：約 <strong>8,000 人</strong></li>
            <li style="font-size:22px;">
              體感換算：<strong style="color:var(--red);">每 190 個台灣人就有 1 位億萬富翁！</strong>
            </li>
          </ul>
        </div>

        <div class="sb-card yellow" data-step="2" style="flex:0.95; justify-content:center; background:#FFFDF5;">
          <h3 style="color:#8A5D00; margin-bottom:8px;">⚖️ 金管會「財管 2.0」法定門檻</h3>
          <ul style="gap:8px;">
            <li style="font-size:21.5px;">可投資金融資產及保險價值淨值 ≥ <strong>新台幣 1 億元</strong>（不含自住房）</li>
            <li style="font-size:21.5px;">或在該行存放 ≥ <strong>3,000 萬元</strong> ＋ 提供總計 1 億元財力聲明</li>
          </ul>
          <div style="margin-top:10px; font-size:21px; font-weight:800; color:#8A5D00;">
            → 跨過此線，才具資格投資頂級私募商品。
          </div>
        </div>
      </div>
    </div>
  `,
});
