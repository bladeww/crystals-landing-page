"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const faqData = [
  {
    question: "八字排盘的准确性如何？",
    answer: "我们的八字排盘基于传统命理学理论，结合现代计算技术。由于使用的是简化算法，结果仅供娱乐参考，不构成专业命理建议。",
  },
  {
    question: "水晶真的能改变运势吗？",
    answer: "水晶在许多文化中被认为具有能量和疗愈作用。虽然科学上尚未证实，但许多人佩戴水晶后感到心情愉悦、自信心提升，这种积极心态本身就是好运的开始。",
  },
  {
    question: "如何选择适合自己的水晶？",
    answer: "根据您的八字五行分析，系统会自动推荐适合您的水晶。五行缺什么就补什么，例如缺金可选白水晶，缺木可选绿幽灵。",
  },
  {
    question: "水晶需要特别保养吗？",
    answer: "建议定期用流动清水冲洗净化，避免接触化学品，存放在阴凉干燥处。每月可放在水晶簇上充电一次。",
  },
  {
    question: "购买后可以退换吗？",
    answer: "我们提供7天无理由退换服务，确保您100%满意。如有任何问题，请联系客服处理。",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-4"
    >
      <h2 className="text-3xl font-bold text-center text-slate-800 mb-8">
        常见问题
      </h2>

      {faqData.map((item, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="glass-card overflow-hidden"
        >
          <button
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-purple-50 transition-colors"
          >
            <span className="font-medium text-slate-800">{item.question}</span>
            <motion.span
              animate={{ rotate: openIndex === index ? 180 : 0 }}
              className="text-purple-600"
            >
              ▼
            </motion.span>
          </button>
          {openIndex === index && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <p className="px-6 py-4 text-slate-600 bg-slate-50">
                {item.answer}
              </p>
            </motion.div>
          )}
        </motion.div>
      ))}
    </motion.div>
  );
}
