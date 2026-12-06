import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');

const DECKS = [
  {
    id: 'part1-hnw',
    entry: 'part1-hnw.html',
    label: 'Part 1｜高資產客戶市場與總經影響',
    meta: '24 頁 · 無縫簡報',
    color: '#1E64D8',
    desc: '台美貧富差距與 20 年演變 × CEO 薪資落差與 Yale → 錢的流動 × M2 與 S&P 500 × 現代公司代理起源 → 高資產 6 種人種與運動員破產 → 門檻與實景 → 2B 人樣 → 守成 vs. 進攻 → Forbes 創業 vs. 傳承（川普）→ 總經引擎與巴菲特',
  },
  {
    id: 'part2-ai',
    entry: 'part2-ai.html',
    label: 'Part 2｜AI 如何影響未來經濟',
    meta: '27 頁 · 無縫簡報',
    color: '#E53935',
    desc: '台灣 AI 出口 39.2% → Jascha 1~5 年 AGI × /swarm → SF Fed × Indeed → 台灣金融業 20 年 → 資安成本互動滑桿 → Palantir / AppLovin / Duolingo / Lovable & Cursor 實戰 → 一人公司 × 荷蘭病 × Risk Capital × 巴菲特指標 × 30 年 GDP 份額',
  },
  {
    id: 'part3-linhong',
    entry: 'part3-linhong.html',
    label: 'Part 3｜收尾實戰復盤：霖宏（5464）',
    meta: '7 頁 · 無縫簡報',
    color: '#635BFF',
    desc: 'PCB 產業金字塔 → 霖宏 vs. 欣興 vs. Ibiden 三聯比較 → 外溢效果月營收拆解 → 11 月急殺 × 互動高 Beta 壓力測試 → 坦誠復盤認錯 → 2027 期中選舉後一年 19 戰 19 勝',
  },
  {
    id: 'part-growth',
    entry: 'part-growth.html',
    label: 'Part T｜總經補充：四大經濟成長理論',
    meta: '10 頁 · 無縫簡報',
    color: '#1B8A5A',
    desc: 'Harrod-Domar 刃鋒平衡＋台灣高儲蓄互動實驗室 → Solow-Swan 穩定狀態 k* 模擬器與三大缺陷 → AK 模型 Y=AK 與 r>g/AI 飛輪 → 知識經濟圖 10-7/表 10-1 與 Romer 研發三引擎',
  },
];

fs.mkdirSync(DIST, { recursive: true });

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
  <title>元智大學總體經濟學 Ch12｜無縫互動簡報全套入口（4 獨立 Part）</title>
  <style>
    * { box-sizing: border-box; }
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
      padding: 20px 28px;
    }
    .wrap { max-width: 1180px; width: 100%; }
    .head { display: flex; align-items: center; gap: 14px; margin-bottom: 4px; }
    .head img { width: 44px; height: 44px; object-fit: contain; }
    .dots { display: flex; gap: 8px; margin-left: 2px; }
    .dots i { width: 10px; height: 10px; border-radius: 50%; display: block; }
    h1 { margin: 4px 0 4px; font-size: 29px; font-weight: 900; }
    .sub { margin: 0 0 16px; font-size: 15px; color: #66635C; font-weight: 600; }
    .grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; }
    .card {
      text-decoration: none;
      color: inherit;
      background: #FFFFFF;
      border: 3px solid #1A1A1A;
      border-radius: 20px;
      padding: 18px 22px;
      box-shadow: 5px 5px 0 rgba(26,26,26,0.08);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      transition: transform 0.16s ease, box-shadow 0.16s ease;
    }
    .card:hover { transform: translateY(-4px); box-shadow: 9px 9px 0 rgba(26,26,26,0.12); }
    .pill { display: inline-block; padding: 4px 12px; border-radius: 999px; font-size: 12.5px; font-weight: 800; color: #FFFFFF; margin-bottom: 8px; }
    .card h2 { margin: 0 0 7px; font-size: 20.5px; font-weight: 900; }
    .card p { margin: 0 0 12px; font-size: 14px; color: #555; line-height: 1.5; }
    .go { font-size: 14px; font-weight: 900; color: #004080; }
    .tips {
      margin-top: 16px;
      background: #1A1A1A;
      color: #FFFFFF;
      border-radius: 14px;
      padding: 11px 18px;
      font-size: 13.5px;
      font-weight: 700;
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 10px;
    }
  </style>
</head>
<body>
  <div class="wrap">
    <div class="head">
      <img src="./images/logos/yzu-logo.png" alt="元智大學" />
      <div class="dots">
        <i style="background:#004080;"></i>
        <i style="background:#E51B24;"></i>
        <i style="background:#F4B400;"></i>
      </div>
    </div>
    <h1>元智大學大二上・總體經濟學 Ch12（無縫互動簡報全套）</h1>
    <p class="sub">四份獨立離線單檔 HTML（1920×1080 鎖定畫布 · 1:1 點狀無限白板水平運鏡 · Magic Move · GSAP 3 分步動畫 · 互動實驗室）</p>
    <div class="grid">
      ${DECKS.map(
        (d) => `
        <a class="card" href="./${d.entry}" style="border-top: 10px solid ${d.color};">
          <div>
            <span class="pill" style="background:${d.color};">${d.meta}</span>
            <h2>${d.label}</h2>
            <p>${d.desc}</p>
          </div>
          <div class="go">開啟無縫簡報 (${d.entry}) →</div>
        </a>`,
      ).join('')}
    </div>
    <div class="tips">
      <span>⌨️ 快捷鍵：→ / 空白鍵 下一步 · ← 上一步 · Shift+F / Option+Shift+F 或右上角按鈕 全螢幕 · Tab 實景總覽 · N 講者備忘錄 · R 重置互動</span>
      <span>💡 點開任一卡片即可直接進入課堂簡報</span>
    </div>
  </div>
</body>
</html>`;

fs.writeFileSync(path.join(DIST, 'index.html'), portalHtml, 'utf8');
fs.writeFileSync(path.join(DIST, '.nojekyll'), '', 'utf8');
console.log('\n✅ Built all 4 standalone seamless decks + dist/index.html launcher!');
