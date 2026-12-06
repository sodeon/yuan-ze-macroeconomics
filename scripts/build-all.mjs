import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { exportAllPdfs } from './export-pdfs.mjs';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');

const DECKS = [
  {
    id: 'part1-hnw',
    entry: 'part1-hnw.html',
    label: 'Part 1｜高資產客戶市場與總經影響',
    meta: '23 頁',
    color: '#1E64D8',
    desc: '台美貧富差距與 20 年演變 × CEO 薪資落差與 Yale → 錢的流動 × M2 與 S&P 500 × 現代公司代理起源 → 高資產 6 種人種與運動員破產 → 門檻與實景 → 2B 人樣 → 守成 vs. 進攻 → Forbes 創業 vs. 傳承（川普）→ 總經引擎與巴菲特',
  },
  {
    id: 'part2-ai',
    entry: 'part2-ai.html',
    label: 'Part 2｜AI 如何影響未來經濟',
    meta: '30 頁',
    color: '#E53935',
    desc: '台灣 AI 出口 39.2% → Jascha 1~5 年 AGI × /swarm → SF Fed × Indeed → 台灣金融業 1980–2024 → 資安成本互動滑桿 → Palantir（快閃 × Alex Karp） / AppLovin / Duolingo / Lovable & Cursor 實戰 → 一人公司 × 荷蘭病 × Risk Capital × 巴菲特指標',
  },
  {
    id: 'part3-linhong',
    entry: 'part3-linhong.html',
    label: 'Part 3｜收尾實戰復盤：霖宏（5464）',
    meta: '7 頁',
    color: '#635BFF',
    desc: 'PCB 產業金字塔 → 霖宏 vs. 欣興 vs. Ibiden 三聯比較 → 外溢效果月營收拆解 → 11 月急殺 × 互動高 Beta 壓力測試 → 坦誠復盤認錯 → 2027 期中選舉後一年 19 戰 19 勝',
  },
];

fs.mkdirSync(DIST, { recursive: true });
// Remove any stale Part T output from dist/ (Part T stays in drafts/ only)
const staleGrowth = path.join(DIST, 'part-growth.html');
if (fs.existsSync(staleGrowth)) fs.unlinkSync(staleGrowth);

for (const deck of DECKS) {
  console.log(`\n=== Building ${deck.entry} (${deck.label}) ===`);
  execSync('pnpm exec vite build', {
    cwd: ROOT,
    stdio: 'inherit',
    env: {
      ...process.env,
      DECK_ENTRY: deck.entry,
      DECK_OUT_DIR: 'dist',
    },
  });
}

// Generate clean offline course launcher portal at dist/index.html
const portalHtml = `<!doctype html>
<html lang="zh-Hant">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="color-scheme" content="only light" />
  <meta name="darkreader-lock" />
  <title>元智大學總體經濟學 Ch12｜課程簡報入口</title>
  <style>
    * { box-sizing: border-box; }
    html:fullscreen, body:fullscreen, :fullscreen::backdrop, :-webkit-full-screen::backdrop {
      background-color: #F8F7F4 !important;
      color-scheme: only light;
    }
    body {
      margin: 0;
      min-height: 100vh;
      font-family: "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif;
      background-color: #F8F7F4;
      background-image: radial-gradient(#D4D0C8 1.4px, transparent 1.4px);
      background-size: 28px 28px;
      color: #1A1A1A;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px 28px;
    }
    .fs-btn {
      position: fixed;
      top: 18px;
      right: 20px;
      z-index: 900;
      padding: 8px 15px;
      border-radius: 999px;
      border: 2px solid rgba(26, 26, 26, 0.22);
      background: rgba(255, 255, 255, 0.88);
      color: #1A1A1A;
      font-family: inherit;
      font-size: 14px;
      font-weight: 800;
      cursor: pointer;
      opacity: 0.45;
      transition: opacity 0.18s ease, transform 0.16s ease, background 0.16s ease;
    }
    .fs-btn:hover { opacity: 1; background: #FFFFFF; transform: translateY(-1px); }
    body.is-img-page .fs-btn { opacity: 0; }
    body.is-img-page .fs-btn:hover { opacity: 0.95; }

    .portal-page {
      position: fixed;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px 28px;
      transition: opacity 0.35s ease, transform 0.38s cubic-bezier(0.22, 1, 0.36, 1);
      opacity: 0;
      pointer-events: none;
      visibility: hidden;
      transform: translateX(40px);
    }
    .portal-page.is-active {
      opacity: 1;
      pointer-events: auto;
      visibility: visible;
      transform: translateX(0);
    }
    .portal-page.is-prev {
      transform: translateX(-40px);
    }
    .portal-img-page {
      padding: 20px 28px;
      cursor: pointer;
    }
    .portal-img-page img {
      max-width: 96vw;
      max-height: 94vh;
      width: auto;
      height: auto;
      object-fit: contain;
      display: block;
      border-radius: 14px;
      box-shadow: 0 22px 64px rgba(15, 23, 42, 0.18);
      background: #FFFFFF;
      user-select: none;
      -webkit-user-drag: none;
    }
    .wrap { max-width: 1220px; width: 100%; }
    .head { display: flex; align-items: center; gap: 14px; margin-bottom: 6px; }
    .head img { width: 48px; height: 48px; object-fit: contain; }
    .dots { display: flex; gap: 8px; margin-left: 2px; }
    .dots i { width: 11px; height: 11px; border-radius: 50%; display: block; }
    h1 { margin: 6px 0 24px; font-size: 34px; font-weight: 900; }
    .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
    .card {
      text-decoration: none;
      color: inherit;
      background: #FFFFFF;
      border: 3px solid #1A1A1A;
      border-radius: 22px;
      padding: 22px 24px;
      box-shadow: 6px 6px 0 rgba(26,26,26,0.08);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      min-height: 290px;
      transition: transform 0.16s ease, box-shadow 0.16s ease;
    }
    .card:hover { transform: translateY(-4px); box-shadow: 10px 10px 0 rgba(26,26,26,0.12); }
    .pill { display: inline-block; padding: 5px 14px; border-radius: 999px; font-size: 13px; font-weight: 800; color: #FFFFFF; margin-bottom: 12px; }
    .card h2 { margin: 0 0 10px; font-size: 22px; font-weight: 900; line-height: 1.3; }
    .card p { margin: 0 0 18px; font-size: 15px; color: #555; line-height: 1.6; }
    .go { font-size: 15px; font-weight: 900; color: #004080; }
    .tips {
      margin-top: 22px;
      background: #1A1A1A;
      color: #FFFFFF;
      border-radius: 14px;
      padding: 13px 20px;
      font-size: 14px;
      font-weight: 700;
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 10px;
    }
  </style>
</head>
<body>
  <button type="button" class="fs-btn" id="fs-btn" aria-label="切換全螢幕">⛶ 全螢幕</button>

  <section class="portal-page is-active" data-portal-page="0">
    <div class="wrap">
      <div class="head">
        <img src="./images/logos/yzu-logo.png" alt="元智大學" />
        <div class="dots">
          <i style="background:#004080;"></i>
          <i style="background:#E51B24;"></i>
          <i style="background:#F4B400;"></i>
        </div>
      </div>
      <h1>元智大學大二上・總體經濟學 Ch12</h1>
      <div class="grid">
        ${DECKS.map(
          (d) => `
          <a class="card" href="./${d.entry}" style="border-top: 10px solid ${d.color};">
            <div>
              <span class="pill" style="background:${d.color};">${d.meta}</span>
              <h2>${d.label}</h2>
              <p>${d.desc}</p>
            </div>
            <div class="go">進入簡報 →</div>
          </a>`,
        ).join('')}
      </div>
      <div class="tips">
        <span>⌨️ 快捷鍵：→ / 空白鍵 下一步 · ← 上一步 · Shift+F / Option+Shift+F 全螢幕 · Cmd + / - 縮放 · Tab 總覽 · Shift+H 回入口</span>
        <span>💡 點開任一卡片即可直接進入課堂簡報</span>
      </div>
    </div>
  </section>

  <section class="portal-page portal-img-page" data-portal-page="1" aria-label="Textbook 1">
    <img src="./images/textbook1.png" alt="" />
  </section>

  <section class="portal-page portal-img-page" data-portal-page="2" aria-label="Textbook 2">
    <img src="./images/textbook2.png" alt="" />
  </section>

  <script>
    (function () {
      const btn = document.getElementById('fs-btn');
      const pages = Array.from(document.querySelectorAll('.portal-page'));
      let pageIdx = 0;

      function setPage(nextIdx) {
        const clamped = Math.max(0, Math.min(pages.length - 1, nextIdx));
        pageIdx = clamped;
        pages.forEach(function (el, i) {
          el.classList.toggle('is-active', i === pageIdx);
          el.classList.toggle('is-prev', i < pageIdx);
        });
        document.body.classList.toggle('is-img-page', pageIdx > 0);
        try {
          const nextHash = pageIdx === 0 ? '' : '#p=' + pageIdx;
          if (window.location.hash !== nextHash) {
            history.replaceState(null, '', nextHash || window.location.pathname + window.location.search);
          }
        } catch {}
      }

      const hashMatch = (window.location.hash || '').match(/p=(\d+)/);
      if (hashMatch) setPage(Number(hashMatch[1]));

      pages.forEach(function (el, idx) {
        if (idx === 0) return;
        el.addEventListener('click', function (e) {
          if (e.target && e.target.closest && e.target.closest('#fs-btn')) return;
          const vw = window.innerWidth || document.documentElement.clientWidth;
          if (e.clientX >= vw / 2) setPage(pageIdx + 1);
          else setPage(pageIdx - 1);
        });
      });

      function isFs() { return Boolean(document.fullscreenElement || document.webkitFullscreenElement); }
      function syncBtn() { if (btn) btn.textContent = isFs() ? '✕ 退出全螢幕' : '⛶ 全螢幕'; }
      async function toggleFs() {
        try {
          if (!isFs()) {
            const el = document.documentElement;
            if (el.requestFullscreen) await el.requestFullscreen();
            else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
          } else {
            if (document.exitFullscreen) await document.exitFullscreen();
            else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
          }
        } catch {}
        syncBtn();
      }
      btn?.addEventListener('click', function (e) { e.stopPropagation(); toggleFs(); });
      document.addEventListener('fullscreenchange', syncBtn);
      document.addEventListener('webkitfullscreenchange', syncBtn);
      window.addEventListener('keydown', function (e) {
        if (e.metaKey || e.ctrlKey) return;
        const isAltShiftF = e.altKey && e.shiftKey && (e.code === 'KeyF' || e.key === 'Ï' || e.key === 'ƒ' || (e.key || '').toLowerCase() === 'f');
        const isShiftF = !e.altKey && e.shiftKey && e.code === 'KeyF';
        if (isAltShiftF || isShiftF) {
          e.preventDefault();
          e.stopPropagation();
          toggleFs();
          return;
        }
        if (e.code === 'ArrowRight' || e.code === 'Space' || e.code === 'PageDown') {
          e.preventDefault();
          setPage(pageIdx + 1);
        } else if (e.code === 'ArrowLeft' || e.code === 'PageUp') {
          e.preventDefault();
          setPage(pageIdx - 1);
        } else if (e.code === 'Home') {
          e.preventDefault();
          setPage(0);
        }
      }, { capture: true });
    })();
  </script>
</body>
</html>`;

fs.writeFileSync(path.join(DIST, 'index.html'), portalHtml, 'utf8');
fs.writeFileSync(path.join(DIST, '.nojekyll'), '', 'utf8');
console.log('\n✅ Built all 3 production decks + dist/index.html launcher!');

if (process.env.SKIP_PDF !== '1') {
  console.log('\n📄 Exporting student PDFs into dist/pdfs/...');
  await exportAllPdfs();
}
