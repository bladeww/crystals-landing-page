import { Crystal } from '@/types/crystal';
import type { Element } from '@/types/bazi';

/**
 * 水晶数据库
 */
export const CRYSTALS: Crystal[] = [
  // 木属性水晶
  {
    id: 'emerald',
    name: '祖母绿',
    nameEn: 'Emerald',
    elements: ['wood'],
    description: '代表生命与成长，有助于增强活力和新生力量',
    benefits: ['增强生命力', '促进成长', '平衡情绪', '缓解压力'],
    price: { amount: 288, currency: 'RM' },
    image: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=400',
    color: '#059669',    // emerald-600
    chakra: '心轮',
  },
  {
    id: 'jade',
    name: '翡翠',
    nameEn: 'Jade',
    elements: ['wood', 'earth'],
    description: '东方宝石之王，招财纳福，保平安',
    benefits: ['招财纳福', '保平安', '化解煞气', '促进健康'],
    price: { amount: 168, currency: 'RM' },
    image: 'https://images.unsplash.com/photo-1605106702734-2051a8883105?w=400',
    color: '#059669',    // emerald-600
    chakra: '心轮',
  },
  {
    id: 'aventurine',
    name: '东陵石',
    nameEn: 'Aventurine',
    elements: ['wood'],
    description: '幸运之石，带来机遇和好运',
    benefits: ['带来好运', '增加机遇', '舒缓焦虑', '促进决策'],
    price: { amount: 58, currency: 'RM' },
    image: 'https://images.unsplash.com/photo-1598461279819-c4731c88e98f?w=400',
    color: '#059669',    // emerald-600
  },

  // 火属性水晶
  {
    id: 'carnelian',
    name: '红玛瑙',
    nameEn: 'Carnelian',
    elements: ['fire'],
    description: '激发热情与活力，增强行动力',
    benefits: ['激发热情', '增强活力', '提升勇气', '促进血液循环'],
    price: { amount: 88, currency: 'RM' },
    image: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=400',
    color: '#e11d48',    // rose-600
    chakra: '脐轮',
  },
  {
    id: 'sunstone',
    name: '太阳石',
    nameEn: 'Sunstone',
    elements: ['fire'],
    description: '阳性宝石，带来阳光能量和好心情',
    benefits: ['提升心情', '增强自信', '驱散阴霾', '带来活力'],
    price: { amount: 98, currency: 'RM' },
    image: 'https://images.unsplash.com/photo-1605106702734-2051a8883105?w=400',
    color: '#e11d48',    // rose-600
  },
  {
    id: 'fireagate',
    name: '火玛瑙',
    nameEn: 'Fire Agate',
    elements: ['fire'],
    description: '保护石，化解负面能量',
    benefits: ['保护能量', '化解煞气', '增强意志力', '提升直觉'],
    price: { amount: 128, currency: 'RM' },
    image: 'https://images.unsplash.com/photo-1598461279819-c4731c88e98f?w=400',
    color: '#e11d48',    // rose-600
  },

  // 土属性水晶
  {
    id: 'tigerseye',
    name: '虎眼石',
    nameEn: "Tiger's Eye",
    elements: ['earth'],
    description: '力量之石，增强勇气和决断力',
    benefits: ['增强勇气', '提升决断力', '保护能量', '促进专注'],
    price: { amount: 68, currency: 'RM' },
    image: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=400',
    color: '#b45309',    // amber-700
    chakra: '脐轮',
  },
  {
    id: 'citrine',
    name: '黄水晶',
    nameEn: 'Citrine',
    elements: ['earth'],
    description: '财富之石，招财聚气',
    benefits: ['招财', '聚气', '增强自信', '促进创造力'],
    price: { amount: 108, currency: 'RM' },
    image: 'https://images.unsplash.com/photo-1605106702734-2051a8883105?w=400',
    color: '#b45309',    // amber-700
  },
  {
    id: 'smoky',
    name: '烟晶',
    nameEn: 'Smoky Quartz',
    elements: ['earth'],
    description: '接地之石，稳定情绪，化解负能量',
    benefits: ['稳定情绪', '化解负能量', '增强安全感', '促进放松'],
    price: { amount: 78, currency: 'RM' },
    image: 'https://images.unsplash.com/photo-1598461279819-c4731c88e98f?w=400',
    color: '#b45309',    // amber-700
  },

  // 金属性水晶
  {
    id: 'pyrite',
    name: '黄铁矿',
    nameEn: 'Pyrite',
    elements: ['metal'],
    description: '财富之石，增强财富和能量',
    benefits: ['招财', '增强能量', '提升意志力', '促进清晰思维'],
    price: { amount: 48, currency: 'RM' },
    image: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=400',
    color: '#475569',    // slate-600
  },
  {
    id: 'goldtigerseye',
    name: '金虎眼',
    nameEn: "Golden Tiger's Eye",
    elements: ['metal', 'earth'],
    description: '结合金与土的能量，增强财富与稳定',
    benefits: ['招财', '稳定情绪', '增强自信', '保护能量'],
    price: { amount: 88, currency: 'RM' },
    image: 'https://images.unsplash.com/photo-1605106702734-2051a8883105?w=400',
    color: '#475569',    // slate-600
  },
  {
    id: 'hematite',
    name: '赤铁矿',
    nameEn: 'Hematite',
    elements: ['metal'],
    description: '保护石，接地与保护能量',
    benefits: ['保护能量', '接地', '增强意志力', '促进血液循环'],
    price: { amount: 58, currency: 'RM' },
    image: 'https://images.unsplash.com/photo-1598461279819-c4731c88e98f?w=400',
    color: '#475569',    // slate-600
  },

  // 水属性水晶
  {
    id: 'aquamarine',
    name: '海蓝宝',
    nameEn: 'Aquamarine',
    elements: ['water'],
    description: '海洋之石，带来平静与沟通能力',
    benefits: ['平静情绪', '增强沟通', '促进表达', '缓解焦虑'],
    price: { amount: 188, currency: 'RM' },
    image: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=400',
    color: '#0284c7',    // sky-600
    chakra: '喉轮',
  },
  {
    id: 'amethyst',
    name: '紫水晶',
    nameEn: 'Amethyst',
    elements: ['water'],
    description: '智慧之石，增强灵性与直觉',
    benefits: ['增强灵性', '提升直觉', '平静心神', '促进睡眠'],
    price: { amount: 138, currency: 'RM' },
    image: 'https://images.unsplash.com/photo-1605106702734-2051a8883105?w=400',
    color: '#0284c7',    // sky-600
    chakra: '眉心轮',
  },
  {
    id: 'moonstone',
    name: '月光石',
    nameEn: 'Moonstone',
    elements: ['water'],
    description: '女神之石，增强直觉和柔和能量',
    benefits: ['增强直觉', '柔和能量', '促进情感平衡', '带来好运'],
    price: { amount: 98, currency: 'RM' },
    image: 'https://images.unsplash.com/photo-1598461279819-c4731c88e98f?w=400',
    color: '#0284c7',    // sky-600
    chakra: '眉心轮',
  },
  {
    id: 'labradorite',
    name: '拉长石',
    nameEn: 'Labradorite',
    elements: ['water'],
    description: '变彩之石，转化能量，带来变化',
    benefits: ['转化能量', '促进变化', '增强直觉', '保护气场'],
    price: { amount: 118, currency: 'RM' },
    image: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=400',
    color: '#0284c7',    // sky-600
  },
];

/**
 * 根据缺失五行获取推荐水晶
 */
export function getCrystalsByElements(elements: Element[]): Crystal[] {
  return CRYSTALS.filter(crystal =>
    crystal.elements.some(el => elements.includes(el))
  );
}

/**
 * 五行中文名称
 */
export const ELEMENT_NAMES: Record<Element, string> = {
  wood: '木',
  fire: '火',
  earth: '土',
  metal: '金',
  water: '水',
};

/**
 * 五行颜色 - 统一使用 Tailwind v4 色板
 * 木: emerald-600 (#059669)
 * 火: rose-600 (#e11d48)
 * 土: amber-700 (#b45309)
 * 金: slate-600 (#475569)
 * 水: sky-600 (#0284c7)
 */
export const ELEMENT_COLORS: Record<Element, string> = {
  wood: '#059669',    // emerald-600
  fire: '#e11d48',    // rose-600
  earth: '#b45309',   // amber-700
  metal: '#475569',   // slate-600
  water: '#0284c7',   // sky-600
};
