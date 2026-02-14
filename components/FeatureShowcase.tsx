"use client";

import { motion } from "framer-motion";

interface FeatureItemProps {
  icon: string;
  title: string;
  description: string;
  gradient: string;
}

const FEATURES: FeatureItemProps[] = [
  {
    icon: '🔮',
    title: '八字排盘',
    description: '根据生日计算天干地支，分析五行能量分布',
    gradient: 'from-purple-500 to-indigo-500',
  },
  {
    icon: '📊',
    title: '运势分析',
    description: '四维运势详解：感情/财运/健康/事业全面解读',
    gradient: 'from-pink-500 to-rose-500',
  },
  {
    icon: '💎',
    title: '水晶推荐',
    description: '根据五行缺失，智能推荐专属水晶产品',
    gradient: 'from-amber-500 to-orange-500',
  },
  {
    icon: '🎁',
    title: '完全免费',
    description: '八字排盘和运势分析完全免费，无隐形消费',
    gradient: 'from-emerald-500 to-green-500',
  },
];

export default function FeatureShowcase() {
  return (
    <section className="py-16 px-4 bg-gradient-to-b from-slate-50 to-purple-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 mb-4">
            完整功能体验
          </h2>
          <p className="text-lg text-slate-600">
            专业命理分析，开启好运人生
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURES.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="relative group"
            >
              <div className={`glass-card p-8 text-center h-full bg-gradient-to-br ${feature.gradient}`}>
                <div className="text-6xl mb-4 transform transition-transform group-hover:scale-110 duration-300">
                  {feature.icon}
                </div>
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold text-white mb-3">{feature.title}</h3>
                  <p className="text-base text-purple-50 leading-relaxed">{feature.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
      </div>
    </section>
  );
}
