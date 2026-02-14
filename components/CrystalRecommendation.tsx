"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Element } from "@/types/bazi";
import { getCrystalsByElements, ELEMENT_NAMES, ELEMENT_COLORS } from "@/lib/crystalData";
import type { Crystal } from "@/types/crystal";

interface CrystalRecommendationProps {
  missingElements: Element[];
}

const ELEMENT_EMOJIS = {
  wood: '',
  fire: '',
  earth: '',
  metal: '',
  water: '',
};

export default function CrystalRecommendation({ missingElements }: CrystalRecommendationProps) {
  const recommendedCrystals = getCrystalsByElements(missingElements);

  return (
    <div className="space-y-6">
      {/* 标题 */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h2 className="text-3xl font-bold text-gradient mb-2">
          专属水晶推荐
        </h2>
        <p className="text-slate-600">
          根据您的五行缺失，为您推荐以下水晶
        </p>
      </motion.div>

      {/* 五行标签 */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex justify-center gap-3 flex-wrap"
      >
        {missingElements.map((element, index) => (
          <div
            key={element}
            className="px-4 py-2 rounded-full border-2 font-medium"
            style={{
              backgroundColor: ELEMENT_COLORS[element] + '20',
              borderColor: ELEMENT_COLORS[element],
              color: ELEMENT_COLORS[element],
            }}
          >
            缺失：{ELEMENT_NAMES[element]}
          </div>
        ))}
      </motion.div>

      {/* 水晶卡片列表 */}
      <AnimatePresence>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recommendedCrystals.map((crystal, index) => (
            <CrystalCard key={crystal.id} crystal={crystal} index={index} />
          ))}
        </div>
      </AnimatePresence>

      {/* 购买引导 */}
      {recommendedCrystals.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-8"
        >
          <div className="glass-card p-6 inline-block">
            <p className="text-slate-700 mb-4">
              找到适合您的水晶，开启能量疗愈之旅
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary"
            >
              浏览全部水晶
            </motion.button>
          </div>
        </motion.div>
      )}
    </div>
  );
}

interface CrystalCardProps {
  crystal: Crystal;
  index: number;
}

function CrystalCard({ crystal, index }: CrystalCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="glass-card overflow-hidden group cursor-pointer"
    >
      {/* 图片 */}
      <div className="relative h-48 overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200">
        <div
          className="w-full h-full flex items-center justify-center text-6xl"
          style={{ color: crystal.color }}
        >
          {crystal.nameEn.charAt(0)}
        </div>
        {crystal.chakra && (
          <div className="absolute top-2 right-2 bg-white/90 backdrop-blur px-2 py-1 rounded text-xs font-medium text-slate-700">
            {crystal.chakra}
          </div>
        )}
      </div>

      {/* 内容 */}
      <div className="p-5">
        <h3 className="text-xl font-bold text-slate-800 mb-1 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-blue-600 transition-all">
          {crystal.name}
        </h3>
        <p className="text-sm text-slate-500 mb-3">{crystal.nameEn}</p>

        {/* 五行标签 */}
        <div className="flex gap-2 mb-3">
          {crystal.elements.map((element) => (
            <span
              key={element}
              className="text-xs px-2 py-1 rounded-full"
              style={{
                backgroundColor: ELEMENT_COLORS[element] + '20',
                color: ELEMENT_COLORS[element],
              }}
            >
              {ELEMENT_NAMES[element]}
            </span>
          ))}
        </div>

        {/* 描述 */}
        <p className="text-sm text-slate-600 mb-3 line-clamp-2">
          {crystal.description}
        </p>

        {/* 功效 */}
        <div className="flex flex-wrap gap-1 mb-4">
          {crystal.benefits.slice(0, 3).map((benefit) => (
            <span
              key={benefit}
              className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded"
            >
              {benefit}
            </span>
          ))}
        </div>

        {/* 价格和按钮 */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-500">价格</span>
            <div className="text-lg font-bold text-slate-800">
              {crystal.price.currency} {crystal.price.amount}
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg text-sm font-medium shadow-md"
          >
            了解更多
          </motion.button>
        </div>
      </div>

      {/* 悬浮效果 */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
    </motion.div>
  );
}
