"use client";

import { motion } from "framer-motion";
import type {
  FortuneAnalysis,
  LoveFortune,
  WealthFortune,
  HealthFortune,
  CareerFortune,
  LoveStatus,
  WealthStatus,
  HealthStatus,
  CareerStatus,
} from "@/types/fortune";

interface FortuneAnalysisProps {
  fortune: FortuneAnalysis;
}

const FORTUNE_ICONS = {
  love: '',
  wealth: '',
  health: '',
  career: '',
  overall: '',
};

// 类型安全的 status 获取函数
function getFortuneStatus<T extends { status: string }>(fortune: T): T['status'] {
  return fortune.status;
}

export default function FortuneAnalysis({ fortune}: FortuneAnalysisProps) {
  const { love, wealth, health, career, overallScore, lucky } = fortune;

  return (
    <div className="space-y-8">
      {/* 综合运势评分 */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card p-6 text-center"
      >
        <h3 className="text-xl font-bold text-slate-800 mb-3">
          综合运势评分
        </h3>
        <div className="relative w-40 h-40 mx-auto mb-3">
          {/* 圆形进度条 */}
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
            <path
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 0 15.9155 15.9155 0 0 1 -31.831 0"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeDasharray={`${overallScore} 100`}
              className="text-purple-600"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-2xl font-bold text-purple-600">
              {overallScore}
            </span>
          </div>
        </div>
        <div className="text-sm text-slate-600">
          {overallScore >= 80 ? '运势大吉！' :
           overallScore >= 60 ? '运势良好，继续努力！' :
           overallScore >= 40 ? '运势平稳，保持平和心态' :
           '运势一般，多注意调整'}
        </div>
      </motion.div>

      {/* 幸运信息 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6"
      >
        <h3 className="text-lg font-bold text-slate-800 mb-4">
          本月幸运指南
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="text-center p-3 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg">
            <div className="text-2xl mb-1">{FORTUNE_ICONS.overall}</div>
            <div className="text-sm text-slate-600">幸运色</div>
            <div className="font-bold text-purple-700">{lucky.color}</div>
          </div>
          <div className="text-center p-3 bg-gradient-to-br from-yellow-50 to-amber-50 rounded-lg">
            <div className="text-2xl mb-1">{FORTUNE_ICONS.wealth}</div>
            <div className="text-sm text-slate-600">幸运数字</div>
            <div className="font-bold text-amber-700">{lucky.number}</div>
          </div>
          <div className="text-center p-3 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg">
            <div className="text-2xl mb-1">{FORTUNE_ICONS.wealth}</div>
            <div className="text-sm text-slate-600">幸运方位</div>
            <div className="font-bold text-blue-700">{lucky.direction}</div>
          </div>
        </div>
      </motion.div>

      {/* 四柱运势 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 案情运势 */}
        <FortuneCard
          title="感情运势"
          icon={FORTUNE_ICONS.love}
          fortune={love}
          color="pink"
          statusLabel={love.status === 'stable' ? '感情稳定' :
                   love.status === 'dating' ? '桃花运旺' :
                   love.status === 'single' ? '桃花运平' : '感情待定'}
        >
          <div className="space-y-3">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-slate-600">运势评分</span>
              <span className="font-bold text-pink-600">{love.score}/100</span>
            </div>
            <p className="text-sm text-slate-700 mb-3">{love.description}</p>
            <div className="space-y-2">
              <span className="text-sm font-medium text-slate-700">建议：</span>
              <ul className="text-sm text-slate-600 list-disc list-inside ml-4">
                {love.advice.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="mt-3 pt-3 border-t border-pink-200">
              <div className="text-xs text-slate-600 mb-1">幸运色/数字/日期</div>
              <div className="flex gap-3 text-sm">
                <span className="px-2 py-1 bg-pink-100 rounded">{love.luckyColor}</span>
                <span className="px-2 py-1 bg-pink-100 rounded">{love.luckyNumber}</span>
                <span className="px-2 py-1 bg-pink-100 rounded">{love.luckyDays[0] || '周日'}</span>
              </div>
            </div>
          </div>
        </FortuneCard>

        {/* 财运运势 */}
        <FortuneCard
          title="财运运势"
          icon={FORTUNE_ICONS.wealth}
          fortune={wealth}
          color="amber"
          statusLabel={wealth.status === 'booming' ? '财运旺盛' :
                   wealth.status === 'stable' ? '财运稳定' : '财运低迷'}
        >
          <div className="space-y-3">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-slate-600">运势评分</span>
              <span className="font-bold text-amber-600">{wealth.score}/100</span>
            </div>
            <p className="text-sm text-slate-700 mb-3">{wealth.description}</p>
            <div className="grid grid-cols-2 gap-3 mb-3 text-sm">
              <div className="bg-amber-50 p-2 rounded">
                <div className="text-xs text-slate-600">正财</div>
                <div className="font-medium text-slate-800">{wealth.mainIncome}</div>
              </div>
              <div className="bg-amber-50 p-2 rounded">
                <div className="text-xs text-slate-600">偏财</div>
                <div className="font-medium text-slate-800">{wealth.sideIncome}</div>
              </div>
            </div>
            <div className="space-y-2">
              <span className="text-sm font-medium text-slate-700">建议：</span>
              <ul className="text-sm text-slate-600 list-disc list-inside ml-4">
                {wealth.advice.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="mt-3 pt-3 border-t border-amber-200">
              <div className="text-xs text-slate-600">幸运方位</div>
              <div className="text-sm font-medium text-amber-700">{wealth.luckyDirection}</div>
            </div>
          </div>
        </FortuneCard>

        {/* 健康运势 */}
        <FortuneCard
          title="健康运势"
          icon={FORTUNE_ICONS.health}
          fortune={health}
          color="emerald"
          statusLabel={health.status === 'excellent' ? '健康优秀' :
                   health.status === 'good' ? '健康状况良好' :
                   health.status === 'attention' ? '健康需关注' : '健康需谨慎'}
        >
          <div className="space-y-3">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-slate-600">运势评分</span>
              <span className="font-bold text-emerald-600">{health.score}/100</span>
            </div>
            <p className="text-sm text-slate-700 mb-3">{health.description}</p>
            {health.focusAreas.length > 0 && (
              <div className="mb-3 bg-red-50 p-2 rounded">
                <div className="text-xs text-red-700 font-medium">重点关注部位</div>
                <div className="text-sm text-slate-700">{health.focusAreas.join('、')}</div>
              </div>
            )}
            <div className="space-y-2">
              <span className="text-sm font-medium text-slate-700">建议：</span>
              <ul className="text-sm text-slate-600 list-disc list-inside ml-4">
                {health.advice.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="mt-3 space-y-2 text-sm">
              <div>
                <span className="font-medium text-slate-700">适合运动：</span>
                <span className="text-emerald-600">{health.suitableExercise}</span>
              </div>
              {health.avoidFoods.length > 0 && (
                <div>
                  <span className="font-medium text-slate-700">禁忌食物：</span>
                  <span className="text-red-600">{health.avoidFoods.join('、')}</span>
                </div>
              )}
            </div>
          </div>
        </FortuneCard>

        {/* 事业运势 */}
        <FortuneCard
          title="事业运势"
          icon={FORTUNE_ICONS.career}
          fortune={career}
          color="purple"
          statusLabel={career.status === 'rising' ? '事业上升' :
                   career.status === 'stable' ? '事业稳定' : '事业挑战'}
        >
          <div className="space-y-3">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-slate-600">运势评分</span>
              <span className="font-bold text-purple-600">{career.score}/100</span>
            </div>
            <p className="text-sm text-slate-700 mb-3">{career.description}</p>
            <div className="grid grid-cols-2 gap-3 mb-3 text-sm">
              <div className="bg-purple-50 p-2 rounded">
                <div className="text-xs text-slate-600">发展方向</div>
                <div className="font-medium text-slate-800">{career.direction}</div>
              </div>
              <div className="bg-purple-50 p-2 rounded">
                <div className="text-xs text-slate-600">贵人</div>
                <div className="font-medium text-slate-800">{career.贵人}</div>
              </div>
            </div>
            {career.opportunities.length > 0 && (
              <div className="mb-3 bg-purple-50 p-2 rounded">
                <div className="text-xs text-purple-700 font-medium">提升机会</div>
                <div className="text-sm text-slate-700">{career.opportunities.join('、')}</div>
              </div>
            )}
            <div className="space-y-2">
              <span className="text-sm font-medium text-slate-700">建议：</span>
              <ul className="text-sm text-slate-600 list-disc list-inside ml-4">
                {career.advice.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </FortuneCard>
      </div>
    </div>
  );
}

interface FortuneCardProps {
  title: string;
  icon: string;
  fortune: LoveFortune | WealthFortune | HealthFortune | CareerFortune;
  color: 'pink' | 'amber' | 'emerald' | 'purple';
  children: React.ReactNode;
  statusLabel?: string;
}

const STATUS_COLORS: Record<string, string> = {
  // Love status
  'dating': 'text-rose-600 bg-rose-100',
  'single': 'text-slate-600 bg-slate-100',
  'ambiguous': 'text-gray-600 bg-gray-100',

  // Wealth status
  'booming': 'text-yellow-600 bg-yellow-100',
  'low': 'text-orange-600 bg-orange-100',

  // Health status
  'excellent': 'text-green-600 bg-green-100',
  'good': 'text-blue-600 bg-blue-100',
  'attention': 'text-red-600 bg-red-100',
  'careful': 'text-amber-600 bg-amber-100',

  // Career status
  'rising': 'text-purple-600 bg-purple-100',
  'challenging': 'text-slate-600 bg-slate-100',
};

// Helper function to get status color classes with fallback for 'stable'
function getStatusColorClasses(status: string, defaultColor: string): string {
  return STATUS_COLORS[status] || defaultColor;
}

function FortuneCard<T extends { status: string }>({ title, icon, fortune, color, children, statusLabel }: FortuneCardProps) {
  // 从 fortune 对象获取 status
  const fortuneStatus = getFortuneStatus(fortune);

  // 为每个颜色定义默认样式（用于 'stable' 状态）
  const defaultColors = {
    pink: 'text-pink-600 bg-pink-100',
    amber: 'text-emerald-600 bg-emerald-100',
    emerald: 'text-indigo-600 bg-indigo-100',
    purple: 'text-indigo-600 bg-indigo-100',
  };

  const statusClasses = getStatusColorClasses(fortuneStatus, defaultColors[color]);

  // 确定状态标签
  const statusText = statusLabel || (
    fortuneStatus === 'excellent' || fortuneStatus === 'booming' ? '运势大吉' :
    fortuneStatus === 'good' || fortuneStatus === 'rising' || fortuneStatus === 'dating' ? '运势良好' :
    fortuneStatus === 'stable' ? '运势平稳' : '运势需注意'
  );

  const colorClasses = {
    pink: 'from-pink-500 to-rose-500',
    amber: 'from-amber-500 to-yellow-500',
    emerald: 'from-emerald-500 to-green-500',
    purple: 'from-purple-500 to-indigo-500',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-5"
    >
      <div className="flex items-center gap-2 mb-3">
        <span className="text-2xl">{icon}</span>
        <h3 className="text-lg font-bold text-slate-800">{title}</h3>
      </div>
      <div className={`inline-block px-3 py-1 rounded-lg border-2 mb-3 ${statusClasses}`}>
        <span className="text-sm font-medium">{statusText}</span>
      </div>
      {children}
    </motion.div>
  );
}
