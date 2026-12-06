import { createBoardSlide } from '../../boardSlide.js';

export const slide11 = createBoardSlide({
  id: 'p1-slide-11',
  eyebrow: '10 追求 Alpha｜50 分鐘斷點',
  eyebrowClass: 'green',
  badgeRight: '☕ 第 1 節壓軸',
  time: '5 min',
  title: '進攻派靠什麼賺超額獲利？以及為何仍會有「富不過三代」？',
  subtitle:
    '散戶追超額報酬靠猜 K 線；高資產進攻派靠三大結構優勢——但踩錯四大地雷一樣會歸零。',
  source: '原 Ch10.5 時間偏好率（λ）｜第 1 節（50 分鐘）課間休息 10 分鐘斷點',
  notes: {
    'step-0':
      '講完穩健守成的 7~8%，來看另一群想把 1 億變成 5 億的進攻派——他們絕不是靠每天看五分 K 當沖！',
    'step-1':
      '【進攻三武器 vs 翻船四地雷】進攻派靠三個一般人拿不到的結構優勢：1. Access 提前卡位 Pre-IPO / VC（如 SpaceX、OpenAI）與頂級對沖基金；2. 耐心資本（Illiquidity Premium），願鎖 7~10 年不變現（呼應原 Ch10.5 極低時間偏好率 λ）；3. 產業直投 Club Deal，出錢又給訂單！但就算如此，歷史上仍不斷上演富不過三代——過度集中跟順風開槓桿是最快歸零的兩條路。',
    'step-2':
      '【50 分鐘課間休息思考題】我們第 1 節 50 分鐘剛好切在這裡！把這題留給同學下課 10 分鐘聊：「如果明天突然繼承 1 億台幣，你會全押穩健 7~8%、拼超額獲利，還是全放定存？」第 2 節回來先舉手投票 30 秒，再看這筆龐大資金如何撬動股市與實體經濟！',
  },
  bodyHtml: `
    <div class="sb-grid-2" data-step="1" style="flex:1;">
      <div class="sb-card green">
        <h3 style="color:var(--green);">⚔️ 進攻派取得 Alpha 的三大結構武器</h3>
        <ul style="gap:14px;">
          <li>
            <strong>1. 門檻與資訊優勢（Access）：</strong>提早卡位未上市獨角獸（SpaceX、OpenAI 等 Pre-IPO / VC）與頂級對沖基金。
          </li>
          <li>
            <strong>2. 耐心資本（Illiquidity Premium）：</strong>願鎖資金 <strong style="color:var(--green);">7 ~ 10 年</strong>不動，換取市場給予的非流動性高溢價（極低時間偏好率 λ）。
          </li>
          <li>
            <strong>3. 產業專業與直投（Club Deal）：</strong>企業家合資投資自己最懂的上下游供應鏈，<strong>出錢又給訂單</strong>，大幅拉高勝率！
          </li>
        </ul>
      </div>

      <div class="sb-card red">
        <h3 style="color:var(--red);">⚠️ 為何仍會「富不過三代」？4 大翻船地雷</h3>
        <ul style="gap:11px;">
          <li>
            <strong>過度集中單一資產：</strong>90% 身家押在單一公司股票或單一房市，產業反轉直接全滅。
          </li>
          <li>
            <strong>順風過度質借、逆風斷頭：</strong>低利時亂開槓桿，遇升息股災在最低點被迫砍倉。
          </li>
          <li>
            <strong>未設信託與遺囑：</strong>創辦人離世引發子女爭產訴訟，企業經營停擺。
          </li>
          <li>
            <strong>突然致富盲目進攻：</strong>沒先蓋好守成底倉，就亂投不熟的新創或詐騙私募。
          </li>
        </ul>
      </div>
    </div>

    <div
      data-step="2"
      style="margin-top:18px; background:var(--yellow-soft); border:3.5px solid var(--yzu-yellow); border-radius:22px; padding:16px 26px; display:flex; align-items:center; justify-content:space-between; gap:20px; flex-shrink:0;"
    >
      <div>
        <div style="font-size:21px; font-weight:900; color:#8A5D00; margin-bottom:4px;">
          ☕ 第 1 節（50 min）課間休息 10 分鐘思考題
        </div>
        <div style="font-size:23px; font-weight:800; color:var(--ink); line-height:1.38;">
          「如果明天突然繼承 1 億台幣，你會全押穩健 7~8%、拼超額獲利，還是全放定存？為什麼？」
        </div>
      </div>
      <span class="sb-stat-pill yellow" style="flex-shrink:0; border:2.5px solid #8A5D00;">
        下課回來：撬動股市與 PE →
      </span>
    </div>
  `,
});
