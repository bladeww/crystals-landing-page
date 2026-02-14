"use client";

import { motion } from "framer-motion";
import { useEffect } from "react";

interface LoadingStateProps {
  message?: string;
}

export default function LoadingState({ message = "正在为您排盘..." }: LoadingStateProps) {
  const elements = [
    { char: "甲", element: "wood", delay: 0 },
    { char: "乙", element: "wood", delay: 100 },
    { char: "丙", element: "fire", delay: 200 },
    { char: "丁", element: "fire", delay: 300 },
    { char: "戊", element: "earth", delay: 400 },
    { char: "己", element: "earth", delay: 500 },
    { char: "庚", element: "metal", delay: 600 },
    { char: "辛", element: "metal", delay: 700 },
    { char: "壬", element: "water", delay: 800 },
    { char: "癸", element: "water", delay: 900 },
  ];

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white/80 backdrop-blur-sm z-50">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="text-center py-20"
      >
        <div className="relative w-64 h-64 mb-8">
          {/* 旋转的圆环 */}
          <div className="absolute inset-0 border-8 border-purple-300 border-t-purple-300 rounded-full">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="w-full h-full"
            >
              <div className="absolute inset-0 border-4 border-purple-200 rounded-full" />
            </motion.div>
          </div>

          {/* 天干地支动画 */}
          <div className="absolute inset-0 flex items-center justify-center">
            {elements.map((el) => (
              <motion.div
                key={el.char}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: el.delay, duration: 0.5 }}
                className="absolute w-16 h-16 flex items-center justify-center"
                style={{
                  left: `calc(50% - ${Math.cos((el.delay * 18 - 90) * Math.PI / 180)}px)`,
                  top: `calc(50% - ${Math.sin((el.delay * 18 - 90) * Math.PI / 180)}px)`,
                }}
              >
                <div className={`text-3xl font-bold ${
                  el.element === 'wood' ? 'text-emerald-700 bg-emerald-50' :
                  el.element === 'fire' ? 'text-rose-600 bg-rose-50' :
                  el.element === 'earth' ? 'text-amber-700 bg-amber-50' :
                  el.element === 'metal' ? 'text-slate-600 bg-slate-50' :
                  'text-sky-600 bg-sky-50'
                } rounded-full`}>
                  {el.char}
                </div>
              </motion.div>
            ))}
          </div>

          {/* 中心文字 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1 }}
            className="absolute inset-0 flex items-center justify-center z-10"
          >
            <p className="text-purple-600 font-semibold text-lg">{message}</p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
