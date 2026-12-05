/**
 * 簡報演講節奏與停頓設定檔（集中控制各頁 stops 與自動連播）
 */
export const SLIDE_PACING = {
  'slide-01': { autoPlayFrom: 'step-0', stops: ['step-1', 'step-2'], autoPlayDuration: 0.9 },
  'slide-02': { autoPlayFrom: null, stops: ['step-0', 'step-1', 'step-2'] },
  'slide-03': { autoPlayFrom: null, stops: ['step-0', 'step-1', 'step-2'] },
  'slide-04': { autoPlayFrom: 'step-0', stops: ['step-1', 'step-2'], autoPlayDuration: 0.9 },
  'slide-05': { autoPlayFrom: 'step-0', stops: ['step-1', 'step-2'], autoPlayDuration: 1.0 },
  'slide-06': { autoPlayFrom: 'step-0', stops: ['step-1', 'step-2'], autoPlayDuration: 1.1 },
  'slide-07': { autoPlayFrom: null, stops: ['step-0', 'step-1', 'step-2'] },
  'slide-08': { autoPlayFrom: null, stops: ['step-0', 'step-1'] },
  'slide-09': { autoPlayFrom: 'step-0', stops: ['step-1', 'step-2'], autoPlayDuration: 1.0 },
  'slide-10': { autoPlayFrom: 'step-0', stops: ['step-1', 'step-2'], autoPlayDuration: 0.8 },
  'slide-11': { autoPlayFrom: 'step-0', stops: ['step-1', 'step-2'], autoPlayDuration: 0.8 },
  'slide-12': { autoPlayFrom: 'step-0', stops: ['step-1', 'step-2'], autoPlayDuration: 1.0 },
  'slide-13': { autoPlayFrom: 'step-0', stops: ['step-1', 'step-2'], autoPlayDuration: 1.0 },
  'slide-14': { autoPlayFrom: 'step-0', stops: ['step-1', 'step-2'], autoPlayDuration: 0.9 },
  'slide-15': { autoPlayFrom: 'step-0', stops: ['step-1'], autoPlayDuration: 0.9 },
};
