import { IMG_BASE, createBoardSlide } from '../../boardSlide.js';

export const slide05 = createBoardSlide({
  id: 'pt-slide-05',
  title: 'Solow 剩餘（TFP）與「新古典三大現實打臉」',
  eyebrow: '05 Solow-Swan（2/2）· 課本 10.2.3 三大缺陷',
  eyebrowClass: 'blue',
  badgeRight: '📌 建議嵌入 Part 1 歐美vs亞洲 / Part 2 TFP',
  time: '2.5 min',
  subtitle: '模型把最強大的成長引擎 A 塞進外生黑盒子；更致命的是——全世界的熱錢根本沒流向窮國！',
  source: '對齊課本 Ch10.2.1（Solow Residual）與 Ch10.2.3（Slides 26–31：三大缺陷與絕對 vs. 相對收斂）',
  notes: {
    'step-0':
      '左邊先講 Solow 剩餘（全要素生產力 TFP）：扣掉資本 K 與勞動 N 的貢獻後，剩下佔成長最大塊的謎團就是技術進步 A。',
    'step-1':
      'Solow 謙虛稱它是「我們無知的度量衡」，而 Part 2 的 AI 革命正是史上最強一次拉升 A 的實戰現場！',
    'step-2':
      '右邊則是課本 10.2.3 的三大缺陷，特別點出第二點 Lucas Paradox：照 Solow 理論，窮國資本少、報酬率應該超高，有錢人該把錢匯去孟加拉建廠；但看 Part 1 高資產真實流向，全球資金全往美股與科技龍頭跑！這直接引爆下一代革命——AK 模型。',
  },
  bodyHtml: `
    <div class="sb-grid-2" style="align-items:stretch;">
      <div class="sb-card blue" data-step="1" style="justify-content:space-between;">
        <div>
          <span class="sb-tag blue" style="margin-bottom:10px;">成長會計：打開外生黑盒子</span>
          <h3>Solow 剩餘（全要素生產力 TFP）</h3>
          <div class="sb-formula blue" style="font-size:27px; margin:14px 0;">
            g<sub>Y</sub> = <span style="color:var(--red);">SR<sub>t</sub> (TFP)</span> + α·g<sub>K</sub> + (1−α)·g<sub>N</sub>
            <div class="sb-formula-sub">扣掉「多買機器 g_K」與「多雇勞工 g_N」，剩下的就是技術進步 A</div>
          </div>
        </div>

        <div style="background:var(--bg-paper); border-radius:16px; padding:16px 20px; border:2px solid var(--border);">
          <div style="font-size:19px; font-weight:900; margin-bottom:11px; color:var(--ink);">歷史長期人均產出成長來源拆解（美國實證概念）</div>
          <div style="display:flex; height:40px; border-radius:999px; overflow:hidden; font-size:19.5px; font-weight:900; color:#FFFFFF;">
            <div style="width:55%; background:var(--red); display:flex; align-items:center; justify-content:center;">TFP 技術剩餘 A (~55%+)</div>
            <div style="width:30%; background:var(--blue); display:flex; align-items:center; justify-content:center;">資本 K (~30%)</div>
            <div style="width:15%; background:#66635C; display:flex; align-items:center; justify-content:center;">勞動 N</div>
          </div>
          <div style="font-size:20px; font-weight:600; color:var(--muted); margin-top:10px; line-height:1.45;">
            Solow 坦承 A 是「外生掉下來的禮物」——<b>Part 2 的 AI 革命</b>，正是史上最強一次拉升 A 的實戰現場！
          </div>
        </div>

        <div class="sb-portrait blue" style="padding:12px 18px;">
          <img src="${IMG_BASE}/people/robert-lucas.jpg" alt="Robert Lucas" />
          <div>
            <div class="sb-portrait-name">Robert Lucas（盧卡斯）｜1995 諾貝爾獎</div>
            <div class="sb-portrait-desc">提出著名 <b>Lucas Paradox</b>：為什麼富國資本不流向缺錢的窮國？</div>
          </div>
        </div>
      </div>

      <div class="sb-card red" data-step="2" style="justify-content:space-between;">
        <div>
          <span class="sb-tag red" style="margin-bottom:10px;">課本 10.2.3 · 現實世界的三大打臉</span>
          <h3>新古典成長理論的三大缺陷</h3>
        </div>

        <div style="display:flex; flex-direction:column; gap:14px; flex:1; justify-content:center;">
          <div class="sb-kv red" style="margin:0;">
            <div class="sb-kv-label" style="color:var(--red);">① 跨國每人產出落差劇烈（十餘倍以上）</div>
            <div class="sb-kv-text">課本舉例：富國（美國）每人產出超越窮國（孟加拉）十餘倍，與「各國共用同一個生產函數」嚴重衝突。</div>
          </div>
          <div class="sb-kv blue" style="margin:0;">
            <div class="sb-kv-label" style="color:var(--blue);">② 窮國並無高資本報酬率（Lucas Paradox）</div>
            <div class="sb-kv-text">照報酬遞減推論，窮國 MPK 應最高並吸乾全球資金；現實卻相反——<b>Part 1 高資產資金全湧進成熟市場與美股龍頭！</b></div>
          </div>
          <div class="sb-kv yellow" style="margin:0;">
            <div class="sb-kv-label" style="color:var(--yellow);">③ 絕對收斂失敗 → 只存在「條件收斂」</div>
            <div class="sb-kv-text">窮國不會自動追上富國！只有制度、教育、法治與技術門檻相當的國家，才會收斂到同一條富裕軌道。</div>
          </div>
        </div>

        <div style="font-size:19.5px; font-weight:800; color:var(--ink); text-align:center; padding-top:8px;">
          👉 既然現實「不收斂、強者資本報酬不遞減」，就需要下一代模型：<b>AK 模型</b>！
        </div>
      </div>
    </div>
  `,
});
