# 水晶能量命理 - Next.js Landing Page

根据八字命盘分析五行缺失，推荐专属水晶能量疗愈方案的落地页。

## 技术栈

- **Next.js 15** - React 框架 (App Router)
- **TypeScript** - 类型安全
- **Tailwind CSS 4** - 样式化样式
- **Framer Motion** - 动画效果

## 功能模块

### 1. 八字排盘核心功能

- 用户生日输入表单（支持公历/农历转换）
- 八字计算逻辑（天干地支）
- 五行分析算法
- 排盘结果展示组件

### 2. 水晶产品推荐

- 根据五行缺失展示对应水晶
- 产品卡片组件（图片、名称、功效、价格）
- 购买引导按钮

### 3. 页面设计

- 神秘感、吸引人的视觉风格
- 移动端优先的响应式设计
- 平滑的交互动画

## 安装依赖

```bash
npm install
```

## 开发

```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000)

## 构建

```bash
npm run build
npm start
```

## 项目结构

```
crystals-landing/
├── app/                    # Next.js App Router
│   ├── globals.css        # 全局样式
│   ├── layout.tsx         # 根布局
│   └── page.tsx           # 首页
├── components/             # React 组件
│   ├── BirthdayForm.tsx    # 生日输入表单
│   ├── BaziChart.tsx       # 八字排盘展示
│   └── CrystalRecommendation.tsx  # 水晶推荐
├── lib/                   # 工具函数
│   ├── baziCalculator.ts   # 八字计算
│   └── crystalData.ts      # 水晶数据
├── types/                 # TypeScript 类型
│   ├── bazi.ts            # 八字类型
│   └── crystal.ts          # 水晶类型
└── public/                 # 静态资源
```

## 注意事项

八字计算使用简化算法用于演示目的。实际生产环境需要：
1. 精确的公历/农历转换算法
2. 真正的万年历查询
3. 更精确的时区处理
