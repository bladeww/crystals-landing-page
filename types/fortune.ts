import type { Element } from './bazi';

/**
 * 运势状态
 */
export type FortuneStatus = 'excellent' | 'good' | 'average' | 'poor';

/**
 * 桃情状态
 */
export type LoveStatus = 'single' | 'ambiguous' | 'dating' | 'stable';

/**
 * 财运状态
 */
export type WealthStatus = 'booming' | 'stable' | 'low';

/**
 * 健康状态
 */
export type HealthStatus = 'excellent' | 'good' | 'attention' | 'careful';

/**
 * 事业状态
 */
export type CareerStatus = 'rising' | 'stable' | 'challenging';

/**
 * 桃情运势分析结果
 */
export interface LoveFortune {
  score: number; // 0-100
  status: LoveStatus;
  description: string;
  advice: string[];
  luckyColor: string;
  luckyNumber: number;
  luckyDays: string[];
}

/**
 * 财运运势分析结果
 */
export interface WealthFortune {
  score: number; // 0-100
  status: WealthStatus;
  description: string;
  mainIncome: string; // 正财运势
  sideIncome: string; // 偏财运势
  luckyDirection: string;
  advice: string[];
}

/**
 * 健康运势分析结果
 */
export interface HealthFortune {
  score: number; // 0-100
  status: HealthStatus;
  description: string;
  focusAreas: string[]; // 重点关注部位
  advice: string[];
  suitableExercise: string;
  avoidFoods: string[];
}

/**
 * 事业运势分析结果
 */
export interface CareerFortune {
  score: number; // 0-100
  status: CareerStatus;
  description: string;
  direction: string; // 发展方向
 贵人: string; // 贵人运
  opportunities: string[]; // 提升机会
  advice: string[];
}

/**
 * 综合运势分析结果
 */
export interface FortuneAnalysis {
  love: LoveFortune;
  wealth: WealthFortune;
  health: HealthFortune;
  career: CareerFortune;
  overallScore: number; // 综合运势评分
  lucky: {
    color: string;
    number: number;
    direction: string;
  };
}
