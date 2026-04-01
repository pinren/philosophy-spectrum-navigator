# PLAN.md — Philosophy Spectrum Navigator

> 基于正确的内耗光谱概念（四阶段：无意识→直觉→躯体化→承认真空）

---

## 阶段 1：项目初始化

1. **Vite + React + TypeScript 初始化**
   - `npm create vite@latest philosophy-spectrum-navigator -- --template react-ts`
   - 安装依赖

2. **Tailwind CSS 配置**
   - `npm install -D tailwindcss postcss autoprefixer`
   - `npx tailwindcss init -p`
   - 配置深色主题色板

3. **Framer Motion 安装**
   - `npm install framer-motion`

4. **html2canvas 安装**
   - `npm install html2canvas`

5. **项目目录结构创建**
   ```
   src/
   ├── components/
   ├── data/
   ├── hooks/
   ├── types/
   └── styles/
   ```

---

## 阶段 2：数据层（必须先完成）

6. **TypeScript 类型定义**
   - `src/types/index.ts`：Thinker, Phenomenon, Intuition 接口

7. **思想家数据** (`src/data/thinkers.ts`)
   - 6位：项飙、韩秉哲、Mattei、Polanyi、Minsky、陀思妥耶夫斯基
   - 字段：id, name, nameOriginal, nationality, period, concepts[], quote, works[], spectrumStage (1-4)

8. **现象数据** (`src/data/phenomena.ts`)
   - 4个预设现象：焦虑、内耗、倦怠、拖延
   - 每个现象包含6位思想家的不同解释

9. **光谱阶段配置** (`src/data/spectrum.ts`)
   - 四阶段标签和描述
   - 渐变色配置

---

## 阶段 3：核心组件

10. **Spectrum 组件** (`src/components/Spectrum.tsx`)
    - 横向四等分布局
    - 圆形节点（激活状态高亮+发光）
    - 渐变连线
    - 点击展开思想家卡片区域
    - Framer Motion 动画（300ms ease-out）

11. **ThinkerCard 组件** (`src/components/ThinkerCard.tsx`)
    - 思想家头像/首字母占位
    - 姓名（中文+原文）
    - 国籍/时期标签
    - 核心概念标签（2-3个）
    - 关键引述（衬线字体）
    - 代表作品列表

12. **Comparator 组件** (`src/components/Comparator.tsx`)
    - 现象选择器（下拉或标签页）
    - 左右/上下分栏布局
    - 每个思想家一块：姓名 + 解释文本

13. **IntuitionCapture 组件** (`src/components/IntuitionCapture.tsx`)
    - 多行文本输入框
    - 保存按钮
    - 历史记录列表（时间戳 + 内容 + 删除按钮）
    - 清空全部按钮

14. **Timeline 组件** (`src/components/Timeline.tsx`)
    - 垂直时间轴
    - 3个节点：Polanyi(1944) → Minsky(1970s) → Mattei(2022)
    - 节点可点击展开详情
    - 显示概念继承与断裂

15. **ExportCard 组件** (`src/components/ExportCard.tsx`)
    - 导出按钮
    - 使用 html2canvas 将卡片转为 PNG
    - 移动端适配（触摸友好）

---

## 阶段 4：Hooks 和工具

16. **useLocalStorage hook** (`src/hooks/useLocalStorage.ts`)
    - 封装 localStorage 操作
    - 类型安全
    - JSON 序列化/反序列化

17. **导出工具函数** (`src/lib/export.ts`)
    - html2canvas 封装
    - 下载功能

18. **动画变体配置** (`src/lib/animations.ts`)
    - Framer Motion 复用变体
    - fadeIn, slideUp, scaleIn

---

## 阶段 5：页面组装

19. **App.tsx 主布局**
    - 深色主题背景 (#1a1a2e)
    - 导航栏（Logo +  GitHub链接）
    - 主内容区

20. **主页面结构**
    - Header：项目标题 + 简介
    - SpectrumSection：光谱可视化
    - ComparatorSection：多框架对比器
    - IntuitionSection：直觉捕捉器
    - TimelineSection：时间轴

---

## 阶段 6：样式和细节

21. **深色主题配置** (`tailwind.config.js`)
    - 背景色：#1a1a2e
    - 主色调：哲学感的深蓝/紫色系
    - 文字色：高对比度灰白色

22. **字体配置**
    - 正文：系统无衬线字体
    - 引述：Noto Serif SC（Google Fonts）

23. **响应式布局**
    - 移动端：单列，光谱垂直或紧凑横向
    - 平板：双列
    - 桌面：三列

24. **动画细节**
    - 节点悬停放大
    - 卡片展开收起
    - 列表项进入动画

---

## 阶段 7：验证和部署

25. **功能验证**
    - 光谱四阶段可点击，展开动画流畅
    - 6位思想家数据完整展示
    - 对比器至少展示2个思想家解释
    - 直觉捕捉器：输入→保存→列表→持久化
    - 时间轴脉络清晰
    - 导出功能正常工作

26. **移动端验证**
    - 触摸操作流畅
    - 布局不溢出
    - 字体大小合适

27. **GitHub Pages 部署**
    - `vite.config.ts` 配置 base URL
    - `npm run build` 生成 dist/
    - 推送到 gh-pages 分支

28. **README 编写**
    - 项目介绍
    - 截图/GIF
    - 本地运行命令
    - 部署链接

---

## Easy-to-Miss 提醒

- **localStorage 限制**：直觉记录过多时考虑清理策略
- **html2canvas 字体**：确保 Google Fonts 加载完成后再导出
- **移动端触摸**：光谱节点触摸目标至少 44px
- **深色主题对比度**：文字和背景对比度需符合 WCAG AA
- **时区处理**：直觉记录时间戳用本地时间
- **空状态处理**：直觉列表为空时显示提示文字

---

## 数据字段检查清单

**Thinker:**
- [ ] id: string
- [ ] name: string
- [ ] nameOriginal?: string
- [ ] nationality: string
- [ ] period: string
- [ ] concepts: string[]
- [ ] quote: string
- [ ] works: string[]
- [ ] spectrumStage: 1 | 2 | 3 | 4

**Phenomenon:**
- [ ] id: string
- [ ] name: string
- [ ] interpretations: {thinkerId, interpretation}[]

**Intuition:**
- [ ] id: string
- [ ] content: string
- [ ] createdAt: ISOString
