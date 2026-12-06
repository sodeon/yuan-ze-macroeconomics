import { createBoardSlide, IMG_BASE } from '../../boardSlide.js';

export const slide05 = createBoardSlide({
  id: 'p3-slide-05',
  eyebrow: '五、坦誠復盤認錯 · 05 / 07',
  eyebrowClass: 'red',
  badgeRight: '老師公開復盤',
  time: '2 min',
  title: '坦誠復盤：股市狀況不佳時，推薦霖宏是錯誤選擇',
  subtitle: '金融課最有價值的教材，不是炫耀猜對的飆股，而是把看錯的那一筆攤在陽光下，拆出能救你一輩子的紀律。',
  source: '原 Ch10 與全課連結：Part 1 高資產核心防禦思維 × 原 Ch10 10.2.3 資金集中成熟龍頭之結構現象',
  notes: {
    'step-0':
      '所以今天在課堂上，我要非常明確地講出這個結論：在整體股市狀況不佳的時候，推薦霖宏這檔股票，是一個錯誤的選擇。巴菲特說過一句老話：「只有當潮水退去的時候，你才知道誰在裸泳。」11 月這場退潮，就是最貴但也最真實的一堂課。',
    'step-1':
      '為什麼老師敢在大二同學面前直接承認自己看錯？因為這才是真實的金融課——有錢人最重視的不是你猜對過幾次飆股，而是你對風險與錯誤的誠實度。拆解這個錯誤有三大硬傷：第一，大環境轉弱時系統性 Beta 主導全場，不該買高 Beta；第二，只看外溢營收 +31%，卻低估毛利率僅 3%~8%、前三季還在虧損的弱點；第三，市值僅 27 億的小型股在恐慌時流動性會瞬間蒸發。',
    'step-2':
      '請把底下這張「進場前必問三題」存起來：先看總經水位、辨別龍頭還是外溢、問清下檔獲利地板——將來你們自己投資前先問過一遍，就能少繳很多學費。',
  },
  bodyHtml: `
    <!-- Buffett Portrait Quote -->
    <div class="sb-portrait yellow" data-step="1" style="background:#FFFBF2; border:3px solid #E8D5A3; margin-bottom:18px; flex-shrink:0; padding:13px 22px;">
      <img src="${IMG_BASE}/people/warren-buffett.jpg" alt="Warren Buffett" style="width:76px; height:76px;" />
      <div>
        <div class="sb-portrait-name" style="font-size:24px; color:#1A1A1A;">「只有當潮水退去的時候，你才知道誰在裸泳。」</div>
        <div class="sb-portrait-desc" style="font-size:18.5px; color:#66635C;">
          — Warren Buffett（波克夏董事長）｜對應 2026 年 11 月 PCB 族群大退潮，最赤裸也最誠實的寫照
        </div>
      </div>
    </div>

    <!-- 3 Candid Mistake Cards -->
    <div class="sb-grid-3" data-step="1" style="gap:22px; flex:1; min-height:0;">
      <div class="sb-card red" style="background:#FFF9F9; padding:20px 24px; justify-content:space-between;">
        <div>
          <h3 style="color:#E53935; font-size:25px; margin-bottom:12px;">❌ 錯誤 ①：逆風買高 Beta</h3>
          <p style="font-size:20.5px; line-height:1.52; margin-bottom:12px;">
            當整體股市環境轉弱（大盤回檔、融資多殺多、AI 估值修正），<strong>系統性風險（Beta）主導全場</strong>。
          </p>
          <p style="font-size:20.5px; line-height:1.52; color:#4A4740;">
            這時候挑個股故事（Alpha）救不了往下拉的洪流——<strong>逆風盤的第一原則是降 Beta、控水位</strong>，絕不該去押高波動小股。
          </p>
        </div>
      </div>

      <div class="sb-card red" style="background:#FFF9F9; padding:20px 24px; justify-content:space-between;">
        <div>
          <h3 style="color:#E53935; font-size:25px; margin-bottom:12px;">❌ 錯誤 ②：誤把外溢當護城河</h3>
          <p style="font-size:20.5px; line-height:1.52; margin-bottom:12px;">
            看到單月營收年增 +31% 很迷人，卻低估了「<strong style="color:#E53935;">毛利率僅 3%~8%、前三季仍在虧損</strong>」的致命弱點。
          </p>
          <p style="font-size:20.5px; line-height:1.52; color:#4A4740;">
            龍頭跌深有 30% 毛利與本益比地板接盤；沒有獲利底氣的外溢股，退潮時完全沒有下檔支撐。
          </p>
        </div>
      </div>

      <div class="sb-card red" style="background:#FFF9F9; padding:20px 24px; justify-content:space-between;">
        <div>
          <h3 style="color:#E53935; font-size:25px; margin-bottom:12px;">❌ 錯誤 ③：低估流動性折價</h3>
          <p style="font-size:20.5px; line-height:1.52; margin-bottom:12px;">
            市值僅 <strong>27 億元</strong> 的上櫃中小型股，多頭時籌碼輕、跑得快；一旦遇到櫃買融資斷頭潮，<strong>買盤瞬間蒸發</strong>。
          </p>
          <p style="font-size:20.5px; line-height:1.52; color:#4A4740;">
            在市場恐慌階段，高 Beta 小型股往往面臨「想賣賣不掉、要停損卻砍在地板」的雙重打擊。
          </p>
        </div>
      </div>
    </div>

    <!-- Bottom 3-Question Action Checklist -->
    <div class="sb-card green" data-step="2" style="background:#E7F5EE; margin-top:18px; padding:16px 24px; flex:0 0 auto; border-width:3px; border-top-width:9px; box-shadow:none;">
      <h3 style="color:#1B8A5A; font-size:23px; margin:0 0 12px;">✅ 帶出這間教室的「進場前必問三題」鐵律</h3>
      <div class="sb-grid-3" style="gap:16px;">
        <div style="background:#FFFFFF; border:2px solid #B4E2CB; border-radius:14px; padding:12px 16px;">
          <div style="font-size:18px; font-weight:900; color:#1B8A5A;">CHECK 1｜先看總經水位</div>
          <div style="font-size:18.5px; font-weight:600; color:#1A1A1A; margin-top:4px; line-height:1.42;">現在大盤是順風還是逆風？逆風時先守風險，不追高 Beta。</div>
        </div>
        <div style="background:#FFFFFF; border:2px solid #B4E2CB; border-radius:14px; padding:12px 16px;">
          <div style="font-size:18px; font-weight:900; color:#1B8A5A;">CHECK 2｜辨別龍頭 vs. 外溢</div>
          <div style="font-size:18.5px; font-weight:600; color:#1A1A1A; margin-top:4px; line-height:1.42;">營收成長背後，有沒有毛利率與定價權同步上升？</div>
        </div>
        <div style="background:#FFFFFF; border:2px solid #B4E2CB; border-radius:14px; padding:12px 16px;">
          <div style="font-size:18px; font-weight:900; color:#1B8A5A;">CHECK 3｜問清下檔地板</div>
          <div style="font-size:18.5px; font-weight:600; color:#1A1A1A; margin-top:4px; line-height:1.42;">如果看錯跌 20%，這家公司有沒有實質獲利替股價築底？</div>
        </div>
      </div>
    </div>
  `,
});
