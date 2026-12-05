# 元智大學總體經濟學（Ch12）｜無縫互動式向量簡報與講稿

本專案為**元智大學大二上總體經濟學課程（3 節 × 50 分鐘）**打造，完整沿用 `marketing-final` 的技術棧與無縫無限白板簡報風格，將口說講稿（`script.md`）與程式碼驅動視覺（**Vite + Vanilla JS + SVG + GSAP 3**）結合，並可一鍵打包為**離線單檔 HTML**直接上台授課。

---

## 課程定位與初步主題

- **授課對象**：元智大學大二上「總體經濟學」
- **課程時長**：3 節 × 50 分鐘（共 150 分鐘）
- **初步核心議題**：
  1. **高資產客戶管理**（私人銀行／財富管理視角與總經週期）
  2. **貧富差距**（資本報酬與勞動所得分化、結構性不平等）
  3. **AI 如何影響經濟**（生產力躍升、就業重組與財富分配）
  4. _（其餘補充議題與互動案例將於後續討論定稿）_

---

## 核心特色（與 `marketing-final` 一致）

- **1920×1080 絕對鎖定畫布（零跑版）**：嚴禁 RWD，由 `src/main.js` 依視窗大小等比 `transform: scale()` 置中縮放。
- **真無縫無限白板運鏡**：切頁時整幅畫面水平平移（`±1920px`），點狀底紋 1:1 物理同步捲動（`1904px`），支援跨頁共享元件 Magic Move（`data-morph-id`）。
- **極簡向量視覺系統**：米白紙色（`#F8F7F4`）＋ 28px 點狀網格（`#D4D0C8`）、統一 `3.5px` 圓角線條、`getBBox()` 自動測寬防爆框膠囊標籤、`lucide` 圖示、`roughjs` 手繪重點標記與互動向量折線圖。
- **節奏獨立設定（`src/pacing.js`）**：不必動動畫程式碼即可調整每頁停頓次數與進頁自動連播秒數。
- **離線同步講者備忘錄（`N` 鍵）**：開啟副視窗同步顯示當步講稿、下一步預覽、演講計時器與遠端翻頁。
- **劇院展開式影片支援**：內建 `createCasePhotoCard` 與 `createCinemaVideoLayer`，支援從劇照無縫放大播放影片並平推離場。
- **Playwright 自動視覺 QA**：執行 `pnpm run qa` 自動檢查所有頁面每個 `step-*` 的膠囊爆框與安全邊界，並產出 `1280×720` JPEG 供檢視。
- **完全離線單檔交付**：透過 `vite-plugin-singlefile` 輸出單一 `dist/index.html`。

---

## 專案目錄結構

```text
yuan-ze-ch12/
├── README.md               # 本專案說明文件
├── AGENTS.md               # AI 開發規範（視覺色票、畫布鐵律、GSAP 規則、QA 閉環）
├── GEMINI.md               # 雲端服務連結設定（Gemini Notebook / Google Drive / NotebookLM）
├── script.md               # 口說講稿與三節課分鏡主檔（Single Source of Truth）
├── index.html              # 1920×1080 舞台與 Magic Move 鏡頭層進入點
├── package.json            # 套件與指令腳本
├── pnpm-workspace.yaml     # pnpm 建置腳本白名單（esbuild）
├── vite.config.js          # Vite + vite-plugin-singlefile 離線單檔設定
├── docs/                   # 課程大綱、版面藍圖與補充資料
├── public/videos/          # （選用）課堂外掛教學影片
├── src/
│   ├── main.js             # 等比縮放、無縫平推引擎、Magic Move、簡報筆/觸控導航
│   ├── pacing.js           # 各頁停頓節奏與自動連播設定檔
│   ├── speakerNotes.js     # 離線同步講者備忘錄視窗控制器
│   ├── styles.css          # 全域色票、點狀底紋與 visibility 隱藏規則
│   ├── components.js       # 共用 SVG 元件庫（膠囊、火柴人、Lucide、Rough.js、折線圖、影片層）
│   └── slides/
│       ├── index.js        # 投影片註冊表
│       ├── slide01.js      # 課程封面與 3×50 分鐘時間軸（範本）
│       └── slide02.js      # 三大議題總經主線互動頁（範本）
└── qa/
    ├── snapshot.js         # Playwright 自動截圖與幾何 QA 腳本
    └── screenshots/        # QA 輸出之 1280×720 JPEG（已列入 .gitignore）
```

---

## 常用指令

```bash
# 啟動本地開發伺服器（HMR 即時預覽）
pnpm run dev

# 執行自動視覺 QA（輸出 1280×720 JPEG 至 qa/screenshots/ 並檢查幾何邊界）
pnpm run qa
# 僅檢查指定頁數（例如第 1 頁）
node qa/snapshot.js --slide 1

# 打包為完全離線的單一 HTML 檔（輸出至 dist/index.html）
pnpm run build

# 預覽打包後成品
pnpm run preview
```

---

## 快捷鍵與簡報筆操作

| 按鍵 / 手勢 | 功能 |
| :--- | :--- |
| `ArrowRight` / `Space` / `PageDown` / 點右側 / 左滑 | 下一步（或平推進入下一頁） |
| `ArrowLeft` / `PageUp` / 點左側 / 右滑 | 上一步（精準倒退還原） |
| `Home` / `End` | 跳至開頭 / 結尾 |
| `N` | 開啟或聚焦**同步講者備忘錄視窗**（含計時器與遠端翻頁） |
| `F` | 切換全螢幕模式 |
| `R` | 重置當前頁面的互動控制狀態 |
