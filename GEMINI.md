# Project Context

## Course Overview

- **Course:** 元智大學大二上 — 總體經濟學（Ch12 專題，3 節 × 50 分鐘，共 150 分鐘）
- **Deliverables:** 口說講稿（`script.md`）與無縫互動式向量投影片（`src/slides/` → `dist/index.html`）
- **Core Topics:** 高資產客戶管理、貧富差距、AI 如何影響經濟（其餘章節與細節待後續討論定稿）

## Connected Cloud Services

### 1. Gemini Notebook (`gemini-notebook` MCP) — 已建立並綁定
- **Notebook Name:** `元智 - 總體經濟學 Ch12`
- **MCP Server:** `gemini-notebook` (`https://notebook.googleapis.com/mcp`)
- **Notebook Resource ID:** `notebooks/f3fd434b-3f91-4f5c-952c-c4b6ae211e1c`
- **Web URL:** `https://notebook.google.com/notebook/f3fd434b-3f91-4f5c-952c-c4b6ae211e1c`
- **Related Existing Notebooks (Available for Cross-Reference):**
  - `Finance - Fundamentals` (`notebooks/2f73e1f0-4bb6-4b84-9728-a5a9295a4ac9`)
  - `AI` (`notebooks/e0cb8f2e-e548-4790-85e3-b59ab91e5ce2`)
  - `Finance - Companies` (`notebooks/42a02521-1e99-4abc-8863-bd006ba8d545`)
  - `Finance - Agentic System` (`notebooks/ebb3e0a2-2220-4e6d-bcd7-704c350c44ac`)

### 2. NotebookLM CLI (`notebooklm-mcp`) — 已登入驗證
- **Status:** 已完成 `nlm login` 驗證，可直接存取 `f3fd434b-3f91-4f5c-952c-c4b6ae211e1c` 進行問答、研究與來源匯入。

### 3. Google Drive (`gdrive` CLI Plugin) — 已連線驗證
- **Account:** `sodeon@gmail.com`
- **Course Folder:** `總經教學` (`1r8w1G2vRK4SVV14fMHlp4ofSe9kz2hvF`)
  - Subfolder `ch12` (`1dbiGD3AE1i8xmMx0McSXRwBTKRZJMWOI`)
  - **Original Plan Reference:** `第十章ptx.pptx`（File ID: `1nhjmrXb0_ekRI1vBoFjOJl4P4b3TzOdP`，58 頁《經濟成長理論》）
    - 已完整解析並索引於本機 [docs/ch10-original-plan.md](./docs/ch10-original-plan.md)，亦同步收錄為專案 Gemini Notebook 來源。
- **Other Detected Reference:** `總體經濟學.pdf` (`1C8jjytizXh4tpViUxm_cGxIQ48e_4mWf`)

### Agent Instructions
- Ground course research, data, and claims using **`元智 - 總體經濟學 Ch12`** (`notebooks/f3fd434b-3f91-4f5c-952c-c4b6ae211e1c`) via `gemini-notebook` or `notebooklm-mcp`.
- **Original Ch10 Plan Integration Rule:** Always keep `第十章ptx.pptx`（[docs/ch10-original-plan.md](./docs/ch10-original-plan.md)）in mind as the original baseline plan. Whenever the user proposes or refines new teaching content (e.g., 高資產客戶管理、貧富差距、AI 如何影響經濟 or additional topics), proactively evaluate and advise which concepts from `第十章ptx.pptx` can be naturally woven in (and how to simplify them for sophomores) versus which ones do not fit and should be dropped.
- **Person Portrait Visual Rule (All Topics):** Across **every** course topic (both quick-review drafts and final interactive slides), whenever a specific person is mentioned or quoted (economists, investors, entrepreneurs, scholars), include a small, clean portrait photo (unobtrusive, compact framing so it does not crowd the layout) to give sophomore students an immediate visual connection. Pre-fetched, verified portraits are stored in `public/images/people/` (index at `public/images/people/manifest.json` and Mac preview at `drafts/people-gallery.html`); proactively fetch and visually verify new portraits into `public/images/people/` whenever additional figures are introduced.
- Use `gdrive readonly` commands when referencing course files stored in Google Drive (never run `gdrive mutate` commands unless explicitly requested).
