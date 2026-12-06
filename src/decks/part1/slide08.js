import { createBoardSlide } from '../../boardSlide.js';

export const slide08 = createBoardSlide({
  id: 'p1-slide-08',
  eyebrow: '07 制度起源',
  eyebrowClass: 'purple',
  title: '現代公司制度的起源：股權、經理人與員工從哪裡來？',
  subtitle:
    '理解四百年的「委託代理制度」演進，就能看懂為何 CEO 拿天價股權、而基層員工領固定薪資。',
  source:
    '制度演進：VOC (1602)、Berle & Means (1932)《現代公司與私有財產》、Jensen & Meckling (1976) 代理理論',
  notes: {
    'step-0':
      '我們剛剛看到美國 CEO 薪資暴衝到基層的 281 倍，也看到資金優先流進大股東口袋——但你有沒有想過，「股東、專業經理人、員工」這套現代公司分工究竟從哪裡來？',
    'step-1':
      '【左側四百年制度演化與三層架構】1602 年荷蘭東印度公司（VOC）發明全球第一家公開發行股票與有限責任公司，讓人人能集資出海；1850 年代歐美蓋鐵路資本太龐大、單一家族出不起，催生專職高階經理階層；1932 年 Berle & Means 正式寫下「所有權與經營權分離」；1976 年 Jensen & Meckling 提出代理理論（Agency Theory），教股東怎麼用股權激勵綁定代理人。',
    'step-2':
      '【右側如何解釋財富分配】這套制度把企業分成三層：員工領優先、穩定的固定薪資契約；股東承擔破產風險、換取無上限的「剩餘索取權」；為了避免專業經理人亂花股東的錢，現代公司大量發放股票選擇權給 CEO——結果就是大股東與高階代理人一起搭上股權暴漲列車，而固定薪資的基層被遠遠甩在後頭。',
  },
  bodyHtml: `
    <div class="sb-grid-2-wide">
      <div class="sb-card" data-step="1" style="padding:18px 20px; justify-content:center;">
        <svg viewBox="0 0 980 540" style="width:100%; height:auto; display:block;">
          <!-- Top Timeline Strip (4 Milestones) -->
          <rect x="8" y="10" width="214" height="126" rx="18" fill="#EAF1FC" stroke="#1E64D8" stroke-width="3" />
          <text x="115" y="42" text-anchor="middle" font-size="22" font-weight="900" fill="#1E64D8">1602 VOC</text>
          <text x="115" y="72" text-anchor="middle" font-size="19" font-weight="800" fill="#1A1A1A">荷蘭東印度公司</text>
          <text x="115" y="100" text-anchor="middle" font-size="17" font-weight="700" fill="#555">首家公開股票</text>
          <text x="115" y="122" text-anchor="middle" font-size="17" font-weight="700" fill="#555">＋ 有限責任制度</text>

          <path d="M 226 73 L 252 73 M 244 65 L 253 73 L 244 81" data-draw="1" fill="none" stroke="#1A1A1A" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />

          <rect x="258" y="10" width="214" height="126" rx="18" fill="#EAF1FC" stroke="#1E64D8" stroke-width="3" />
          <text x="365" y="42" text-anchor="middle" font-size="22" font-weight="900" fill="#1E64D8">1850s 鐵路時代</text>
          <text x="365" y="72" text-anchor="middle" font-size="19" font-weight="800" fill="#1A1A1A">歐美巨型基建</text>
          <text x="365" y="100" text-anchor="middle" font-size="17" font-weight="700" fill="#555">單一家族出不起巨資</text>
          <text x="365" y="122" text-anchor="middle" font-size="17" font-weight="700" fill="#555">催生職業經理階層</text>

          <path d="M 476 73 L 502 73 M 494 65 L 503 73 L 494 81" data-draw="1" fill="none" stroke="#1A1A1A" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />

          <rect x="508" y="10" width="214" height="126" rx="18" fill="#F1F0FF" stroke="#635BFF" stroke-width="3" />
          <text x="615" y="42" text-anchor="middle" font-size="18.5" font-weight="900" fill="#635BFF">1932 Berle &amp; Means</text>
          <text x="615" y="72" text-anchor="middle" font-size="19" font-weight="800" fill="#1A1A1A">兩權正式分離</text>
          <text x="615" y="100" text-anchor="middle" font-size="17" font-weight="700" fill="#555">所有權（股東）</text>
          <text x="615" y="122" text-anchor="middle" font-size="17" font-weight="700" fill="#555">≠ 經營權（經理人）</text>

          <path d="M 726 73 L 752 73 M 744 65 L 753 73 L 744 81" data-draw="1" fill="none" stroke="#1A1A1A" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />

          <rect x="758" y="10" width="214" height="126" rx="18" fill="#F1F0FF" stroke="#635BFF" stroke-width="3" />
          <text x="865" y="42" text-anchor="middle" font-size="16.5" font-weight="900" fill="#635BFF">1976 Jensen &amp; Meckling</text>
          <text x="865" y="72" text-anchor="middle" font-size="19" font-weight="800" fill="#1A1A1A">現代代理理論</text>
          <text x="865" y="100" text-anchor="middle" font-size="17" font-weight="700" fill="#555">Agency Theory</text>
          <text x="865" y="122" text-anchor="middle" font-size="17" font-weight="700" fill="#555">股權激勵對齊利益</text>

          <!-- Divider -->
          <line x1="18" y1="158" x2="962" y2="158" stroke="#D4D0C8" stroke-width="2.5" stroke-dasharray="8 8" />

          <!-- Tier 1: Shareholders -->
          <rect x="20" y="176" width="940" height="88" rx="20" fill="#EAF1FC" stroke="#1E64D8" stroke-width="3.5" />
          <rect x="38" y="196" width="224" height="48" rx="24" fill="#1E64D8" />
          <text x="150" y="227" text-anchor="middle" font-size="22" font-weight="900" fill="#FFFFFF">👑 股東（委託人）</text>
          <text x="284" y="213" font-size="22" font-weight="900" fill="#004080">所有權 ／ 剩餘索取權（Residual Claim）</text>
          <text x="284" y="245" font-size="19" font-weight="700" fill="#333333">承擔企業風險與有限責任，獨享超額利潤與股權估值長期上漲</text>

          <!-- Arrow 1 -->
          <path d="M 150 264 L 150 306 M 140 296 L 150 308 L 160 296" data-draw="1" fill="none" stroke="#635BFF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
          <rect x="210" y="272" width="670" height="34" rx="17" fill="#FEF7E0" stroke="#F4B400" stroke-width="2.5" />
          <text x="545" y="295" text-anchor="middle" font-size="18.5" font-weight="900" fill="#8A5D00">透過董事會委託 ＋ 發放股票選擇權／RSU 綁定利益</text>

          <!-- Tier 2: Professional Managers -->
          <rect x="20" y="314" width="940" height="88" rx="20" fill="#F1F0FF" stroke="#635BFF" stroke-width="3.5" />
          <rect x="38" y="334" width="224" height="48" rx="24" fill="#635BFF" />
          <text x="150" y="365" text-anchor="middle" font-size="21" font-weight="900" fill="#FFFFFF">👔 專業經理人</text>
          <text x="284" y="351" font-size="22" font-weight="900" fill="#3D35B8">代理人 ／ 經營權（CEO 與高階管理層）</text>
          <text x="284" y="383" font-size="19" font-weight="700" fill="#333333">掌握公司決策與資源配置，透過巨額股權獎酬與股東共享資本紅利</text>

          <!-- Arrow 2 -->
          <path d="M 150 402 L 150 444 M 140 434 L 150 446 L 160 434" data-draw="1" fill="none" stroke="#1A1A1A" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
          <rect x="210" y="410" width="670" height="34" rx="17" fill="#F8F7F4" stroke="#1A1A1A" stroke-width="2.5" />
          <text x="545" y="433" text-anchor="middle" font-size="18.5" font-weight="900" fill="#1A1A1A">勞動契約僱用管理 ＋ 固定薪資與年度績效獎金</text>

          <!-- Tier 3: Employees -->
          <rect x="20" y="452" width="940" height="82" rx="20" fill="#F8F7F4" stroke="#1A1A1A" stroke-width="3.5" />
          <rect x="38" y="469" width="224" height="48" rx="24" fill="#1A1A1A" />
          <text x="150" y="500" text-anchor="middle" font-size="21" font-weight="900" fill="#FFFFFF">🛠️ 基層員工</text>
          <text x="284" y="486" font-size="22" font-weight="900" fill="#1A1A1A">勞動契約 ／ 固定薪資請求權</text>
          <text x="284" y="518" font-size="19" font-weight="700" fill="#444444">優先領取穩定月薪、不承擔公司虧損，但也無法自動分享股權倍數暴漲</text>
        </svg>
      </div>

      <div class="sb-card purple" data-step="2" style="justify-content:space-between;">
        <h3 style="color:var(--purple); margin-bottom:10px;">💡 制度如何解釋資本分配？</h3>

        <div style="display:flex; flex-direction:column; gap:14px; flex:1; justify-content:center;">
          <div class="sb-kv purple" style="margin:0; border-left:5px solid var(--purple); padding:15px 18px;">
            <div class="sb-kv-label" style="color:var(--purple); font-size:21.5px;">1. 為何催生 CEO 天價薪酬？</div>
            <div class="sb-kv-text" style="font-size:21.5px;">
              為防止經理人偷懶或亂花錢（代理成本），1980s 後董事會改發海量<strong>股票選擇權</strong>，直接把 CEO 拉入大股東資本陣營！
            </div>
          </div>

          <div class="sb-kv blue" style="margin:0; border-left:5px solid var(--blue); padding:15px 18px;">
            <div class="sb-kv-label" style="color:var(--blue); font-size:21.5px;">2. 固定薪資 vs. 剩餘索取權</div>
            <div class="sb-kv-text" style="font-size:21.5px;">
              企業市值翻 10 倍時，基層員工薪資漲幅有限；所有超額資本利得，依法歸屬持有<strong>股權</strong>的股東與高階代理人。
            </div>
          </div>

          <div class="sb-kv red" style="margin:0; border-left:5px solid var(--red); padding:15px 18px;">
            <div class="sb-kv-label" style="color:var(--red); font-size:21.5px;">3. 理解高資產世界的起點</div>
            <div class="sb-kv-text" style="font-size:21.5px;">
              單純出售工時很難跨越財富階層——擁有<strong>優質企業股權與生產性資產</strong>，才是參與資本複利的入場券。
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
});
