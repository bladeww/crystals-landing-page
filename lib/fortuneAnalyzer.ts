import type {
  BaziResult,
  Pillar,
} from '@/types/bazi';
import type {
  FortuneAnalysis,
  LoveFortune,
  WealthFortune,
  HealthFortune,
  CareerFortune,
  LoveStatus,
  WealthStatus,
  HealthStatus,
  CareerStatus,
} from '@/types/fortune';

/**
 * 运势分析器 - 根据八字命盘分析四柱运势
 */

/**
 * 综合运势分析
 */
export function analyzeFortune(
  bazi: BaziResult,
  gender: 'male' | 'female'
): FortuneAnalysis {
  const love = analyzeLoveFortune(bazi, gender);
  const wealth = analyzeWealthFortune(bazi, gender);
  const health = analyzeHealthFortune(bazi, gender);
  const career = analyzeCareerFortune(bazi, gender);

  const overallScore = Math.round(
    (love.score + wealth.score + health.score + career.score) / 4
  );

  // 综合幸运
  const lucky = {
    color: love.luckyColor,
    number: love.luckyNumber,
    direction: wealth.luckyDirection,
  };

  return {
    love,
    wealth,
    health,
    career,
    overallScore,
    lucky,
  };
}

/**
 * 桃情运势分析
 */
function analyzeLoveFortune(
  bazi: BaziResult,
  gender: 'male' | 'female'
): LoveFortune {
  const { dayPillar, monthPillar, yearPillar, missingElements } = bazi;

  // 简化版分析逻辑
  let score = 50; // 基础分
  let status: LoveStatus = 'single';
  const advice: string[] = [];
  let description = '';

  // 日主五行对感情影响
  const dayElement = dayPillar.element;

  // 桃缘宫位（简化）
  const romancePalace = getRomancePalace(dayPillar.earthlyBranch);

  // 桃情星（简化）
  const hasRedLuan = dayPillar.earthlyBranch === 'si' || monthPillar.earthlyBranch === 'si';
  const hasTianXi = dayPillar.heavenlyStem === 'bing' || dayPillar.heavenlyStem === 'ding';

  // 根据五行和星曜计算
  if (hasRedLuan || hasTianXi) {
    score += 20;
    status = 'dating';
    description = '感情运势较好，有机会遇到心仪对象';
    advice.push('本周社交运佳，多参加活动');
    advice.push('穿着粉色系衣物增强魅力');
  } else if (romancePalace === 'strong') {
    score += 15;
    status = gender === 'female' ? 'stable' : 'dating';
    description = gender === 'female'
      ? '感情稳定，有望发展'
      : '有发展机会，但需主动';
    advice.push('保持耐心，水到渠成');
  } else if (missingElements.includes('fire')) {
    score -= 10;
    status = 'single';
    description = '感情运平平，需耐心等待';
    advice.push('多穿红色系衣物补火');
    advice.push('佩戴粉水晶增强桃花');
  } else {
    status = 'single';
    description = '当前感情运势平淡';
    advice.push('静待良机');
    advice.push('提升个人魅力');
  }

  // 根据性别调整
  if (gender === 'female') {
    // 女性分析
    if (dayElement === 'water') {
      score += 10;
      advice.push('水日主女性温柔有魅力');
    }
  } else {
    // 男性分析
    if (dayElement === 'wood') {
      score += 10;
      advice.push('木日主男性稳重可靠');
    }
  }

  // 限制分数范围
  score = Math.max(0, Math.min(100, score));

  return {
    score,
    status,
    description,
    advice: advice.slice(0, 3),
    luckyColor: getLuckyColor(dayElement),
    luckyNumber: getLuckyNumber(bazi),
    luckyDays: getLuckyDays(bazi),
  };
}

/**
 * 财运分析
 */
function analyzeWealthFortune(
  bazi: BaziResult,
  gender: 'male' | 'female'
): WealthFortune {
  const { dayPillar, monthPillar, yearPillar, missingElements } = bazi;

  let score = 50;
  let status: WealthStatus = 'stable';
  const advice: string[] = [];
  let description = '';

  // 命宫分析（简化）
  const wealthPalace = getWealthPalace(dayPillar.earthlyBranch);

  // 武曲星（财星）
  const hasWuQu = dayPillar.earthlyBranch === 'shen' || monthPillar.earthlyBranch === 'shen';

  if (hasWuQu) {
    score += 25;
    status = 'booming';
    description = '财运旺盛，正财偏财皆有';
    advice.push('把握投资机会');
    advice.push('可尝试偏财方向');
  } else if (wealthPalace === 'strong') {
    score += 15;
    status = 'stable';
    description = '财运稳定，稳步增长';
    advice.push('持续努力，财运自来');
  } else if (missingElements.includes('metal')) {
    score -= 15;
    status = 'low';
    description = '财运低迷，需努力积累';
    advice.push('佩戴金属性水晶补财');
    advice.push('多与属金的人来往');
  } else {
    description = '财运平平，守正即可';
    advice.push('脚踏实地，积少成多');
  }

  // 正财 vs 偏财
  let mainIncome = '平稳';
  let sideIncome = '一般';

  if (hasWuQu) {
    mainIncome = '旺盛';
    sideIncome = '有机会';
  } else if (score > 60) {
    mainIncome = '良好';
    sideIncome = '偶尔';
  } else if (score < 40) {
    mainIncome = '需要努力';
    sideIncome = '暂无';
  }

  // 财运方位
  const luckyDirection = getLuckyDirection(dayPillar.element);

  score = Math.max(0, Math.min(100, score));

  return {
    score,
    status,
    description,
    mainIncome,
    sideIncome,
    luckyDirection,
    advice: advice.slice(0, 3),
  };
}

/**
 * 健康运势分析
 */
function analyzeHealthFortune(
  bazi: BaziResult,
  gender: 'male' | 'female'
): HealthFortune {
  const { dayPillar, missingElements } = bazi;

  let score = 60; // 健康基础分较高
  let status: HealthStatus = 'good';
  let description = '';
  const advice: string[] = [];
  const focusAreas: string[] = [];

  // 五行对应身体部位
  const elementHealth: Record<string, string[]> = {
    wood: ['肝胆', '神经', '眼睛'],
    fire: ['心脏', '血液', '小肠'],
    earth: ['脾胃', '消化', '肌肉'],
    metal: ['肺部', '皮肤', '大肠'],
    water: ['肾脏', '生殖', '膀胱'],
  };

  // 疾厄宫（疾病宫）
  const hasDiseaseStar = dayPillar.earthlyBranch === 'wei';

  if (hasDiseaseStar) {
    score -= 20;
    status = 'attention';
    description = '健康运势需关注，注意身体';
    advice.push('定期体检，早发现早治疗');
    advice.push('保持规律作息');
  } else if (missingElements.length >= 2) {
    score -= 10;
    status = 'careful';
    description = '五行缺失较多，注意平衡';
    advice.push('多方面补充能量');
  } else {
    description = '健康状况良好，保持即可';
    advice.push('继续保持健康生活方式');
  }

  // 根据日主五行确定关注部位
  const dayElement = dayPillar.element;
  focusAreas.push(...elementHealth[dayElement]);

  if (missingElements.includes(dayElement)) {
    status = 'careful';
    advice.push(`特别注意${elementHealth[dayElement].join('、')}健康`);
  }

  // 运动建议
  const suitableExercise = getSuitableExercise(dayElement);

  // 禁忌食物
  const avoidFoods = getAvoidFoods(dayElement);

  score = Math.max(0, Math.min(100, score));

  return {
    score,
    status,
    description,
    focusAreas,
    advice,
    suitableExercise,
    avoidFoods,
  };
}

/**
 * 事业运势分析
 */
function analyzeCareerFortune(
  bazi: BaziResult,
  gender: 'male' | 'female'
): CareerFortune {
  const { dayPillar, monthPillar, missingElements } = bazi;

  let score = 50;
  let status: CareerStatus = 'stable';
  const advice: string[] = [];
  const opportunities: string[] = [];
  let description = '';

  // 禄宫分析（简化）
  const careerPalace = getCareerPalace(dayPillar.earthlyBranch);

  // 紫曲星（功名星）
  const hasWenChang = dayPillar.earthlyBranch === 'shen';

  if (hasWenChang) {
    score += 20;
    status = 'rising';
    description = '事业运势旺盛，提升机会多';
    opportunities.push('工作上有晋升机会');
    opportunities.push('可能有贵人相助');
    advice.push('把握机会展现能力');
  } else if (careerPalace === 'strong') {
    score += 15;
    status = 'stable';
    description = '事业稳定，稳步发展';
    advice.push('持续积累，等待时机');
  } else if (missingElements.includes('fire')) {
    score -= 10;
    status = 'challenging';
    description = '事业运势一般，需更加努力';
    advice.push('佩戴红玛瑙增强行动力');
    advice.push('多参加社交活动拓展人脉');
  } else {
    description = '事业运势平淡，稳中求进';
    advice.push('提升专业技能');
  }

  // 发展方向
  const direction = getCareerDirection(dayPillar.element);

  // 贵人
  const noblePerson = getNoblePerson(bazi);

  score = Math.max(0, Math.min(100, score));

  return {
    score,
    status,
    description,
    direction,
    贵人: noblePerson,
    opportunities: opportunities.slice(0, 3),
    advice,
  };
}

// ========== 辅助函数 ==========

/**
 * 获取感情宫位强度
 */
function getRomancePalace(earthlyBranch: string): 'strong' | 'weak' {
  // 简化：卯、酉、子、亥为感情宫
  const romanceBranches = ['mao', 'you', 'zi', 'hai'];
  return romanceBranches.includes(earthlyBranch) ? 'strong' : 'weak';
}

/**
 * 获取财运宫位强度
 */
function getWealthPalace(earthlyBranch: string): 'strong' | 'weak' {
  // 简化：辰、戌、丑、未为财库宫
  const wealthBranches = ['chen', 'xu', 'chou', 'wei'];
  return wealthBranches.includes(earthlyBranch) ? 'strong' : 'weak';
}

/**
 * 获取事业宫位强度
 */
function getCareerPalace(earthlyBranch: string): 'strong' | 'weak' {
  // 简化：寅、申、巳、亥为官星宫
  const careerBranches = ['yin', 'shen', 'si', 'hai'];
  return careerBranches.includes(earthlyBranch) ? 'strong' : 'weak';
}

/**
 * 获取幸运色
 */
function getLuckyColor(element: string): string {
  const colors: Record<string, string> = {
    wood: '绿色',
    fire: '红色',
    earth: '黄色',
    metal: '白色',
    water: '蓝色',
  };
  return colors[element] || '紫色';
}

/**
 * 获取幸运数字
 */
function getLuckyNumber(bazi: BaziResult): number {
  // 简化：根据日柱计算
  const dayStemValues: Record<string, number> = {
    jia: 8, yi: 3, bing: 2, ding: 7,
    wu: 5, ji: 6, geng: 9, xin: 4,
    ren: 1, gui: 0,
  };
  const stemValue = dayStemValues[bazi.dayPillar.heavenlyStem] ?? 5;
  const branchValue = parseInt(bazi.dayPillar.earthlyBranch, 10) || 0;
  return (stemValue + branchValue) % 10;
}

/**
 * 获取幸运日
 */
function getLuckyDays(bazi: BaziResult): string[] {
  // 简化：根据日主五行返回
  const daysByElement: Record<string, string[]> = {
    wood: ['周一', '周四'],
    fire: ['周二', '周五'],
    earth: ['周日', '周三'],
    metal: ['周六'],
    water: ['周一', '周四'],
  };
  return daysByElement[bazi.dayPillar.element] || ['周日'];
}

/**
 * 获取幸运方位
 */
function getLuckyDirection(element: string): string {
  const directions: Record<string, string> = {
    wood: '东方',
    fire: '南方',
    earth: '中央/本地',
    metal: '西方',
    water: '北方',
  };
  return directions[element] || '东方';
}

/**
 * 获取适合运动
 */
function getSuitableExercise(element: string): string {
  const exercises: Record<string, string> = {
    wood: '瑜伽、太极、散步',
    fire: '有氧运动、跑步、球类',
    earth: '力量训练、登山',
    metal: '健身房训练、器械运动',
    water: '游泳、潜水',
  };
  return exercises[element] || '散步';
}

/**
 * 获取禁忌食物
 */
function getAvoidFoods(element: string): string[] {
  const avoidFoods: Record<string, string[]> = {
    wood: ['过于辛辣', '过多油腻'],
    fire: ['过热食物', '过多咖啡'],
    earth: ['过冷食物', '不易消化'],
    metal: ['过咸', '过多加工食品'],
    water: ['过多生冷', '过度进补'],
  };
  return avoidFoods[element] || ['暴饮暴食'];
}

/**
 * 获取事业发展方向
 */
function getCareerDirection(element: string): string {
  const directions: Record<string, string> = {
    wood: '教育、文化、创意产业',
    fire: '媒体、营销、演艺行业',
    earth: '金融、房地产、建筑',
    metal: '科技、制造、法律',
    water: '贸易、物流、航运',
  };
  return directions[element] || '继续深耕本行业';
}

/**
 * 获取贵人
 */
function getNoblePerson(bazi: BaziResult): string {
  // 简化：根据三合计算贵人
  const yearBranch = bazi.yearPillar.earthlyBranch;
  const sanHe: Record<string, string> = {
    zi: '申、辰', chou: '巳、午', yin: '亥、卯', mao: '亥、子',
    chen: '申、子', si: '酉、丑', wu: '丑、卯', wei: '寅、巳',
    shen: '卯、寅', you: '辰、戌', xu: '巳、午', hai: '未、申',
  };
  return sanHe[yearBranch] || '与生肖相合者';
}
