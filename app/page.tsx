"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import BirthdayForm from "@/components/BirthdayForm";
import BaziChart from "@/components/BaziChart";
import FortuneAnalysis from "@/components/FortuneAnalysis";
import CrystalRecommendation from "@/components/CrystalRecommendation";
import TrustBadges from "@/components/TrustBadges";
import FeatureShowcase from "@/components/FeatureShowcase";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import type { BaziResult } from "@/types/bazi";
import { analyzeFortune } from "@/lib/fortuneAnalyzer";

export default function HomePage() {
  const [baziResult, setBaziResult] = useState<BaziResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [userGender, setUserGender] = useState<'male' | 'female' | null>(null);

  const handleBaziCalculated = (result: BaziResult, gender: 'male' | 'female') => {
    setIsAnalyzing(true);
    setUserGender(gender);
    setTimeout(() => {
      setBaziResult(result);
      setIsAnalyzing(false);
    }, 1500);
  };

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* 背景动画 */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-700 via-purple-600 to-pink-600 opacity-95" />
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-40 animate-pulse" />
          <div className="absolute top-40 right-10 w-72 h-72 bg-pink-400 rounded-full mix-blend-multiply filter blur-xl opacity-40 animate-pulse delay-700" />
          <div className="absolute -bottom-8 left-1/2 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse delay-1000" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
              您的八字缺什么？
            </h1>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-pink-200 mb-6">
              30秒测出专属幸运水晶
            </h2>
            <p className="text-lg sm:text-xl text-purple-100 mb-8 max-w-3xl">
              免费八字分析 · 专属水晶推荐 · 开启2026好运
            </p>
            <BirthdayForm onBaziCalculated={handleBaziCalculated} />
          </motion.div>
        </div>

        {/* 波浪分隔 */}
        <div className="relative h-24 bg-gradient-to-r from-slate-50 to-slate-100">
          <svg
            className="w-full h-24"
            preserveAspectRatio="none"
            viewBox="0 0 1440 24"
          >
            <path
              d="M0,6 C19.53,8.42,24 C12,6 C0,0 L24,24 C36,12 C48,24 L60,36 L72,48 L84,24 C108,72 L120,24 C144,24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
          </svg>
        </div>
      </section>

      {/* 信任背书 */}
      <TrustBadges />

      {/* 功能展示 */}
      <section className="py-16 px-4 bg-gradient-to-b from-slate-50 to-purple-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-slate-800">
              完整功能体验
            </h2>
            <FeatureShowcase />
          </motion.div>
        </div>
      </section>

        {/* 八字排盘表单 */}
        {baziResult && !isAnalyzing && (
          <section className="py-16 px-4 bg-gradient-to-b from-slate-50 to-purple-50">
            <div className="max-w-6xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <BaziChart result={baziResult} />
              </motion.div>
            </div>
          </section>
        )}

        {/* 运势分析 */}
        {baziResult && !isAnalyzing && userGender && (
          <section className="py-16 px-4">
            <div className="max-w-7xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <FortuneAnalysis fortune={analyzeFortune(baziResult, userGender)} />
              </motion.div>
            </div>
          </section>
        )}

        {/* 水晶推荐 */}
        {baziResult && !isAnalyzing && (
          <section className="py-16 px-4 bg-gradient-to-b from-purple-50 to-pink-50">
            <div className="max-w-7xl mx-auto">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <CrystalRecommendation missingElements={baziResult.missingElements} />
              </motion.div>
            </div>
          </section>
        )}

        {/* FAQ */}
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <FAQ />
          </div>
        </section>

        {/* Footer */}
        <Footer />
      </main>
  );
}
