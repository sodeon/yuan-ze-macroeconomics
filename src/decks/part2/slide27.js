import { createBoardSlide } from '../../boardSlide.js';

export const slide27 = createBoardSlide({
  id: 'p2-slide-27',
  eyebrow: '27 附錄 · 原 Ch10 理論對照',
  eyebrowClass: 'blue',
  time: '附錄',
  title: '附錄：這堂 AI 專題與原 Ch10《經濟成長理論》對照表',
  subtitle: '保留原教案的核心總經直覺與模型脈絡，將較繁瑣的微積分推導留給課本自修',
  source: '留給課本自修：Harrod-Domar 刃鋒均衡推導、Peacock/Sato 政府投資微分方程、Solow Bernoulli 證明',
  notes:
    '這頁方便大家課後複習與對照教科書章節，所有原 Ch10 的經濟直覺都已經融入今天討論的真實案例裡。',
  bodyHtml: `
    <div data-step="1" style="flex:1; display:flex; flex-direction:column; justify-content:center;">
      <table class="sb-table">
        <thead>
          <tr>
            <th style="width:31%;">課堂討論主題</th>
            <th style="width:30%;">對應原 Ch10 / 總經理論</th>
            <th style="width:39%;">核心經濟直覺（免微積分版）</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1. /swarm 協作與寫程式轉型</td>
            <td><span class="sb-tag red">Schumpeter 創造性破壞（10.1）</span></td>
            <td>驗證迴圈最短的工作最先重組，舊流程逐步被新分工替代。</td>
          </tr>
          <tr>
            <td>2. SF Fed × Indeed 與台灣金融業數據</td>
            <td><span class="sb-tag blue">Harrod vs. Solow 中性技術（10.3.1）</span></td>
            <td>技術若能擴大產值與互補，總就業可成長；純替代則壓縮勞動需求。</td>
          </tr>
          <tr>
            <td>3. 職涯階梯斷裂與初階實作減少</td>
            <td><span class="sb-tag yellow">人力資本 H &amp; 邊做邊學（10.3.1–2）</span></td>
            <td>初階實作機會縮減，促使教育與企業重新設計人才養成路徑。</td>
          </tr>
          <tr>
            <td>4. 資安門檻翻轉與四家企業案例</td>
            <td><span class="sb-tag green">邊際成本下移 &amp; Missing Markets</span></td>
            <td>執行成本下降打開過去不划算的長尾市場，同時伴隨競爭與合規挑戰。</td>
          </tr>
          <tr>
            <td>5. 一人公司與 Cursor 人均產值</td>
            <td><span class="sb-tag purple">Coase 交易成本理論（廠商本質）</span></td>
            <td>內外部協調成本下降，讓精悍團隊與一人事業具備新的規模彈性。</td>
          </tr>
          <tr>
            <td>6. 荷蘭病、台美巴菲特指標與 GDP 分配</td>
            <td><span class="sb-tag red">結構失衡 × 估值思辨 × AK 模型</span></td>
            <td>出口強勢與資本集中並存，同時檢視經濟指標在跨國時代的侷限。</td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="sb-takeaway blue" data-step="2" style="margin-top:20px;">
      欲深入公式推導與動態模擬，請直接銜接獨立補充單元：Part T《四大經濟成長理論互動實驗室》。
    </div>
  `,
});
