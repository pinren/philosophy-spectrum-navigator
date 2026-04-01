# PLAN.md — Philosophy Spectrum Navigator

> 严格对齐 SPEC.md — 四阶段内耗光谱框架

---

## 阶段 1：项目初始化

1. **Vite + React + TypeScript 初始化**
   - `npm create vite@latest philosophy-spectrum-navigator -- --template react-ts`
   - `cd philosophy-spectrum-navigator && npm install`

2. **Tailwind CSS 配置**
   - `npm install -D tailwindcss postcss autoprefixer`
   - `npx tailwindcss init -p`
   - 配置深色主题：背景 `#1a1a2e`，文字高对比灰白

3. **Framer Motion 安装**
   - `npm install framer-motion`

4. **html2canvas 安装**
   - `npm install html2canvas`

5. **Google Fonts 引入**
   - `Noto Serif SC` 用于引述文本
   - 在 `index.html` 添加 `<link>`

6. **项目目录结构创建**
   ```
   src/
   ├── types/
   ├── data/
   ├── components/
   ├── hooks/
   ├── lib/
   └── styles/
   ```

---

## 阶段 2：数据层（必须先完成）

7. **TypeScript 类型定义** (`src/types/index.ts`)
   ```typescript
   interface Thinker {
     id: string;
     name: string;
     nameOriginal?: string;
     nationality: string;
     period: string;
     concepts: string[];
     quote: string;
     works: string[];
     spectrumStage: 1 | 2 | 3 | 4;  // 1=unconscious, 2=intuition, 3=somatic, 4=acceptance
   }
   
   interface Phenomenon {
     id: string;
     name: string;
     interpretations: {
       thinkerId: string;
       interpretation: string;
     }[];
   }
   
   interface Intuition {
     id: string;
     content: string;
     createdAt: string;
   }
   ```

8. **思想家数据** (`src/data/thinkers.ts`)
   - 项飙 (xiangbiao): 阶段 2, 概念["悬浮", "附近消失"]
   - 韩秉哲 (han): 阶段 2, 概念["倦怠社会", "成就强制"]
   - Polanyi (polanyi): 阶段 3, 概念["双重运动", "虚假商品"]
   - Minsky (minsky): 阶段 3, 概念["金融不稳定假说"]
   - Mattei (mattei): 阶段 3, 概念["紧缩", "阶级工程"]
   - 陀思妥耶夫斯基 (dostoevsky): 阶段 4, 概念["地下室手记", "多余的人"]

9. **现象数据** (`src/data/phenomena.ts`)
   - 焦虑 (anxiety): 6位思想家各自的解释文本
   - 内耗 (internal-friction): 6位思想家各自的解释文本
   - 倦怠 (burnout): 6位思想家各自的解释文本
   - 拖延 (procrastination): 6位思想家各自的解释文本

10. **光谱阶段配置** (`src/data/spectrum.ts`)
    ```typescript
    const spectrumStages = [
      { id: 1, key: 'unconscious', label: '还在系统不知裂缝', color: '#3d3d5c' },
      { id: 2, key: 'intuition', label: '直觉到裂缝', color: '#4a4a6a' },
      { id: 3, key: 'somatic', label: '正在滑出（躯体化）', color: '#5c5c7a' },
      { id: 4, key: 'acceptance', label: '已分化出去（承认真空）', color: '#7a7a9e' },
    ];
    ```

---

## 阶段 3：核心组件

11. **Spectrum 组件** (`src/components/Spectrum.tsx`)
    - 横向四等分布局，背景渐变
    - 圆形节点：直径 64px，触摸目标 ≥ 44px
    - 激活状态：高亮 + 发光效果（box-shadow）
    - 阶段标签：中文显示（"直觉到裂缝"等）
    - 点击展开该阶段的思想家卡片
    - Framer Motion：展开动画 300ms ease-out

12. **ThinkerCard 组件** (`src/components/ThinkerCard.tsx`)
    - 头像：首字母占位（渐变色圆形）
    - 姓名：中文主标题 + 原文副标题
    - 国籍/时期：小标签
    - 核心概念：2-3 个 Tag 样式
    - 关键引述：`Noto Serif SC` 衬线字体，斜体
    - 代表作品：列表形式

13. **Comparator 组件** (`src/components/Comparator.tsx`)
    - 现象选择器：4个标签页（焦虑/内耗/倦怠/拖延）
    - 默认选中"内耗"
    - 左右分栏布局（桌面）/ 上下堆叠（移动端）
    - 每个思想家一块：姓名 + 对该现象的解释
    - 至少展示 2 位思想家的解释

14. **IntuitionCapture 组件** (`src/components/IntuitionCapture.tsx`)
    - 多行文本输入框（placeholder: "描述你当前的不适感..."）
    - 保存按钮
    - 历史记录列表：时间戳 + 内容 + 删除按钮
    - 清空全部按钮
    - 空状态提示："还没有记录，写下你的第一个直觉..."

15. **Timeline 组件** (`src/components/Timeline.tsx`)
    - 垂直时间轴，左侧线条
    - 3 个节点：
      - Polanyi (1944) — 《巨变》
      - Minsky (1970s) — 金融不稳定假说
      - Mattei (2022) — 《The Capital Order》
    - 节点可点击展开：显示关键概念和继承关系
    - 展示脉络：Polanyi "虚假商品" → Minsky "不稳定内生" → Mattei "紧缩政治"

16. **ExportCard 组件** (`src/components/ExportCard.tsx`)
    - 隐藏卡片（`position: absolute; left: -9999px`）用于导出
    - 导出按钮触发 html2canvas
    - Scale: 2 保证清晰度
    - 下载文件名：`thinker-{id}-{timestamp}.png`

---

## 阶段 4：Hooks 和工具

17. **useLocalStorage hook** (`src/hooks/useLocalStorage.ts`)
    - SSR-safe：检查 `typeof window !== 'undefined'`
    - 类型安全泛型
    - JSON 序列化/反序列化
    - 用于持久化直觉记录

18. **导出工具** (`src/lib/export.ts`)
    - 等待 Google Fonts 加载完成
    - html2canvas 配置：scale: 2, backgroundColor: null
    - 生成下载链接

19. **动画变体** (`src/lib/animations.ts`)
    - `fadeIn`: opacity 0→1, 300ms
    - `slideUp`: y: 20→0 + fadeIn
    - `scaleIn`: scale 0.95→1 + fadeIn
    - `staggerContainer`: 子元素依次进入

---

## 阶段 5：页面组装

20. **App.tsx 主布局**
    - 深色背景 `#1a1a2e` 全屏
    - 导航栏：Logo + GitHub 链接
    - 主内容区最大宽度 1200px，居中

21. **主页面结构** (`src/App.tsx`)
    - HeaderSection：项目标题 + 一句话简介
    - SpectrumSection：光谱可视化（核心交互）
    - ComparatorSection：多框架对比器
    - IntuitionSection：直觉捕捉器
    - TimelineSection：时间轴视图

---

## 阶段 6：样式和细节

22. **Tailwind 深色主题配置**
    ```javascript
    colors: {
      'philosophy': {
        bg: '#1a1a2e',
        surface: '#252542',
        primary: '#6b6b9e',
        text: '#e8e8f0',
        muted: '#a0a0b8',
      }
    }
    ```

23. **响应式断点**
    - 移动端（< 640px）：单列，光谱垂直堆叠
    - 平板（640px-1024px）：双列
    - 桌面（> 1024px）：三列，光谱横向展开

24. **动画细节**
    - 节点悬停：scale 1.05，transition 200ms
    - 卡片展开：AnimatePresence，高度动画
    - 列表项进入：stagger 50ms

---

## 阶段 7：验证和部署

25. **功能验证**
    - [ ] 四阶段光谱可点击，展开动画 300ms 流畅
    - [ ] 6位思想家按正确阶段分配：2=项飙/韩秉哲，3=Polanyi/Minsky/Mattei，4=陀思妥耶夫斯基
    - [ ] 对比器展示4个现象（焦虑/内耗/倦怠/拖延），每个至少2个解释
    - [ ] 直觉捕捉器：输入→保存→列表显示→刷新不丢失
    - [ ] 时间轴脉络清晰：Polanyi→Minsky→Mattei
    - [ ] 导出功能：卡片可下载为 PNG，字体正确渲染

26. **移动端验证**
    - [ ] 触摸操作流畅，无 300ms 延迟
    - [ ] 布局不溢出，横向无滚动
    - [ ] 字体大小合适（≥ 16px 输入框防缩放）

27. **GitHub Pages 部署**
    - `vite.config.ts` 配置 `base: '/philosophy-spectrum-navigator/'`
    - `npm run build` 生成 `dist/`
    - GitHub Actions 或手动推送到 `gh-pages` 分支

28. **README 编写**
    - 项目介绍和截图
    - 本地运行命令
    - 部署链接

---

## Easy-to-Miss 检查清单

| 项目 | 检查点 |
|------|--------|
| 阶段命名 | 必须是中文："还在系统不知裂缝"/"直觉到裂缝"/"正在滑出（躯体化）"/"已分化出去（承认真空）" |
| 思想家分配 | 项飙/韩秉哲=阶段2；Polanyi/Minsky/Mattei=阶段3；陀思妥耶夫斯基=阶段4 |
| 对比器现象 | 必须是：焦虑、内耗、倦怠、拖延（不能用 modernity/self 替代） |
| localStorage | SSR-safe，JSON 解析错误处理 |
| html2canvas | 等待字体加载，scale: 2 |
| 动画时长 | 严格 300ms ease-out |
| 触摸目标 | 所有可点击元素 ≥ 44px |

---

## 数据字段最终确认

**Thinker:**
- id: string (xiangbiao, han, polanyi, minsky, mattei, dostoevsky)
- name: string (中文名)
- nameOriginal?: string (原文名)
- nationality: string
- period: string
- concepts: string[] (2-3个)
- quote: string (一句代表性话语)
- works: string[]
- **spectrumStage: 1 \| 2 \| 3 \| 4** ← 关键字段

**Phenomenon:**
- id: string (anxiety, internal-friction, burnout, procrastination)
- name: string (中文：焦虑/内耗/倦怠/拖延)
- interpretations: {thinkerId, interpretation}[]

**Intuition:**
- id: string (uuid)
- content: string
- createdAt: ISOString (本地时间)
