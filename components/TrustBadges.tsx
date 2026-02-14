"use client";

import { motion } from "framer-motion";

interface TrustBadgeProps {
  icon: string;
  title: string;
  subtitle: string;
  index: number;
}

function TrustBadge({ icon, title, subtitle, index }: TrustBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.05 }}
      className="glass-card p-8 text-center cursor-default hover:shadow-lg transition-all duration-300"
    >
      <div className="relative w-16 h-16 mb-4">
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 w-full h-full border-4 border-purple-300 rounded-full"
        />
      <div className="text-5xl mb-2 text-purple-600">{icon}</div>
      </div>
      <div className="mt-2">
        <h3 className="text-lg font-bold text-slate-800 mb-1">{title}</h3>
        <p className="text-sm text-slate-600">{subtitle}</p>
      </div>
    </motion.div>
  );
}

export default function TrustBadges() {
  const badges = [
    {
      icon: "🔮",
      title: "专业分析",
      subtitle: "传统命理学",
      gradient: "from-emerald-500 to-emerald-600",
    },
    {
      icon: "📊",
      title: "科学计算",
      subtitle: "五行能量学",
      gradient: "from-blue-500 to-blue-500",
    },
    {
      icon: "💎",
      title: "7天无理由退换",
      subtitle: "100%满意保证",
      gradient: "from-rose-500 to-rose-600",
    },
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-slate-50 to-purple-50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-slate-800 mb-8 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            12,847 位女生已找到专属旺运石
          </h2>
          <p className="text-lg text-slate-600 mb-12">
            专业命理师团队为您提供准确分析
          </p>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {badges.map((badge, index) => (
            <TrustBadge
              key={badge.title}
              {...badge}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
