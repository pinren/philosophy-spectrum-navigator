import { motion } from 'framer-motion';
import { Spectrum, Comparator, IntuitionCapture, Timeline } from './components';
import { fadeIn, slideUp, staggerContainer } from './lib/animations';
import './index.css';

function App() {
  return (
    <div className="min-h-screen bg-[#1a1a2e] text-gray-200">
      {/* Google Fonts - Noto Serif SC for quotes */}
      <link
        href="https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@400;500;600&display=swap"
        rel="stylesheet"
      />

      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-[#1a1a2e]/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 to-purple-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">P</span>
            </div>
            <h1 className="text-lg font-semibold text-white">哲学光谱导航器</h1>
          </div>          
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition-colors"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
          </a>
        </div>
      </nav>

      {/* Main Content */}
      <motion.main
        className="max-w-6xl mx-auto px-4 py-8 space-y-16"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        {/* Header Section */}
        <motion.section variants={fadeIn} className="text-center py-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            内耗光谱导航器
          </h2>          
          <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
            从"还在系统不知裂缝"到"已分化出去承认真空"——
            <br className="hidden md:block" />
            这是一个关于意识觉醒的光谱，而非时代的分类。
          </p>          
          <div className="mt-6 flex flex-wrap justify-center gap-3 text-xs text-gray-500">
            <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-400">阶段1: 无意识</span>
            <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-400">阶段2: 直觉</span>
            <span className="px-3 py-1 rounded-full bg-yellow-500/20 text-yellow-400">阶段3: 躯体化</span>
            <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-400">阶段4: 接受</span>
          </div>
        </motion.section>

        {/* Spectrum Section */}
        <motion.section variants={slideUp} className="space-y-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-1 h-6 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></div>
            <h3 className="text-xl font-semibold text-white">四阶段光谱</h3>
          </div>          
          <p className="text-sm text-gray-500 mb-6">
            点击节点展开该阶段的思想家，探索不同意识层级的理论资源
          </p>          
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
            <Spectrum />
          </div>
        </motion.section>

        {/* Comparator Section */}
        <motion.section variants={slideUp} className="space-y-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-1 h-6 bg-gradient-to-b from-amber-500 to-red-500 rounded-full"></div>
            <h3 className="text-xl font-semibold text-white">多框架对比器</h3>
          </div>          
          <p className="text-sm text-gray-500 mb-6">
            选择一个中国语境现象，查看6位思想家的不同解释视角
          </p>          
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
            <Comparator />
          </div>
        </motion.section>

        {/* Intuition Capture Section */}
        <motion.section variants={slideUp} className="space-y-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-1 h-6 bg-gradient-to-b from-teal-500 to-cyan-500 rounded-full"></div>
            <h3 className="text-xl font-semibold text-white">直觉捕捉器</h3>
          </div>          
          <p className="text-sm text-gray-500 mb-6">
            记录下你的直觉和感受，追踪意识变化的轨迹
          </p>          
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
            <IntuitionCapture />
          </div>
        </motion.section>

        {/* Timeline Section */}
        <motion.section variants={slideUp} className="space-y-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-1 h-6 bg-gradient-to-b from-pink-500 to-rose-500 rounded-full"></div>
            <h3 className="text-xl font-semibold text-white">思想史脉络</h3>
          </div>          
          <p className="text-sm text-gray-500 mb-6">
            从 Polanyi 到 Minsky 再到 Mattei——理论的继承、断裂与更新
          </p>          
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
            <Timeline />
          </div>
        </motion.section>

        {/* Footer */}
        <motion.footer variants={fadeIn} className="py-8 text-center border-t border-white/10">
          <p className="text-sm text-gray-500">
            哲学光谱导航器 · Philosophy Spectrum Navigator
          </p>          
          <p className="text-xs text-gray-600 mt-2">
            基于 6 位思想家的理论框架构建
          </p>
        </motion.footer>
      </motion.main>
    </div>
  );
}

export default App;
