import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getAllPhenomena } from '../data/phenomena';
import { fadeIn, slideUp, staggerContainer, ANIMATION_DURATION } from '../lib/animations';

export function Comparator() {
  const phenomena = getAllPhenomena();
  const [selectedPhenomenon, setSelectedPhenomenon] = useState(phenomena[0]?.id || '');

  const currentPhenomenon = phenomena.find(p => p.id === selectedPhenomenon);

  return (
    <motion.div 
      className="w-full"
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
    >
      {/* 现象选择器 */}
      <motion.div 
        className="flex flex-wrap gap-2 mb-6"
        variants={fadeIn}
      >
        {phenomena.map((phenomenon) => (
          <button
            key={phenomenon.id}
            onClick={() => setSelectedPhenomenon(phenomenon.id)}
            className={`
              px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300
              ${selectedPhenomenon === phenomenon.id
                ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/30'
                : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
              }
            `}
          >
            {phenomenon.name}
          </button>
        ))}
      </motion.div>

      {/* 选中的现象标题 */}
      <AnimatePresence mode="wait">
        {currentPhenomenon && (
          <motion.div
            key={currentPhenomenon.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: ANIMATION_DURATION, ease: 'easeOut' }}
            className="mb-6"
          >
            <h3 className="text-xl font-semibold text-white mb-2">
              {currentPhenomenon.name}
            </h3>
            <p className="text-gray-400 text-sm">
              6位思想家对"{currentPhenomenon.name}"的不同解释框架
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 解释卡片网格 */}
      <AnimatePresence mode="wait">
        {currentPhenomenon && (
          <motion.div
            key={currentPhenomenon.id}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {currentPhenomenon.interpretations.map((interpretation, index) => (
              <motion.div
                key={interpretation.thinkerId}
                variants={slideUp}
                className="p-5 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-300"
                whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
              >
                {/* 思想家名 */}
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-500/30 to-amber-600/10 flex items-center justify-center">
                    <span className="text-sm font-bold text-amber-400">
                      {interpretation.thinkerName.charAt(0)}
                    </span>
                  </div>
                  <h4 className="font-medium text-white">
                    {interpretation.thinkerName}
                  </h4>
                </div>

                {/* 解释文本 */}
                <p className="text-sm text-gray-300 leading-relaxed">
                  {interpretation.interpretation}
                </p>

                {/* 序号标记 */}
                <div className="mt-4 flex justify-end">
                  <span className="text-xs text-gray-600">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* 对比提示 */}
      <motion.div 
        variants={fadeIn}
        className="mt-6 p-4 rounded-lg bg-white/5 border border-white/10"
      >
        <p className="text-xs text-gray-500">
          <span className="text-amber-400">💡 提示：</span> 
          不同框架并非互相排斥，而是提供了理解同一现象的多重视角。试着对比几位思想家的解释，看看能否发现它们之间的联系与差异。
        </p>
      </motion.div>
    </motion.div>
  );
}
