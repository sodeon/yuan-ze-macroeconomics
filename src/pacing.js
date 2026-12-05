/**
 * 簡報演講節奏與停頓設定檔（想手動減少或增加「按往下」的次數，只要改這裡！）
 *
 * 欄位說明：
 * - stops：這頁需要講者「手動停住／按一下」的步驟標籤清單。
 *   - 含有 'step-video' 時，到達該頁最後一步就會從實景框無縫放大展開播放影片；
 *     再按一次右鍵（→ / PageDown）就會立刻離開影片並全幅平移進入下一頁！
 * - autoPlayFrom：進入該頁時要從哪個初始狀態自動連播到 stops[0]（設為 null 則停在 stops[0] 等手動按）。
 * - autoPlayDuration：自動連播動畫的總秒數（秒）。
 */
export const SLIDE_PACING = {
  'slide-01': {
    // 課程封面：停在標題頁，按 1 下展開 3 堂 × 50 分鐘課程主軸時間軸
    autoPlayFrom: null,
    stops: ['step-0', 'step-1'],
  },
  'slide-02': {
    // 移入畫面後自動展開三個核心議題的總體經濟連結脈絡（含互動切換）
    autoPlayFrom: 'step-0',
    stops: ['step-1', 'step-2'],
    autoPlayDuration: 1.0,
  },
};
