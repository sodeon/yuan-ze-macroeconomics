import { IMG_BASE, createBoardSlide } from '../../boardSlide.js';

export const slide10 = createBoardSlide({
  id: 'p2-slide-10',
  eyebrow: '10 Part C · 資安經濟不等式 × Live 互動滑桿',
  eyebrowClass: 'red',
  badgeRight: '互動模擬 · R 重置',
  time: '3 min',
  title: '第二層視角：從「資安（Security）」看經濟不等式如何翻轉',
  subtitle: '資安設計的原則不是「絕對無法破解」，而是「破解成本遠高於利益」——拖動滑桿見證同一條成本曲線如何改寫攻防與商機',
  source: '參考：IBM X-Force 威脅情報 × 熊彼特創造性破壞概念（原 Ch10.1）',
  notes:
    '現在進入第二層。資安本質上是一道經濟題：只要讓攻擊者投入的成本遠高於戰利品，系統在實務上就是安全的。現場可以分三步拖動滑桿：停在 100% 時資安安全、長尾服務虧錢；拉到 25% 時左邊資安先破防（成本跌破 15 萬）、右邊商機還在虧錢；拉到 5% 時右邊瞬間解鎖正利潤！同一套邊際成本下降邏輯，在暗面打破資安保護牆，在明面則催生過去不划算的新商業模式。',
  bodyHtml: `
    <div style="display:flex; flex-direction:column; gap:18px; flex:1; min-height:0;">
      <div class="sb-card dark" data-step="1" data-interactive="true" style="padding:18px 28px; flex-direction:row; align-items:center; justify-content:space-between; gap:30px; flex-shrink:0;">
        <div style="min-width:440px;">
          <div style="font-size:19.5px; color:#86EFAC; font-weight:800; letter-spacing:0.6px;">LIVE 互動模擬（拖曳滑桿或點擊情境按鈕）</div>
          <div style="font-size:25px; font-weight:900; margin-top:4px;">AI 認知執行成本：<span id="p2-sim-val" style="color:#86EFAC;">100%（傳統人力時代）</span></div>
        </div>
        <div class="sb-sim-ctrl" style="flex:1;">
          <input type="range" id="p2-sim-slider" class="sb-slider" min="5" max="100" value="100" step="5" style="accent-color:#22C55E;" />
          <div style="display:flex; justify-content:space-between; font-size:19px; color:#D4D0C8; font-weight:700;">
            <span>← 5%（AI 邊際成本趨近於零）</span>
            <span>50%</span>
            <span>100%（傳統純人力） →</span>
          </div>
        </div>
        <div class="sb-preset-row" style="margin-top:0; flex-shrink:0;">
          <button type="button" class="sb-preset-btn active" data-preset="100">100% 傳統</button>
          <button type="button" class="sb-preset-btn" data-preset="25">25% 破防</button>
          <button type="button" class="sb-preset-btn" data-preset="5">5% AI 解鎖</button>
        </div>
      </div>

      <div class="sb-grid-2" data-step="1" style="flex:1; min-height:0;">
        <div class="sb-card blue" id="p2-sim-sec-card" style="justify-content:space-between;">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span class="sb-tag blue" id="p2-sim-sec-tag">視角 A · 資安平衡</span>
            <span class="sb-stat-pill green" id="p2-sim-sec-badge">安全（駭了不划算）</span>
          </div>
          <div id="p2-sim-sec-ineq" style="background:var(--blue-soft); border-radius:18px; padding:16px 20px; text-align:center; font-size:28px; font-weight:900; color:var(--blue); margin:10px 0;">
            Cost(50萬) ≫ Value(15萬)
          </div>
          <p id="p2-sim-sec-desc">尋找漏洞與客製社交工程需資深人力投入數週，攻擊成本 <b>50 萬元</b> &gt; 戰利品 <b>15 萬元</b>，中小型目標因「不划算」而相對安全。</p>
          <div style="font-size:20px; font-weight:800; color:var(--muted); margin-top:8px;" id="p2-sim-sec-math">攻擊預期淨利：<b style="color:var(--green);">−35.0 萬元</b></div>
        </div>

        <div class="sb-card soft" id="p2-sim-biz-card" style="justify-content:space-between; border-color:var(--border);">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span class="sb-tag yellow" id="p2-sim-biz-tag">視角 B · 長尾商業點子</span>
            <span class="sb-stat-pill yellow" id="p2-sim-biz-badge">封存（做起來虧錢）</span>
          </div>
          <div id="p2-sim-biz-ineq" style="background:var(--bg-paper); border-radius:18px; padding:16px 20px; text-align:center; font-size:28px; font-weight:900; color:var(--muted); margin:10px 0;">
            Cost(20萬/年) ＞ 願付(2萬/年)
          </div>
          <p id="p2-sim-biz-desc">替一般人量身配置專屬顧問、語音家教或客製軟體成本 <b>20 萬元/年</b> &gt; 市場願付價格 <b>2 萬元/年</b>，過去算盤打不平。</p>
          <div style="font-size:20px; font-weight:800; color:var(--muted); margin-top:8px;" id="p2-sim-biz-math">單客服務淨利：<b style="color:var(--red);">−18.0 萬元/年</b></div>
        </div>
      </div>

      <div class="sb-portrait dark" data-step="2" style="flex-shrink:0;">
        <img src="${IMG_BASE}/people/joseph-schumpeter.jpg" alt="Joseph Schumpeter" />
        <div>
          <div class="sb-portrait-name">Joseph Schumpeter（熊彼特）｜創造性破壞</div>
          <div class="sb-portrait-desc">同樣是「邊際成本下降」，在暗面打破原有的資安門檻，在明面則讓許多過去「有想法、但做起來太貴」的商業模式首次變得可行。</div>
        </div>
      </div>
    </div>
  `,
  onMount(board) {
    const slider = board.querySelector('#p2-sim-slider');
    const valEl = board.querySelector('#p2-sim-val');
    const secCard = board.querySelector('#p2-sim-sec-card');
    const secBadge = board.querySelector('#p2-sim-sec-badge');
    const secIneq = board.querySelector('#p2-sim-sec-ineq');
    const secDesc = board.querySelector('#p2-sim-sec-desc');
    const secMath = board.querySelector('#p2-sim-sec-math');
    const bizCard = board.querySelector('#p2-sim-biz-card');
    const bizBadge = board.querySelector('#p2-sim-biz-badge');
    const bizIneq = board.querySelector('#p2-sim-biz-ineq');
    const bizDesc = board.querySelector('#p2-sim-biz-desc');
    const bizMath = board.querySelector('#p2-sim-biz-math');
    const presetBtns = [...board.querySelectorAll('[data-preset]')];

    // Prevent drag/pointer events on slider wrapper from triggering swipe navigation
    board.querySelectorAll('[data-interactive="true"]').forEach((el) => {
      el.addEventListener('pointerdown', (e) => e.stopPropagation());
      el.addEventListener('touchstart', (e) => e.stopPropagation(), { passive: true });
    });

    function render(pct) {
      const ratio = pct / 100;
      const atkCost = +(50 * ratio).toFixed(1);
      const atkGain = 15;
      const atkNet = +(atkGain - atkCost).toFixed(1);
      const bizCost = +(20 * ratio).toFixed(1);
      const bizPrice = 2;
      const bizNet = +(bizPrice - bizCost).toFixed(1);

      let stageTxt = '過渡期（AI 輔助加速）';
      if (pct >= 85) stageTxt = '傳統人力時代';
      else if (pct <= 10) stageTxt = 'AI 邊際成本趨近於零';
      else if (pct <= 30) stageTxt = '自動化攻擊跨越門檻';

      valEl.textContent = `${pct}%（${stageTxt}）`;
      valEl.style.color = pct <= 10 ? '#4ADE80' : pct <= 30 ? '#FBBF24' : '#86EFAC';

      // Security side
      if (atkNet > 0) {
        secCard.className = 'sb-card red';
        secBadge.className = 'sb-stat-pill red';
        secBadge.textContent = '破防！（自動化攻擊有利可圖）';
        secIneq.style.background = 'var(--red-soft)';
        secIneq.style.color = 'var(--red)';
        secIneq.textContent = `Cost(${atkCost}萬) ≪ Value(15萬)`;
        secDesc.innerHTML = `AI 全天候掃描弱點並生成逼真誘餌，攻擊成本驟降至 <b>${atkCost} 萬元</b> &lt; 戰利品 <b>15 萬元</b>，過去安全的長尾目標全面暴露！`;
        secMath.innerHTML = `攻擊預期淨利：<b style="color:var(--red);">+${atkNet.toFixed(1)} 萬元（防線失守）</b>`;
      } else {
        secCard.className = 'sb-card blue';
        secBadge.className = 'sb-stat-pill green';
        secBadge.textContent = '安全（駭了不划算）';
        secIneq.style.background = 'var(--blue-soft)';
        secIneq.style.color = 'var(--blue)';
        secIneq.textContent = `Cost(${atkCost}萬) ${atkNet < -10 ? '≫' : '≥'} Value(15萬)`;
        secDesc.innerHTML = `尋找漏洞與客製攻擊仍需投入 <b>${atkCost} 萬元</b> ≥ 潛在戰利品 <b>15 萬元</b>，理性攻擊者不會對中小型目標下手。`;
        secMath.innerHTML = `攻擊預期淨利：<b style="color:var(--green);">${atkNet.toFixed(1)} 萬元</b>`;
      }

      // Business side
      if (bizNet >= 0) {
        bizCard.className = 'sb-card green';
        bizCard.style.borderColor = '';
        bizBadge.className = 'sb-stat-pill green';
        bizBadge.textContent = '商業解鎖！（新市場誕生）';
        bizIneq.style.background = 'var(--green-soft)';
        bizIneq.style.color = 'var(--green)';
        bizIneq.textContent = `Cost(${bizCost}萬/年) ≤ 願付(2萬/年)`;
        bizDesc.innerHTML = `AI 將個人化服務成本壓低至 <b>${bizCost} 萬元/年</b> ≤ 願付價格 <b>2 萬元/年</b>——過去算盤打不平的長尾需求全部轉為正利潤！`;
        bizMath.innerHTML = `單客服務淨利：<b style="color:var(--green);">+${bizNet.toFixed(1)} 萬元/年（Missing Market 爆發）</b>`;
      } else {
        bizCard.className = 'sb-card soft';
        bizCard.style.borderColor = 'var(--border)';
        bizBadge.className = 'sb-stat-pill yellow';
        bizBadge.textContent = '封存（做起來虧錢）';
        bizIneq.style.background = 'var(--bg-paper)';
        bizIneq.style.color = 'var(--muted)';
        bizIneq.textContent = `Cost(${bizCost}萬/年) ＞ 願付(2萬/年)`;
        bizDesc.innerHTML = `替一般人配置專屬顧問、語音家教或客製軟體成本仍要 <b>${bizCost} 萬元/年</b> &gt; 願付價格 <b>2 萬元/年</b>，商業上尚未成立。`;
        bizMath.innerHTML = `單客服務淨利：<b style="color:var(--red);">${bizNet.toFixed(1)} 萬元/年</b>`;
      }

      presetBtns.forEach((b) => b.classList.toggle('active', Number(b.dataset.preset) === pct));
    }

    slider.addEventListener('input', () => render(Number(slider.value)));
    presetBtns.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const v = Number(btn.dataset.preset);
        slider.value = String(v);
        render(v);
      });
    });

    render(100);

    return {
      reset() {
        slider.value = '100';
        render(100);
      },
    };
  },
});
