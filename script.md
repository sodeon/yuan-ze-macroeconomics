# 元智大學總體經濟學（Ch12）主課程大綱與可編輯底稿總索引

> **課程資訊**：元智大學 大二上「總體經濟學」｜3 節 × 50 分鐘（共 150 分鐘）
> **視覺與開發規範**：見 [AGENTS.md](./AGENTS.md)｜**雲端知識連結**：`元智 - 總體經濟學 Ch12` (`notebooks/f3fd434b-3f91-4f5c-952c-c4b6ae211e1c`)｜**原始課本參考**：[docs/ch10-original-plan.md](./docs/ch10-original-plan.md)

---

## 一、三節課（150 分鐘）總覽架構與可編輯底稿

老師可直接編輯以下三份 **Master Spec Markdown 文件**；定稿後三個 Part **各自獨立成一份簡報檔**（不合併為單一巨型檔案，方便分節講授）：

| 模組 | 時長 | 主題範圍 | 可編輯底稿（Master Spec） | 獨立無縫簡報檔（離線單檔 HTML） | 狀態 |
| :--- | :---: | :--- | :--- | :--- | :--- |
| **Part 1** | **70 min**（24 頁） | **高資產客戶市場與總經影響**（台美五層貧富差距與 30 年演變 × CEO 薪資落差與 Yale → 錢的流動 × M2 vs. S&P 500 × 現代公司代理制度起源 → 6 種人種與美國運動員破產 → 門檻與純圖 Schwab 實景 → 女性理專直覺測試 → 守成 vs. 進攻 → Forbes 創業 vs. 傳承與川普 → 總經引擎與巴菲特） | [docs/part1-hnw-70min-script.md](./docs/part1-hnw-70min-script.md) | [dist/part1-hnw.html](./dist/part1-hnw.html) | ✅ 獨立無縫單檔已部署至 gh-pages |
| **Part 2** | **50 min**（27 頁） | **AI 如何影響未來經濟**（台灣 AI 出口 39.2% → Jascha 1~5 年 AGI × `/swarm` → SF Fed/Indeed → ATM vs 馬車夫＋台灣金融業 20 年 → 資安互動滑桿 → Palantir / AppLovin / Duolingo / Lovable & Cursor → 一人公司 × 荷蘭病 × Risk Capital × 巴菲特指標 × 30 年 GDP 份額） | [docs/part2-ai-50min-script.md](./docs/part2-ai-50min-script.md) | [dist/part2-ai.html](./dist/part2-ai.html) | ✅ 獨立無縫單檔已建置並通過 QA |
| **Part 3** | **15 min**（7 頁） | **收尾實戰復盤：霖宏（5464）近期股價與 2027 展望**（PCB 產業金字塔 → 霖宏 vs. 欣興 vs. Ibiden 三聯比較圖 → 月營收與外溢效果拆解 → 11 月板塊急殺與高 Beta 互動壓力測試 → 老師坦誠復盤認錯 → 美國期中選舉後一年 19 戰 19 勝與「別純信我」） | [docs/part3-linhong-15min-script.md](./docs/part3-linhong-15min-script.md) | [dist/part3-linhong.html](./dist/part3-linhong.html) | ✅ 獨立無縫單檔已建置並通過 QA |
| **Part T（草稿保留）** | **24 min**（10 頁） | **四大經濟成長理論快譯模組**（Harrod-Domar → Solow-Swan → AK 模型 → 知識經濟與 Romer 研發三引擎；僅保留於 `drafts/` 供備用與後續拆頁，不納入正式對外產出） | [docs/part-growth-theories-script.md](./docs/part-growth-theories-script.md) | [drafts/part-growth-theories-slides.html](./drafts/part-growth-theories-slides.html) | 📝 僅保留於 drafts（未上架至 dist） |
| **全套總入口** | — | **三份正式簡報入口頁**（Part 1 / Part 2 / Part 3 一鍵切換） | — | [dist/index.html](./dist/index.html) | ✅ 已生成並部署 |
| **彈性 Q&A** | **15 min** | **全課綜合 Q&A、課堂討論與緩衝時間** | — | — | 🟢 預留緩衝 |

---

## 二、視覺與素材索引（全課程共用）

* **人物肖像圖庫（24 位，離線可用）**：`public/images/people/`（索引見 [manifest.json](./public/images/people/manifest.json)，Mac 預覽見 [drafts/people-gallery.html](./drafts/people-gallery.html)）
* **專題輔助圖與 AI 插畫**：
  * `public/images/yale-campus.jpg`（Yale 校園實景）
  * `public/images/yale-shield.jpg`（Yale 校徽）
  * `public/images/pb-persona-contrast.jpg`（AI 繪製：浮誇 2C 業務反例 vs. 沉穩專業 2B 顧問人樣）
* **品牌識別與企業商業模式圖**：
  * `public/images/logos/yzu-logo.png`（元智大學官方圓形校徽）＋ 元智三色點（深藍 `#004080`、遠東紅 `#E51B24`、金黃 `#F4B400`；封面第 1 頁放大呈現）
  * `public/images/biz/`（8 張 Part 2 專屬企業商業模式圖：Palantir, AppLovin, Duolingo, Vibe Coding, Isomorphic, Stripe A2A, TSMC, Constellation）
* **企業官方 Logo（Part 2 & Part 3）**：`public/images/logos/`（Palantir, AppLovin, Duolingo, Lovable, Cursor, Isomorphic, Stripe, TSMC, Constellation, **Unimicron 欣興, Ibiden, Lin Horn 霖宏**）

---

## 三、從「可編輯底稿」進階至「最終無縫式簡報」的標準流程

1. 老師直接修改三份底稿（[part1-hnw-70min-script.md](./docs/part1-hnw-70min-script.md)、[part2-ai-50min-script.md](./docs/part2-ai-50min-script.md)、[part3-linhong-15min-script.md](./docs/part3-linhong-15min-script.md)）的文字、頁次、數據或口說講稿。
2. 告知「**底稿已定稿，開始生成最終無縫式簡報**」。
3. 系統將**三個 Part 各自獨立成一份簡報檔**（例如 `dist/part1-hnw.html`、`dist/part2-ai.html`、`dist/part3-linhong.html`），均內建 1920×1080 鎖定畫布、點狀無限白板平移、Magic Move、`F` 鍵全螢幕、`Tab` 鍵全頁預覽、`N` 鍵講者備忘錄與頁碼記憶。
