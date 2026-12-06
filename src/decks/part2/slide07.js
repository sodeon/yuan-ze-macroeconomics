import { createBoardSlide } from '../../boardSlide.js';

export const slide07 = createBoardSlide({
  id: 'p2-slide-07',
  eyebrow: '07 Part B · 結構課題',
  eyebrowClass: 'red',
  time: '2.5 min',
  title: '值得留意的長期隱憂：職涯階梯斷裂與「自我蒸餾」',
  subtitle: '當企業減少招募初階新人來「邊做邊學」，未來有經驗的資深人才要從哪裡培養？',
  source: '對應原 Ch10.3：人力資本 H 與「邊做邊學（Learning by Doing）」的累積機制',
  notes:
    '這對大學生是最切身的一題。過去大家進公司，是靠第 1 階、第 2 階的實作慢慢累積成資深專家；如果初階練功的台階被抽掉了，同時資深者在日常使用 AI 的過程中，又不斷把自己的判斷邏輯回饋給模型（自我蒸餾），大學四年的學習重心就必須提早調整。',
  bodyHtml: `
    <div class="sb-grid-2" style="align-items:stretch;">
      <div class="sb-card red" data-step="1" style="justify-content:center;">
        <h3 style="margin-bottom:20px;">職涯階梯的斷層（Career Ladder）</h3>
        <div style="display:flex; flex-direction:column; gap:18px;">
          <div style="background:var(--green-soft); border:3px solid var(--green); border-radius:18px; padding:18px 24px; display:flex; justify-content:space-between; align-items:center; font-size:22px;">
            <b>第 3 階｜資深專家／系統架構</b>
            <span class="sb-tag green">需求 +20~25%</span>
          </div>
          <div style="background:var(--red-soft); border:3px dashed var(--red); border-radius:18px; padding:18px 24px; display:flex; justify-content:space-between; align-items:center; font-size:22px;">
            <b>第 2 階｜中階實作與模組整合</b>
            <span class="sb-tag red">職缺縮減 −4%</span>
          </div>
          <div style="background:#F3F1EC; border:3px dashed var(--red); border-radius:18px; padding:18px 24px; display:flex; justify-content:space-between; align-items:center; color:var(--muted); font-size:22px;">
            <b>第 1 階｜新鮮人基礎作業區</b>
            <span class="sb-tag red">自動化優先替代</span>
          </div>
        </div>
      </div>
      <div class="sb-card blue" data-step="2" style="justify-content:space-between;">
        <div>
          <h3 style="margin-bottom:16px;">矽谷現象：「自我蒸餾（Self-Distillation）」</h3>
          <ul style="gap:16px;">
            <li>專家每天修正 AI 產出、寫下回饋的過程，客觀上也在幫下一代模型累積判斷經驗。</li>
            <li>只靠年資與熟悉固定流程建立的優勢，折舊速度正明顯加快。</li>
          </ul>
        </div>
        <div class="sb-kv yellow" style="margin-top:24px; margin-bottom:0; border:3px solid var(--yzu-yellow); padding:18px 22px;">
          <div class="sb-kv-label" style="color:var(--yellow); font-size:21px;">停下來想一分鐘</div>
          <div class="sb-kv-text" style="font-size:22px;">你原本想像畢業後的第一份工作裡，有多少比例屬於「規則明確、有標準答案」的任務？</div>
        </div>
      </div>
    </div>
  `,
});
