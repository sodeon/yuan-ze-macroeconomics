# AGENTS.md - 元智大學總體經濟學互動向量簡報開發規範

## 1. 專案目標與架構
本專案為**元智大學大二上總體經濟學課程（3 節 × 50 分鐘，共 150 分鐘）**設計，沿用 `marketing-final` 經驗證的**無縫無限白板互動簡報架構**（非傳統靜態 PPT）。

- **授課核心主題**：高資產客戶管理、貧富差距、AI 如何影響經濟（其餘細目隨後續討論定稿）。
- **核心技術棧**：**Vite + Vanilla JS + SVG + GSAP 3 + Lucide + Rough.js + vite-plugin-singlefile + Playwright QA**。
- **知識與雲端連結**：已綁定 Gemini Notebook **`元智 - 總體經濟學 Ch12`**（`notebooks/f3fd434b-3f91-4f5c-952c-c4b6ae211e1c`）、完成 `notebooklm-mcp` 登入，並索引 Google Drive 原始計畫 `第十章ptx.pptx`（詳見 [GEMINI.md](./GEMINI.md) 與 [docs/ch10-original-plan.md](./docs/ch10-original-plan.md)）。
- **檔案職責**：
  - `script.md`：唯一講稿與分鏡來源（Single Source of Truth），包含三節課時間配置、口說稿與 `step-*` 分鏡。
  - `index.html` & `src/styles.css`：鎖定 `1920×1080` 畫布容器、全視窗點狀無限白板底紋與全域字體色票規範。
  - `src/main.js`：等比縮放引擎、全幅 1:1 物理同步水平運鏡（`1904px` 點陣對齊）、跨頁共享元件變形（Magic Move `data-morph-id`）、簡報筆／觸控／滑鼠導航與 `window.__DECK__` API。
  - `src/pacing.js`：演講停頓節奏控制檔（集中調整各頁 `stops`、`autoPlayFrom`、`autoPlayDuration`）。
  - `src/speakerNotes.js`：完全離線可用的同步講者備忘錄視窗（`N` 鍵開啟，含演講計時器、當前講稿、下一步預覽與遙控翻頁）。
  - `src/components.js`：共用 SVG 元件工廠（`THEME`、自動測寬防爆框 `createPillTag`、火柴人、`lucide` 圖示、`roughjs` 手繪框與圈選、互動折線圖、實景案例卡、劇院展開式影片層、畫線初始化）。
  - `src/slides/index.js`：投影片註冊表。
  - `src/slides/slideXX.js`：各頁獨立動畫與互動模組。**禁止將多頁內容寫在單一檔案中**，避免上下文膨脹與改 A 壞 B。
  - `qa/snapshot.js`：Playwright 自動視覺 QA 腳本（輸出 `1280×720` JPEG 並自動檢查膠囊爆框與安全邊界）。

---

## 2. 視覺規範（與 `marketing-final` 一致之極簡向量畫風）
- **背景**：米白色 `#F8F7F4`，搭配 CSS `radial-gradient` 繪製全視窗點狀網格（點色 `#D4D0C8`、半徑 `1.5px`、間距 `28px`），切頁時隨畫面 1:1 水平平移（`PAN_BG_DISTANCE = 28 * 68 = 1904px`）。
- **核心色票**（集中定義於 `src/styles.css` 與 `src/components.js` 的 `THEME`，禁止任意硬編碼散落各頁）：
  - 背景紙色：`#F8F7F4`
  - 點狀底紋：`#D4D0C8`
  - 主線條 / 文字：`#1A1A1A`
  - 強調紅（貧富差距警示 / 風險 / 關鍵差異）：`#E53935`（淺底 `#FDECEC`）
  - 輔助灰（次要線條 / 註解）：`#757575`
  - 純白（深色膠囊與色卡文字）：`#FFFFFF`
  - 科技藍（高資產管理 / 理論框架 / 金融指標）：`#1E64D8`（淺底 `#EAF1FC`）
  - 正向綠（AI 生產力 / 成長動能 / 正向解方）：`#1B8A5A`（淺底 `#E7F5EE`）
  - 亮眼黃（重點標記 / 起點提示）：`#F4B400`（淺底 `#FEF7E0`）
- **線條與幾何**：
  - 所有 SVG 路徑統一 `stroke-width="3.5"`、`stroke-linecap="round"`、`stroke-linejoin="round"`。
  - 強調標籤使用圓角膠囊（SVG `<rect>` 必須設 `rx = height / 2, ry = height / 2`，禁止設 `rx="999"` 否則會變成尖端橢圓）。
- **向量圖示與手繪質感**：
  - 複雜概念圖示優先從 `lucide` 按需匯入並透過 `createIcon()` 渲染（自動對齊 `3.5px` 視覺線寬且支援 Tree-Shaking）。
  - 若需手繪草圖強調框或圈選線，透過 `createRoughBox()` / `createRoughHighlight()`（底層為 `roughjs`）並**務必固定 `seed`**。
  - 總體經濟數據與互動模擬優先使用 `createInteractiveLineChart()`，搭配 `.interactive-layer` 滑桿或切換鈕達成課堂即時互動演示。
- **字體**：
  - 使用系統本地無襯線字體：**禁止引入 Google Fonts 等外部 CDN，且禁止將中文字體檔打包進單檔 HTML**。
  - `font-family: "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif;`

---

## 3. 畫布鎖定與排版鐵律（嚴禁 RWD）
- **嚴禁使用 Media Queries 或百分比流式排版**，確保教室投影機座標零誤差。
- 主容器 `.stage` 尺寸絕對鎖死為 `width: 1920px; height: 1080px;`。
- 視窗縮放由 `src/main.js` 依視窗大小等比 `transform: scale(...)` 置中縮放。
- 所有投影片主 SVG 強制設定 `viewBox="0 0 1920 1080"`。
- 每個獨立視覺物件必須包裹在語意化 `<g id="semantic-name">` 內，位移、縮放與透明度統一操作 `<g>`。
- **安全邊界**：所有文字與核心圖形必須留在 `x: 120~1800`、`y: 100~980` 內，避免投影機邊緣裁切。
- **繁體中文膠囊框防爆框鐵律**：
  - **禁止手猜中文字串像素寬度**。建立膠囊標籤必須使用 `createPillTag()`：先掛載 `<text>` 至 DOM，再用 `textEl.getBBox().width + paddingX` 動態反推外層 `<rect>` 寬度。
- **隱藏非當前投影片鐵律**：
  - 非當前投影片必須使用 `visibility: hidden; pointer-events: none; opacity: 0;`。
  - **嚴禁使用 `display: none`**，否則 `path.getTotalLength()` 與 `text.getBBox()` 會回傳 `0`。

---

## 4. GSAP 3 動畫、無縫轉場與互動防呆規則
- **單一時間軸原則**：每頁只能建立一個 `const tl = gsap.timeline({ paused: true })`。**嚴禁**在按鍵事件中呼叫零散 `gsap.to()`。
- **狀態標籤（Labels）**：建立 timeline 前先以 `gsap.set(...)` 設好 `step-0` 初始狀態，再於 `tl.addLabel('step-0', 0)` 後依序串接各段動畫與 `.addLabel('step-1')`、...。
- **無縫平移與 Magic Move**：
  - 跨頁切換由 `src/main.js` 自動執行全幅水平平移（`±1920px`）並同步滾動點狀底紋；若相鄰兩頁元素帶有相同的 `data-morph-id`（`data-morph-type="group"` 或 `"shape"`），會於 `#morph-overlay` 鏡頭層自動執行跨頁變形接棒。
  - 調整單頁停頓次數與進頁自動連播，統一修改 `src/pacing.js`，不需重寫動畫時間軸。
- **禁止付費插件**：嚴禁引入 `DrawSVGPlugin`、`MorphSVGPlugin` 等 Club GSAP 付費插件或外部 CDN；畫線效果一律使用 `prepareDrawPath(path)`。
- **按鍵綁定（相容簡報筆、鍵盤與觸控）**：
  - 下一步：`ArrowRight`、`Space`、`PageDown`、點擊螢幕右半部或左滑
  - 上一步：`ArrowLeft`、`PageUp`、點擊螢幕左半部或右滑
  - 輔助鍵：`N` 開啟同步講者備忘錄、`F` 切換全螢幕、`R` 重置目前頁互動狀態、`Home` / `End` 跳至開頭／結尾
- **互動元件防呆**：滑桿、按鈕或互動試算元件必須加上 `data-interactive="true"`（並於點擊事件中 `stopPropagation()`），避免誤觸翻頁。

---

## 5. 內容到程式的標準工作流（5 階段）
1. **課程規劃與講稿（`script.md`）**：整理三節 × 50 分鐘的課程結構、經濟數據與案例，撰寫口說講稿並標註每頁 `step-*` 分鏡。
2. **審核分鏡與節奏**：確認每節 50 分鐘的頁數、互動設計與 `src/pacing.js` 節奏。
3. **模組化實作**：於 `src/slides/slideXX.js` 實作各頁 SVG 與單一 GSAP Timeline（含 `notes` 講稿），於 `src/slides/index.js` 與 `src/pacing.js` 註冊。
4. **視覺自動 QA 迴圈（必跑）**：
   - 執行 `pnpm run qa`（或單頁 `node qa/snapshot.js --slide 1`）產生 `1280×720` JPEG 於 `qa/screenshots/`。
   - **逐張檢視截圖**，確認無文字爆框、無非預期重疊、無超出安全邊界（`x: 120~1800`、`y: 100~980`），且倒退還原正確。
5. **離線單檔打包交付（三 Part 各自獨立成檔）**：
   - 依課程三段節奏，**Part 1（高資產 70m）、Part 2（AI 經濟 50m）、Part 3（霖宏復盤 15m）各自獨立打包成一份離線單檔 HTML**（方便分節課堂切換與講授，不合併為單一龐大檔案），並保留共用 `dist/images/`（含元智圓形校徽 `yzu-logo.png`、三色識別點規範、人物肖像與企業配圖）。
   - 正式上課建議以 Chrome 無痕視窗開啟對應 Part 的 HTML，按 `F` 進入全螢幕簡報（隱藏所有瀏覽器介面）、按 `Tab` 預覽並跳選全頁、按 `N` 開啟講者備忘錄視窗於副螢幕。
