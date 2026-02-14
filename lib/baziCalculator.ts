import { Element, HeavenlyStem, EarthlyBranch, Pillar, BaziResult, DateInfo } from '@/types/bazi';

/**
 * 天干五行映射
 */
const HEAVENLY_STEMS: Record<HeavenlyStem, Element> = {
  jia: 'wood',
  yi: 'wood',
  bing: 'fire',
  ding: 'fire',
  wu: 'earth',
  ji: 'earth',
  geng: 'metal',
  xin: 'metal',
  ren: 'water',
  gui: 'water',
};

/**
 * 天干中文名称
 */
const HEAVENLY_STEM_NAMES: Record<HeavenlyStem, string> = {
  jia: '甲',
  yi: '乙',
  bing: '丙',
  ding: '丁',
  wu: '戊',
  ji: '己',
  geng: '庚',
  xin: '辛',
  ren: '壬',
  gui: '癸',
};

/**
 * 地支五行映射
 */
const EARTHLY_BRANCHES: Record<EarthlyBranch, Element> = {
  zi: 'water',
  chou: 'earth',
  yin: 'wood',
  mao: 'wood',
  chen: 'earth',
  si: 'fire',
  wu: 'earth',
  wei: 'earth',
  shen: 'metal',
  you: 'metal',
  xu: 'earth',
  hai: 'water',
};

/**
 * 地支中文名称
 */
const EARTHLY_BRANCH_NAMES: Record<EarthlyBranch, string> = {
  zi: '子',
  chou: '丑',
  yin: '寅',
  mao: '卯',
  chen: '辰',
  si: '巳',
  wu: '午',
  wei: '未',
  shen: '申',
  you: '酉',
  xu: '戌',
  hai: '亥',
};

/**
 * 五行中文名称
 */
const ELEMENT_NAMES: Record<Element, string> = {
  wood: '木',
  fire: '火',
  earth: '土',
  metal: '金',
  water: '水',
};

/**
 * 计算八字排盘
 */
export function calculateBazi(dateInfo: DateInfo): BaziResult {
  const { year, month, day, hour } = dateInfo;

  // 计算年柱（简化版）
  const yearStem = getHeavenlyStemOfYear(year);
  const yearBranch = getEarthlyBranchOfYear(year);
  const yearPillar = createPillar(yearStem, yearBranch);

  // 计算月柱（简化版）
  const monthStem = getHeavenlyStemOfMonth(year, month);
  const monthBranch = getEarthlyBranchOfMonth(month);
  const monthPillar = createPillar(monthStem, monthBranch);

  // 计算日柱（简化版）
  const dayStem = getHeavenlyStemOfDay(year, month, day);
  const dayBranch = getEarthlyBranchOfDay(year, month, day);
  const dayPillar = createPillar(dayStem, dayBranch);

  // 计算时柱（简化版）
  const hourStem = getHeavenlyStemOfHour(dayStem, hour);
  const hourBranch = getEarthlyBranchOfHour(hour);
  const hourPillar = createPillar(hourStem, hourBranch);

  // 分析五行
  const allElements: Element[] = [
    yearPillar.element,
    monthPillar.element,
    dayPillar.element,
    hourPillar.element,
  ];

  const elementCounts: Record<Element, number> = {
    wood: 0,
    fire: 0,
    earth: 0,
    metal: 0,
    water: 0,
  };

  allElements.forEach((el) => elementCounts[el]++);

  const missingElements: Element[] = Object.entries(elementCounts)
    .filter(([_, count]) => count === 0)
    .map(([element]) => element as Element);

  const dominantElement: Element = Object.entries(elementCounts)
    .sort((a, b) => b[1] - a[1])[0][0] as Element;

  // 日主分析
  const dayMaster = {
    stem: HEAVENLY_STEM_NAMES[dayStem],
    element: HEAVENLY_STEMS[dayStem],
    strength: calculateDayMasterStrength(dayPillar, monthPillar),
  };

  return {
    yearPillar,
    monthPillar,
    dayPillar,
    hourPillar,
    missingElements,
    dominantElement,
    dayMaster,
  };
}

/**
 * 创建柱
 */
function createPillar(stem: HeavenlyStem, branch: EarthlyBranch): Pillar {
  return {
    heavenlyStem: HEAVENLY_STEM_NAMES[stem],
    earthlyBranch: EARTHLY_BRANCH_NAMES[branch],
    element: HEAVENLY_STEMS[stem], // 以天干为主
    displayName: `${HEAVENLY_STEM_NAMES[stem]}${EARTHLY_BRANCH_NAMES[branch]}`,
  };
}

/**
 * 计算日主强弱
 */
function calculateDayMasterStrength(
  dayPillar: Pillar,
  monthPillar: Pillar
): 'strong' | 'weak' {
  const dayElement = dayPillar.element;
  const monthElement = monthPillar.element;

  // 简化版判断：同月为同五行或相生五行则为强
  if (dayElement === monthElement) return 'strong';
  if (isSupporting(dayElement, monthElement)) return 'strong';
  return 'weak';
}

/**
 * 判断是否相生
 */
function isSupporting(source: Element, target: Element): boolean {
  const supportingRelations: Record<Element, Element> = {
    wood: 'fire',   // 木生火
    fire: 'earth',  // 火生土
    earth: 'metal', // 土生金
    metal: 'water', // 金生水
    water: 'wood',  // 水生木
  };
  return supportingRelations[source] === target;
}

// ========== 简化版计算函数 ==========

/**
 * 获取年干（简化版，按天干十年一循环）
 */
function getHeavenlyStemOfYear(year: number): HeavenlyStem {
  const stems: HeavenlyStem[] = ['geng', 'xin', 'ren', 'gui', 'jia', 'yi', 'bing', 'ding', 'wu', 'ji'];
  const index = year % 10;
  const stemIndex = index >= 4 ? index - 4 : index + 6;
  return stems[stemIndex % 10];
}

/**
 * 获取年支（简化版，按地支十二年一循环）
 */
function getEarthlyBranchOfYear(year: number): EarthlyBranch {
  const branches: EarthlyBranch[] = ['shen', 'you', 'xu', 'hai', 'zi', 'chou', 'yin', 'mao', 'chen', 'si', 'wu', 'wei'];
  const index = year % 12;
  const branchIndex = index >= 4 ? index - 4 : index + 8;
  return branches[branchIndex % 12];
}

/**
 * 获取月干（简化版）
 */
function getHeavenlyStemOfMonth(year: number, month: number): HeavenlyStem {
  // 简化：年干为基础推算
  const yearStem = getHeavenlyStemOfYear(year);
  const stemIndex = (Object.values(HEAVENLY_STEMS).indexOf(HEAVENLY_STEMS[yearStem]) + month - 1) % 10;
  return Object.keys(HEAVENLY_STEMS)[stemIndex] as HeavenlyStem;
}

/**
 * 获取月支
 */
function getEarthlyBranchOfMonth(month: number): EarthlyBranch {
  const branches: EarthlyBranch[] = ['yin', 'mao', 'chen', 'si', 'wu', 'wei', 'shen', 'you', 'xu', 'hai', 'zi', 'chou'];
  return branches[(month + 1) % 12];
}

/**
 * 获取日干（简化版，非精确算法）
 */
function getHeavenlyStemOfDay(year: number, month: number, day: number): HeavenlyStem {
  // 注意：实际八字计算需要查阅万年历
  // 这里使用简化算法用于演示
  const baseStem = getHeavenlyStemOfYear(year);
  const dayOfYear = day; // 简化
  const stemIndex = (Object.values(HEAVENLY_STEMS).indexOf(HEAVENLY_STEMS[baseStem]) + dayOfYear) % 10;
  return Object.keys(HEAVENLY_STEMS)[stemIndex] as HeavenlyStem;
}

/**
 * 获取日支（简化版）
 */
function getEarthlyBranchOfDay(year: number, month: number, day: number): EarthlyBranch {
  // 简化版
  const branches: EarthlyBranch[] = ['zi', 'chou', 'yin', 'mao', 'chen', 'si', 'wu', 'wei', 'shen', 'you', 'xu', 'hai'];
  const dayOfYear = day + month * 30; // 非常粗糙
  return branches[dayOfYear % 12];
}

/**
 * 获取时干（五鼠遁）
 */
function getHeavenlyStemOfHour(dayStem: HeavenlyStem, hour: number): HeavenlyStem {
  // 甲/己日 -> 甲子 -> 乙丑 -> 丙寅...
  const fiveRat遁: Record<HeavenlyStem, HeavenlyStem[]> = {
    jia: ['jia', 'yi', 'bing', 'ding', 'wu', 'ji', 'geng', 'xin', 'ren', 'gui'],
    yi: ['yi', 'bing', 'ding', 'wu', 'ji', 'geng', 'xin', 'ren', 'gui', 'jia'],
    bing: ['bing', 'ding', 'wu', 'ji', 'geng', 'xin', 'ren', 'gui', 'jia', 'yi'],
    ding: ['ding', 'wu', 'ji', 'geng', 'xin', 'ren', 'gui', 'jia', 'yi', 'bing'],
    wu: ['wu', 'ji', 'geng', 'xin', 'ren', 'gui', 'jia', 'yi', 'bing', 'ding'],
    ji: ['wu', 'ji', 'geng', 'xin', 'ren', 'gui', 'jia', 'yi', 'bing', 'ding'],
    geng: ['geng', 'xin', 'ren', 'gui', 'jia', 'yi', 'bing', 'ding', 'wu', 'ji'],
    xin: ['xin', 'ren', 'gui', 'jia', 'yi', 'bing', 'ding', 'wu', 'ji', 'geng'],
    ren: ['ren', 'gui', 'jia', 'yi', 'bing', 'ding', 'wu', 'ji', 'geng', 'xin'],
    gui: ['gui', 'jia', 'yi', 'bing', 'ding', 'wu', 'ji', 'geng', 'xin', 'ren'],
  };

  const hourBranchIndex = Math.floor((hour + 1) / 2) % 12;
  return fiveRat遁[dayStem][hourBranchIndex];
}

/**
 * 获取时支
 */
function getEarthlyBranchOfHour(hour: number): EarthlyBranch {
  const branches: EarthlyBranch[] = ['zi', 'chou', 'yin', 'mao', 'chen', 'si', 'wu', 'wei', 'shen', 'you', 'xu', 'hai'];
  return branches[Math.floor((hour + 1) / 2) % 12];
}
