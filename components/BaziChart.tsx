"use client";

import { motion } from "framer-motion";
import type { BaziResult } from "@/types/bazi";
import { ELEMENT_NAMES } from "@/lib/crystalData";

interface BaziChartProps {
  result: BaziResult;
}

const ELEMENT_STYLES = {
  wood: 'bg-green-100 text-green-800 border-green-300',
  fire: 'bg-red-100 text-red-800 border-red-300',
  earth: 'bg-amber-100 text-amber-800 border-amber-300',
  metal: 'bg-slate-100 text-slate-800 border-slate-300',
  water: 'bg-blue-100 text-blue-800 border-blue-300',
};

const ELEMENT_ICONS = {
  wood: '',
  fire: '',
  earth: '',
  metal: '',
  water: '',
};

export default function BaziChart({ result }: BaziChartProps) {
  const { yearPillar, monthPillar, dayPillar, hourPillar, missingElements, dominantElement, dayMaster } = result;

  const pillars = [
    { name: '年柱', pillar: yearPillar, meaning: '祖上/根基' },
    { name: '月柱', pillar: monthPillar, meaning: '父母/青年' },
    { name: '日柱', pillar: dayPillar, meaning: '自己/配偶' },
    { name: '时柱', pillar: hourPillar, meaning: '子女/晚运' },
  ];

  return (
    <div className="space-y-8">
      {/* 标题 */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h2 className="text-3xl font-bold text-gradient mb-2">您的八字命盘</h2>
        <p className="text-slate-600">日主：{dayMaster.stem}（{ELEMENT_NAMES[dayMaster.element]}）</p>
      </motion.div>

      {/* 八字排盘 */}
      <div className="glass-card p-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-sm text-slate-600 mb-2">{item.name}</div>
              <div className="space-y-3">
                <div className="relative">
                  <div className="text-4xl font-bold text-slate-800">
                    {item.pillar.heavenlyStem}
                  </div>
                  <div className={`text-xs px-2 py-1 rounded-full border inline-block mt-1 ${ELEMENT_STYLES[item.pillar.element]}`}>
                    {ELEMENT_NAMES[item.pillar.element]}
                  </div>
                </div>
                <div className="relative">
                  <div className="text-4xl font-bold text-slate-800">
                    {item.pillar.earthlyBranch}
                  </div>
                  <div className={`text-xs px-2 py-1 rounded-full border inline-block mt-1 ${ELEMENT_STYLES[item.pillar.element]}`}>
                    {ELEMENT_NAMES[item.pillar.element]}
                  </div>
                </div>
              </div>
              <div className="text-xs text-slate-500 mt-2">{item.meaning}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 五行分析 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 缺失五行 */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card p-6"
        >
          <h3 className="text-xl font-bold text-slate-800 mb-4">五行缺失</h3>
          {missingElements.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {missingElements.map((element) => (
                <div
                  key={element}
                  className={`px-4 py-2 rounded-lg border-2 ${ELEMENT_STYLES[element]}`}
                >
                  <span className="text-lg font-bold">{ELEMENT_NAMES[element]}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-slate-600">五行齐全，命格均衡</p>
          )}
          {missingElements.length > 0 && (
            <p className="mt-3 text-sm text-slate-600">
              缺失 <span className="font-bold text-purple-600">{missingElements.map(el => ELEMENT_NAMES[el]).join('、')}</span>，
              建议补足相应能量
            </p>
          )}
        </motion.div>

        {/* 优势五行 */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card p-6"
        >
          <h3 className="text-xl font-bold text-slate-800 mb-4">优势五行</h3>
          <div className={`inline-block px-6 py-3 rounded-lg border-2 ${ELEMENT_STYLES[dominantElement]}`}>
            <span className="text-2xl font-bold">{ELEMENT_NAMES[dominantElement]}</span>
          </div>
          <p className="mt-3 text-sm text-slate-600">
            您的命格中<span className="font-bold text-purple-600">{ELEMENT_NAMES[dominantElement]}</span>较旺，
            建议适度平衡，避免过犹不及
          </p>
        </motion.div>
      </div>

      {/* 日主分析 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6 bg-gradient-to-r from-purple-50 to-blue-50"
      >
        <h3 className="text-xl font-bold text-slate-800 mb-3">日主分析</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-sm text-slate-600 mb-1">日主</div>
            <div className="text-2xl font-bold text-slate-800">{dayMaster.stem}</div>
          </div>
          <div>
            <div className="text-sm text-slate-600 mb-1">五行属性</div>
            <div className={`text-2xl font-bold ${ELEMENT_STYLES[dayMaster.element].split(' ')[0]}`}>
              {ELEMENT_NAMES[dayMaster.element]}
            </div>
          </div>
          <div>
            <div className="text-sm text-slate-600 mb-1">强弱</div>
            <div className={`text-2xl font-bold ${dayMaster.strength === 'strong' ? 'text-green-600' : 'text-orange-600'}`}>
              {dayMaster.strength === 'strong' ? '身强' : '身弱'}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
