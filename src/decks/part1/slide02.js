import { createBoardSlide } from '../../boardSlide.js';

export const slide02 = createBoardSlide({
  id: 'p1-slide-02',
  eyebrow: '01 台灣現況',
  eyebrowClass: 'red',
  title: '台灣貧富差距現況：從底層 50% 到極端頂端 0.01%',
  subtitle:
    '總經第一課先分清楚「年所得（流量）」與「淨資產（存量）」——台灣財富集中度遠高於日常體感。',
  source:
    '資料來源：World Inequality Database (WID 2024/2026)、行政院主計總處《110年家庭財富分配統計》',
  notes: {
    'step-0':
      '很多大二生以為「有錢就是年薪高」，但總體經濟學第一課要分清楚「流量（年所得）」和「存量（累積財富）」的巨大差異。',
    'step-1':
      '【左側五層財富結構】根據 WID 2024/2026 台灣財富資料庫與頂端分位推估：底層一半人口（Bottom 50%）合計只握有約 4.3% 的全國財富；前 10% 掌握約 60.9%；光是最頂端的 1% 就獨佔約 27.0%，而前 0.1% 約 10.5%、前 0.01% 極端富豪約佔 3.8%。',
    'step-2':
      '【右側主計總處官方實證】對照台灣官方《110 年家庭財富分配統計》：前 20% 家庭平均淨資產高達 5,133 萬，後 20% 僅 77 萬，差距達 66.9 倍（財富 Gini 係數 0.606）；但同年「年所得」差距只有 6.1 倍！這證明真正拉開階級的是長期資產存量，而不是單一年度的薪資流量。',
  },
  bodyHtml: `
    <div class="sb-grid-2-wide">
      <div class="sb-card red" data-step="1" style="justify-content:space-between;">
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
            <h3 style="color:var(--red); margin:0;">🇹🇼 台灣總財富五層集中度（WID）</h3>
            <span class="sb-tag red">存量分布</span>
          </div>

          <table class="sb-table" style="font-size:21.5px;">
            <thead>
              <tr>
                <th style="width:24%; padding:11px 16px;">財富階層</th>
                <th style="width:18%; padding:11px 16px;">財富占比</th>
                <th style="width:32%; padding:11px 16px;">視覺比例</th>
                <th style="width:26%; padding:11px 16px;">結構意義</th>
              </tr>
            </thead>
            <tbody>
              <tr style="background:var(--red-soft);">
                <td style="padding:11px 16px;"><strong style="color:var(--red);">Bottom 50%</strong></td>
                <td style="padding:11px 16px;"><strong style="color:var(--red);">~4.3%</strong></td>
                <td style="padding:11px 16px;">
                  <div class="sb-hbar-track" style="height:22px;">
                    <div class="sb-hbar-fill" style="width:7%; background:var(--red);"></div>
                  </div>
                </td>
                <td style="padding:11px 16px;">底層一半人口總和</td>
              </tr>
              <tr style="background:var(--blue-soft);">
                <td style="padding:11px 16px;"><strong style="color:var(--blue);">Top 10%</strong></td>
                <td style="padding:11px 16px;"><strong style="color:var(--blue);">~60.9%</strong></td>
                <td style="padding:11px 16px;">
                  <div class="sb-hbar-track" style="height:22px;">
                    <div class="sb-hbar-fill" style="width:92%; background:var(--blue);"></div>
                  </div>
                </td>
                <td style="padding:11px 16px;">掌握逾六成總財富</td>
              </tr>
              <tr>
                <td style="padding:11px 16px;"><strong>Top 1%</strong></td>
                <td style="padding:11px 16px;"><strong style="color:var(--yzu-blue);">~27.0%</strong></td>
                <td style="padding:11px 16px;">
                  <div class="sb-hbar-track" style="height:22px;">
                    <div class="sb-hbar-fill" style="width:42%; background:var(--yzu-blue);"></div>
                  </div>
                </td>
                <td style="padding:11px 16px;">高資產核心主力</td>
              </tr>
              <tr>
                <td style="padding:11px 16px;"><strong>Top 0.1%</strong></td>
                <td style="padding:11px 16px;"><strong style="color:var(--purple);">~10.5%</strong></td>
                <td style="padding:11px 16px;">
                  <div class="sb-hbar-track" style="height:22px;">
                    <div class="sb-hbar-fill" style="width:18%; background:var(--purple);"></div>
                  </div>
                </td>
                <td style="padding:11px 16px;">WID 頂端分位推估</td>
              </tr>
              <tr>
                <td style="padding:11px 16px;"><strong>Top 0.01%</strong></td>
                <td style="padding:11px 16px;"><strong style="color:var(--ink);">~3.8%</strong></td>
                <td style="padding:11px 16px;">
                  <div class="sb-hbar-track" style="height:22px;">
                    <div class="sb-hbar-fill" style="width:7%; background:var(--ink);"></div>
                  </div>
                </td>
                <td style="padding:11px 16px;">極端頂端分位推估</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="sb-kv" style="margin:14px 0 0; border-left:5px solid var(--red);">
          <div class="sb-kv-text">
            <strong>對比震撼：</strong>最頂端 <strong>0.01%</strong> 少數家族握有的財富（~3.8%），幾乎逼近底層 <strong>50%</strong> 一半台灣人的總和（~4.3%）。
          </div>
        </div>
      </div>

      <div class="sb-card blue" data-step="2" style="justify-content:space-between;">
        <div>
          <h3 style="color:var(--blue); margin-bottom:14px;">📊 主計總處《110 年家庭財富分配》</h3>

          <div class="sb-kv red" style="text-align:center; padding:20px 18px; margin-bottom:16px;">
            <div class="sb-kv-label" style="color:var(--red); font-size:21px;">前 20% vs. 後 20% 家庭淨資產倍數</div>
            <div class="sb-big-num" style="color:var(--red); margin:6px 0;">66.9 倍</div>
            <div class="sb-kv-text" style="font-size:22px;">
              前 20% 平均 <strong>5,133 萬</strong> vs. 後 20% 僅 <strong>77 萬</strong>
            </div>
          </div>

          <div style="display:grid; grid-template-columns:1fr 1fr; gap:14px; margin-bottom:16px;">
            <div class="sb-kpi-tile" style="border-color:var(--blue); background:var(--blue-soft);">
              <div class="sb-kpi-val" style="color:var(--blue); font-size:38px;">0.606</div>
              <div class="sb-kpi-lbl" style="font-size:21px; color:var(--ink);">財富 Gini 係數</div>
            </div>
            <div class="sb-kpi-tile" style="border-color:var(--border);">
              <div class="sb-kpi-val" style="color:var(--ink); font-size:38px;">6.1 倍</div>
              <div class="sb-kpi-lbl" style="font-size:21px; color:var(--muted);">同年「年所得」差距</div>
            </div>
          </div>
        </div>

        <div class="sb-kv blue" style="margin:0; border-left:5px solid var(--blue);">
          <div class="sb-kv-label" style="color:var(--blue); font-size:21px;">💡 總經第一課：存量遠大於流量</div>
          <div class="sb-kv-text">
            年薪（流量）差距只有 <strong>6.1 倍</strong>，但房產與股權經年累月複利滾出的淨資產（存量）差距高達 <strong>66.9 倍</strong>！
          </div>
        </div>
      </div>
    </div>
  `,
});
