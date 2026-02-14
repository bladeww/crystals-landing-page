"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { calculateBazi } from "@/lib/baziCalculator";
import type { BaziResult, DateInfo } from "@/types/bazi";

interface BirthdayFormProps {
  onBaziCalculated: (result: BaziResult, gender: 'male' | 'female') => void;
}

type CalendarType = 'solar' | 'lunar';

export default function BirthdayForm({ onBaziCalculated }: BirthdayFormProps) {
  const [calendarType, setCalendarType] = useState<CalendarType>('solar');
  const [birthYear, setBirthYear] = useState('');
  const [birthMonth, setBirthMonth] = useState('');
  const [birthDay, setBirthDay] = useState('');
  const [birthHour, setBirthHour] = useState('');
  const [gender, setGender] = useState<'male' | 'female' | ''>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [touchedFields, setTouchedFields] = useState<Set<string>>(new Set());

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // 重置错误
    setFormError('');
    setTouchedFields(new Set(['birthYear', 'birthMonth', 'birthDay', 'birthHour', 'gender']));

    if (!birthYear || !birthMonth || !birthDay || !birthHour || !gender) {
      setFormError('请填写完整信息');
      return;
    }

    setIsSubmitting(true);

    const dateInfo: DateInfo = {
      year: parseInt(birthYear),
      month: parseInt(birthMonth),
      day: parseInt(birthDay),
      hour: parseInt(birthHour),
      minute: 0,
      isLunar: calendarType === 'lunar',
    };

    try {
      const result = calculateBazi(dateInfo);
      onBaziCalculated(result, gender as 'male' | 'female');
    } catch (error) {
      console.error('八字计算错误:', error);
      setFormError('计算出错，请重试');
    } finally {
      setIsSubmitting(false);
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass-card p-8 crystal-glow"
    >
      <h2 className="text-3xl font-bold text-center mb-8 text-gradient">
        输入您的出生信息
      </h2>
      <p className="text-center text-slate-600 mb-8">
        专业命理师将为您分析八字命盘
      </p>

      {/* 表单 */}
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* 错误提示 */}
        {formError && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4"
          >
            {formError}
          </motion.div>
        )}
        {/* 历法选择 */}
        <div className="mb-6">
          <label className="block text-base font-semibold text-purple-700 mb-3">
            选择历法
          </label>
          <div className="flex gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="calendar"
                value="solar"
                checked={calendarType === 'solar'}
                onChange={() => setCalendarType('solar')}
                className="w-4 h-4 text-purple-600"
              />
              <span className="text-slate-700">公历</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="calendar"
                value="lunar"
                checked={calendarType === 'lunar'}
                onChange={() => setCalendarType('lunar')}
                className="w-4 h-4 text-purple-600"
              />
              <span className="text-slate-700">农历</span>
            </label>
          </div>
        </div>

        {/* 生日 */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-base font-semibold text-purple-700 mb-2">
              出生年份
            </label>
            <input
              type="number"
              min="1900"
              max={currentYear}
              value={birthYear}
              onChange={(e) => setBirthYear(e.target.value)}
              placeholder="1990"
              className={`mystical-input ${touchedFields.has('birthYear') && !birthYear ? 'border-red-500 focus:border-red-500' : ''}`}
              onFocus={() => setTouchedFields(new Set(['birthYear']))}
            />
          </div>
          <div>
            <label className="block text-base font-semibold text-purple-700 mb-2">
              出生月份
            </label>
            <input
              type="number"
              min="1"
              max="12"
              value={birthMonth}
              onChange={(e) => setBirthMonth(e.target.value)}
              placeholder="6"
              className={`mystical-input ${touchedFields.has('birthMonth') && !birthMonth ? 'border-red-500 focus:border-red-500' : ''}`}
              onFocus={() => setTouchedFields(new Set(['birthMonth']))}
            />
          </div>
          <div>
            <label className="block text-base font-semibold text-purple-700 mb-2">
              出生日
            </label>
            <input
              type="number"
              min="1"
              max="31"
              value={birthDay}
              onChange={(e) => setBirthDay(e.target.value)}
              placeholder="15"
              className={`mystical-input ${touchedFields.has('birthDay') && !birthDay ? 'border-red-500 focus:border-red-500' : ''}`}
              onFocus={() => setTouchedFields(new Set(['birthDay']))}
            />
          </div>
        </div>

        {/* 出生时辰 */}
        <div className="mb-8">
          <label className="block text-base font-semibold text-purple-700 mb-4">
            选择出生时辰
          </label>
          <select
            value={birthHour}
            onChange={(e) => setBirthHour(e.target.value)}
            className={`mystical-input ${touchedFields.has('birthHour') && !birthHour ? 'border-red-500 focus:border-red-500' : ''}`}
            onFocus={() => setTouchedFields(new Set(['birthHour']))}
          >
            <option value="">请选择</option>
            <option value="1">子时 (23:00-01:00)</option>
            <option value="3">丑时 (01:00-03:00)</option>
            <option value="5">寅时 (03:00-05:00)</option>
            <option value="7">卯时 (05:00-07:00)</option>
            <option value="9">辰时 (07:00-09:00)</option>
            <option value="11">巳时 (09:00-11:00)</option>
            <option value="13">午时 (11:00-13:00)</option>
            <option value="15">未时 (13:00-15:00)</option>
            <option value="17">申时 (15:00-17:00)</option>
            <option value="19">酉时 (17:00-19:00)</option>
            <option value="21">戌时 (19:00-21:00)</option>
            <option value="23">亥时 (21:00-23:00)</option>
          </select>
        </div>

        {/* 性别 */}
        <div className="mb-8">
          <label className="block text-base font-semibold text-purple-700 mb-4">
            您的性别
          </label>
          <div className="grid grid-cols-2 gap-6 max-w-md mx-auto">
            <label className="flex items-center gap-3 cursor-pointer p-4 border-2 border-purple-200 rounded-xl hover:bg-purple-50 transition-colors">
              <input
                type="radio"
                name="gender"
                value="male"
                checked={gender === 'male'}
                onChange={() => setGender('male')}
                className="w-5 h-5 text-purple-600"
              />
              <span className="text-purple-700 font-semibold text-base">男</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer p-4 border-2 border-purple-200 rounded-xl hover:bg-purple-50 transition-colors">
              <input
                type="radio"
                name="gender"
                value="female"
                checked={gender === 'female'}
                onChange={() => setGender('female')}
                className="w-5 h-5 text-purple-600"
              />
              <span className="text-purple-700 font-semibold text-base">女</span>
            </label>
          </div>
        </div>

        {/* 提交按钮 */}
        <motion.button
          type="submit"
          disabled={isSubmitting}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? '正在为您排盘...' : '免费获取专属水晶推荐'}
        </motion.button>
      </form>

      <p className="mt-6 text-sm text-slate-500 text-center">
        * 命理结果仅供参考，请结合实际情况理性看待
      </p>
    </motion.div>
  );
}
