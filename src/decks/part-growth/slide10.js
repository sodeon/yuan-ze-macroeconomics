import { createBoardSlide } from '../../boardSlide.js';

export const slide10 = createBoardSlide({
  id: 'pt-slide-10',
  title: '一張表打通四大成長模型，隨時拆頁插入各 Part！',
  eyebrow: '10 總結速查 · 四大成長理論 × 三大專題對照',
  eyebrowClass: 'ink',
  badgeRight: '📌 全課理論總收斂與嵌入地圖',
  time: '2 min',
  subtitle: '期中期末考一次背熟四套邏輯；實務上看懂台灣高儲蓄、貧富差距、AI 革命與台股護城河',
  source: '元智大學總體經濟學 Ch12｜本模組（Part T）可獨立講授，亦可依右側欄位拆入 Part 1 / Part 2 / Part 3',
  notes: {
    'step-0':
      '最後這張總表幫大家把四大成長理論一次收斂成速查表。',
    'step-1':
      '對學生來說，期中期末考前把這四列背熟，整個第十章《經濟成長理論》從 Harrod-Domar、Solow-Swan、AK 到 Romer 的演進脈絡就完全打通；最右欄也清楚標出每一組模型對應 Part 1、Part 2、Part 3 的嵌入點。',
    'step-2':
      '帶走一句話：出社會看投資與職涯，永遠先問自己——我正在做的事，是會報酬遞減的 Solow，還是能複利外溢的 AK × Romer？',
  },
  bodyHtml: `
    <div style="flex:1; display:flex; flex-direction:column; justify-content:space-between; min-height:0;">
      <table class="sb-table" data-step="1" style="font-size:20px;">
        <thead>
          <tr>
            <th style="width:17%;">成長理論（代表學者）</th>
            <th style="width:18%;">核心公式</th>
            <th style="width:16%;">資本報酬特性</th>
            <th style="width:22%;">長期預測（收斂 vs. 發散）</th>
            <th style="width:27%; background:var(--yzu-blue);">建議插入其他 Part 的位置</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b style="color:var(--red);">1. Harrod-Domar</b><br><span style="font-size:17px; color:var(--muted);">Harrod &amp; Domar</span></td>
            <td style="font-family:Georgia,serif; font-weight:800; font-size:21px;">g<sub>w</sub> = s / v = n</td>
            <td><span class="sb-tag red">固定比例</span><br><span style="font-size:17px; display:inline-block; margin-top:4px;">不能替代</span></td>
            <td><b>刃鋒不穩定</b>：稍偏即失業或過熱缺工</td>
            <td><b>Part 2（台灣總經）</b>：詮釋 9.37 兆超額儲蓄 × 少子化缺工矛盾</td>
          </tr>
          <tr>
            <td><b style="color:var(--blue);">2. Solow-Swan</b><br><span style="font-size:17px; color:var(--muted);">Solow（1987 諾獎）</span></td>
            <td style="font-family:Georgia,serif; font-weight:800; font-size:21px;">k̇ = sAf(k)−(n+δ)k</td>
            <td><span class="sb-tag blue">報酬遞減</span><br><span style="font-size:17px; display:inline-block; margin-top:4px;">MPK 越來越低</span></td>
            <td><b>收斂至 k*</b>：儲蓄僅水準效果；長期靠外生 A</td>
            <td><b>Part 1（歐美 vs. 亞洲）</b>Lucas Paradox；<b>Part 2</b> 解讀 AI 拉升 TFP</td>
          </tr>
          <tr>
            <td><b style="color:var(--purple);">3. AK 內生模型</b><br><span style="font-size:17px; color:var(--muted);">Rebelo / 廣義資本</span></td>
            <td style="font-family:Georgia,serif; font-weight:800; font-size:21px;">Y = AK<br>g = sA − δ</td>
            <td><span class="sb-tag purple">報酬固定</span><br><span style="font-size:17px; display:inline-block; margin-top:4px;">不遞減</span></td>
            <td><b>永不收斂（發散）</b>：儲蓄具成長率效果、強者恆強</td>
            <td><b>Part 1（錢的流動）</b>Piketty r&gt;g；<b>Part 3</b> 欣興/Ibiden vs. 霖宏護城河</td>
          </tr>
          <tr>
            <td><b style="color:var(--green);">4. 知識經濟 &amp; Romer</b><br><span style="font-size:17px; color:var(--muted);">Romer（2018 諾獎）</span></td>
            <td style="font-family:Georgia,serif; font-weight:800; font-size:21px;">g<sub>A</sub> = θ · γ · N</td>
            <td><span class="sb-tag green">規模報酬遞增</span><br><span style="font-size:17px; display:inline-block; margin-top:4px;">非敵對＋外溢</span></td>
            <td><b>內生永續成長</b>：研發人力、效率與專利驅動飛輪</td>
            <td><b>Part 2（成本牆與 Frontier）</b>自動化科研、AI 商業模式與少子化破局</td>
          </tr>
        </tbody>
      </table>

      <div class="sb-takeaway" data-step="2" style="margin-top:18px; font-size:22.5px;">
        帶走一句話：光砸有形資本終究會撞上遞減天花板（Solow）；唯有把資本升級為知識、研發與 AI 生產力 A（AK × Romer），才能進入複利起飛軌道！
      </div>
    </div>
  `,
});
