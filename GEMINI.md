# Project Context

## Course Overview

- **Course:** 元智大學大二上 — 總體經濟學（Ch12 專題，3 節 × 50 分鐘，共 150 分鐘）
- **Deliverables:** 口說講稿（`script.md`）與無縫互動式向量投影片（`src/slides/` → `dist/index.html`）
- **Core Topics:** 高資產客戶管理、貧富差距、AI 如何影響經濟（其餘章節與細節待後續討論定稿）

## Connected Cloud Services

### 1. Gemini Notebook (`gemini-notebook` MCP)
- **MCP Server:** `gemini-notebook` (`https://notebook.googleapis.com/mcp`) — 已通過 OAuth 驗證
- **Project Notebook:** _（待確認：可新建專屬筆記本如 `元智 - 總體經濟學 Ch12`，或連結既有筆記本）_
- **Related Existing Notebooks (Available for Reference):**
  - `Finance - Fundamentals` (`notebooks/2f73e1f0-4bb6-4b84-9728-a5a9295a4ac9`)
  - `AI` (`notebooks/e0cb8f2e-e548-4790-85e3-b59ab91e5ce2`)
  - `Finance - Companies` (`notebooks/42a02521-1e99-4abc-8863-bd006ba8d545`)
  - `Finance - Agentic System` (`notebooks/ebb3e0a2-2220-4e6d-bcd7-704c350c44ac`)

### 2. Google Drive (`gdrive` CLI Plugin)
- **Account:** `sodeon@gmail.com` — 已連線驗證
- **Detected Reference File:**
  - `總體經濟學.pdf` (File ID: `1C8jjytizXh4tpViUxm_cGxIQ48e_4mWf`)

### 3. NotebookLM CLI (`notebooklm-mcp`)
- **Status:** 已安裝並註冊於 Antigravity MCP；若需啟用 NotebookLM 問答／研究匯入功能，於終端機執行一次 `nlm login` 即可完成登入。

### Agent Instructions
- Once the user confirms or creates the dedicated Gemini Notebook for this course, update the **Project Notebook** Resource ID above and ground course research/claims using `list_sources` / `get_source` / `create_source` / `upload_source`.
- Use `gdrive readonly` commands when referencing course textbooks or handouts stored in Google Drive (never run `gdrive mutate` commands unless explicitly requested).
