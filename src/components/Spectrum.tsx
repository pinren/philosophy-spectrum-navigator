import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getAllStages } from '../data/spectrum';
import { getThinkersByStage } from '../data/thinkers';
import { ThinkerCard } from './ThinkerCard';
import { fadeIn, slideUp, staggerContainer, nodeHover, nodeTap, ANIMATION_DURATION } from '../lib/animations';
import type { SpectrumStage } from '../types';

export function Spectrum() {
  const [activeStage, setActiveStage] = useState<SpectrumStage | null>(null);
  const stages = getAllStages();

  const handleStageClick = (stage: SpectrumStage) => {
    setActiveStage(activeStage === stage ? null : stage);
  };

  const getStageColor = (stage: SpectrumStage) => {
    switch (stage) {
      case 1: return 'bg-blue-500';
      case 2: return 'bg-green-500';
      case 3: return 'bg-yellow-500';
      case 4: return 'bg-purple-500';
      default: return 'bg-gray-500';
    }
  };

  const getStageBorderColor = (stage: SpectrumStage) => {
    switch (stage) {
      case 1: return 'border-blue-500';
      case 2: return 'border-green-500';
      case 3: return 'border-yellow-500';
      case 4: return 'border-purple-500';
      default: return 'border-gray-500';
    }
  };

  const getStageGlow = (stage: SpectrumStage) => {
    switch (stage) {
      case 1: return 'shadow-blue-500/50';
      case 2: return 'shadow-green-500/50';
      case 3: return 'shadow-yellow-500/50';
      case 4: return 'shadow-purple-500/50';
      default: return '';
    }
  };

  return (
    <div className="w-full">
      {/* 光谱可视化 */}
      <motion.div 
        className="relative"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        {/* 连接线和节点容器 */}
        <div className="relative flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0 py-8">
          {/* 背景连接线 - 桌面端水平 / 移动端垂直 */}
          <div className="absolute hidden md:block top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 via-green-500 via-yellow-500 to-purple-500 transform -translate-y-1/2 z-0"></div>
          <div className="absolute md:hidden left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-green-500 via-yellow-500 to-purple-500 transform -translate-x-1/2 z-0"></div>

          {stages.map((stage, index) => {
            const isActive = activeStage === stage.stage;
            const stageThinkers = getThinkersByStage(stage.stage);

            return (
              <motion.div
                key={stage.stage}
                className="relative z-10 flex flex-col items-center w-full md:w-auto"
                variants={slideUp}
              >
                {/* 阶段节点 */}
                <motion.button
                  onClick={() => handleStageClick(stage.stage)}
                  whileHover={nodeHover}
                  whileTap={nodeTap}
                  className={`
                    w-16 h-16 md:w-20 md:h-20 rounded-full border-4 flex items-center justify-center
                    transition-all duration-300 cursor-pointer
                    ${isActive ? `${getStageColor(stage.stage)} ${getStageBorderColor(stage.stage)} shadow-lg ${getStageGlow(stage.stage)}` : 'bg-[#16213e] border-gray-600 hover:border-gray-400'}
                    min-w-[64px] min-h-[64px]
                  `}
                  style={{
                    boxShadow: isActive ? `0 0 30px ${stage.color}80` : undefined
                  }}
                >
                  <span className={`text-xl md:text-2xl font-bold ${isActive ? 'text-white' : 'text-gray-400'}`}>
                    {stage.stage}
                  </span>
                </motion.button>

                {/* 阶段标签 */}
                <motion.div 
                  className="mt-3 text-center"
                  variants={fadeIn}
                >
                  <p className={`text-sm md:text-base font-medium ${isActive ? 'text-white' : 'text-gray-400'}`}>
                    {stage.nameCn}
                  </p>
                  <p className="text-xs text-gray-500 mt-1 hidden md:block">
                    {stage.name}
                  </p>
                </motion.div>

                {/* 思想家数量徽章 */}
                {stageThinkers.length > 0 && (
                  <motion.div
                    className={`
                      mt-2 px-2 py-0.5 rounded-full text-xs
                      ${isActive ? getStageColor(stage.stage) + ' text-white' : 'bg-gray-700 text-gray-400'}
                    `}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    {stageThinkers.length} 位思想家
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* 展开的思想家卡片区域 */}
        <AnimatePresence mode="wait">
          {activeStage && (
            <motion.div
              key={activeStage}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: ANIMATION_DURATION, ease: 'easeOut' }}
              className="overflow-hidden"
            >
              <motion.div 
                className="mt-8 p-6 rounded-xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10"
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
              >
                {/* 阶段描述 */}
                {(() => {
                  const stage = stages.find(s => s.stage === activeStage);
                  return stage ? (
                    <motion.div variants={fadeIn} className="mb-6">
                      <h3 className="text-xl font-semibold mb-2" style={{ color: stage.color }}>
                        阶段 {stage.stage}: {stage.nameCn}
                      </h3>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        {stage.description}
                      </p>
                    </motion.div>
                  ) : null;
                })()}

                {/* 思想家卡片网格 */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {getThinkersByStage(activeStage).map((thinker) => (
                    <motion.div key={thinker.id} variants={slideUp}>
                      <ThinkerCard thinker={thinker} />
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
