"use client";

import { motion } from "framer-motion";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-400 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* 品牌信息 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-xl font-bold text-white mb-4">
              水晶能量命理
            </h3>
            <p className="text-sm leading-relaxed">
              基于传统八字命理学，结合现代科技，为您提供个性化的水晶能量疗愈方案。
            </p>
          </motion.div>

          {/* 快速链接 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="text-lg font-semibold text-white mb-4">快速链接</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-purple-400 transition-colors">
                  关于我们
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400 transition-colors">
                  水晶百科
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400 transition-colors">
                  命理知识
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400 transition-colors">
                  联系客服
                </a>
              </li>
            </ul>
          </motion.div>

          {/* 联系方式 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="text-lg font-semibold text-white mb-4">联系我们</h4>
            <ul className="space-y-2 text-sm">
              <li>客服邮箱: support@crystal.com</li>
              <li>工作时间: 周一至周五 9:00-18:00</li>
              <li>客服微信: CrystalEnergy</li>
            </ul>
          </motion.div>
        </div>

        {/* 分隔线 */}
        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm">
              © {currentYear} 水晶能量命理. 保留所有权利.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="hover:text-purple-400 transition-colors">
                隐私政策
              </a>
              <a href="#" className="hover:text-purple-400 transition-colors">
                服务条款
              </a>
              <a href="#" className="hover:text-purple-400 transition-colors">
                退换政策
              </a>
            </div>
          </div>
          <p className="text-xs text-center mt-4 text-slate-500">
            * 本网站提供的命理分析仅供娱乐参考，不构成专业建议。
          </p>
        </div>
      </div>
    </footer>
  );
}
