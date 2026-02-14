import { Element } from './bazi';

/**
 * 水晶产品信息
 */
export interface Crystal {
  id: string;
  name: string;
  nameEn: string;
  elements: Element[];
  description: string;
  benefits: string[];
  price: {
    amount: number;
    currency: string;
  };
  image: string;
  color: string;
  chakra?: string;
}

/**
 * 水晶分类
 */
export type CrystalCategory =
  | 'pendant'
  | 'bracelet'
  | 'ring'
  | 'raw'
  | 'sphere'
  | 'pyramid';

/**
 * 推荐的水晶产品
 */
export interface RecommendedCrystal extends Crystal {
  matchScore: number;
  reason: string;
}
