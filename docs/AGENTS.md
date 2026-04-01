# AGENTS.md — Philosophy Spectrum Navigator

## 项目上下文

**项目名：** philosophy-spectrum-navigator  
**创建日期：** 2026-04-01  
**来源：** 今日哲学讨论的内耗/悬浮/倦怠光谱框架  
**目标：** 将抽象哲学概念转化为可交互可视化工具

---

## 架构决策

### 技术栈
- **框架**：React 18 + Vite（快速开发、热更新、GitHub Pages友好）
- **样式**：Tailwind CSS（原子化、响应式、深色主题易实现）
- **动画**：Framer Motion（声明式动画、React生态最佳）
- **导出**：html2canvas（DOM转图片，导出分享卡片）
- **部署**：GitHub Pages（静态托管、免费、与repo绑定）

### 为什么选 React + Vite
- 纯HTML/CSS/JS在大项目下难以维护
- React组件化适合"思想家卡片"这种可复用UI
- Vite无配置负担，GitHub Pages部署简单

### 目录结构
```
philosophy-spectrum-navigator/
├── public/              # 静态资源
├── src/
│   ├── components/      # React组件
│   │   ├── Spectrum.tsx      # 四阶段光谱
│   │   ├── ThinkerCard.tsx   # 思想家卡片
│   │   ├── Comparator.tsx    # 多框架对比器
│   │   ├── IntuitionCapture.tsx  # 直觉捕捉器
│   │   └── Timeline.tsx      # 时间轴
│   ├── data/
│   │   ├── thinkers.ts       # 思想家数据
│   │   └── phenomena.ts      # 现象数据
│   ├── types/
│   │   └── index.ts          # TypeScript类型
│   ├── hooks/
│   │   └── useLocalStorage.ts    # 本地存储hook
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── docs/
│   ├── SPEC.md
│   └── AGENTS.md
├── index.html
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── vite.config.ts
```

---

## 核心数据模型

```typescript
// 思想家
interface Thinker {
  id: string;           // xiang-biao, han-byung-chul, etc.
  name: string;         // 项飙
  nameOriginal?: string; // Xiang Biao
  nationality: string;  // 中国
  period: string;       // 当代
  concepts: string[];   // ["悬浮", "附近消失"]
  quote: string;        // 代表性引述
  works: string[];      // ["把自己作为方法", ...]
  spectrumStage: 1 | 2 | 3 | 4;
}

// 现象
interface Phenomenon {
  id: string;
  name: string;         // 焦虑、内耗、倦怠
  interpretations: {
    thinkerId: string;
    interpretation: string;
  }[];
}

// 直觉记录
interface Intuition {
  id: string;
  content: string;
  createdAt: ISOString;
}
```

---

## 交互规范

### 光谱组件
- 横向四等分布局
- 节点：圆形，激活时放大+发光
- 连线：渐变色彩（浅→深，对应无意识→承认真空）
- 点击节点：展开下方思想家卡片区域

### 多框架对比器
- 顶部：现象选择器（下拉或标签）
- 主体：左右/上下分栏，每个思想家一块
- 每块：思想家头像（可省略）+ 解释文本

### 直觉捕捉器
- 输入框：多行文本，placeholder "描述你当下的不适感..."
- 保存按钮：主色调高亮
- 历史列表：倒序，可删除单条

---

## 已知陷阱

1. **html2canvas 中文截断** — 确保字体正确加载后再导出
2. **localStorage 大小限制** — 直觉记录过多时需考虑清理策略
3. **移动端触摸 vs 点击** — 光谱节点在移动端需同时支持触摸
4. **深色主题对比度** — 文字和背景对比度需符合 WCAG 标准

---

## 本地运行

```bash
cd /home/node/coding-projects/philosophy-spectrum-navigator
npm install
npm run dev        # http://localhost:5173
npm run build      # 生成 dist/ 目录
```

---

## GitHub Pages 部署

```bash
npm run build
# 将 dist/ 目录内容推送到 gh-pages 分支
# 或使用 gh-pages npm 包自动部署
```

---

## 维护记录

| 日期 | 事件 |
|------|------|
| 2026-04-01 | 项目初始化，SPEC确认，进入Writing Plans |

---

## 参考资源

- **今日哲学讨论记录**：`memory/2026-04-01.md`
- **项飙**：CCA方法论、悬浮+附近消失+共同焦虑三位一体
- **韩秉哲**：《倦怠社会》《在群中》
- **Mattei**：*The Capital Order* — "紧缩是保护资本的政治工程"
- **Polanyi**：*The Great Transformation* — 双重运动、虚假商品
- **Minsky**：金融不稳定假说 — "稳定性本身创造不稳定"
- **陀思妥耶夫斯基**：《地下室手记》— "多余的人"、痛苦锚定存在
