/**
 * 五行元素类型
 */
export type Element = 'wood' | 'fire' | 'earth' | 'metal' | 'water';

/**
 * 天干类型
 */
export type HeavenlyStem =
  | 'jia'  // 甲
  | 'yi'    // 乙
  | 'bing' // 丙
  | 'ding' // 丁
  | 'wu'   // 戊
  | 'ji'   // 己
  | 'geng' // 庚
  | 'xin'  // 辛
  | 'ren'  // 壬
  | 'gui'; // 癸

/**
 * 地支类型
 */
export type EarthlyBranch =
  | 'zi'   // 子
  | 'chou' // 丑
  | 'yin'  // 寅
  | 'mao'  // 卯
  | 'chen' // 辰
  | 'si'   // 巳
  | 'wu'   // 午
  | 'wei'  // 未
  | 'shen' // 申
  | 'you'  // 酉
  | 'xu'   // 戌
  | 'hai'; // 亥

/**
 * 柱柱
 */
export interface Pillar {
  heavenlyStem: string;
  earthlyBranch: string;
  element: Element;
  displayName: string;
}

/**
 * 八字排盘结果
 */
export interface BaziResult {
  yearPillar: Pillar;
  monthPillar: Pillar;
  dayPillar: Pillar;
  hourPillar: Pillar;
  missingElements: Element[];
  dominantElement: Element;
  dayMaster: {
    stem: string;
    element: Element;
    strength: 'strong' | 'weak';
  };
}

/**
 * 日期信息
 */
export interface DateInfo {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  isLunar?: boolean;
}
