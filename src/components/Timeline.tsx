import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { slideUp, staggerContainer, ANIMATION_DURATION } from '../lib/animations';

interface TimelineEvent {
  year: string;
  thinker: string;
  title: string;
  work: string;
  description: string;
  relation: string;
}

const timelineEvents: TimelineEvent[] = [
  {
    year: '1944',
    thinker: 'Karl Polanyi',
    title: '《巨变》出版',
    work: 'The Great Transformation',
    description: '波兰尼提出"双重运动"理论，揭示了市场与社会的张力。当市场试图脱离社会控制时，社会会自发地保护自己。',
    relation: '起点：建立了理解市场与社会关系的基础框架，为后来的思想家提供了分析工具。'
  },
  {
    year: '1970s',
    thinker: 'Hyman Minsky',
    title: '金融不稳定假说',
    work: 'Financial Instability Hypothesis',
    description: '明斯基指出稳定本身孕育着不稳定。长期的繁荣会诱导冒险行为，最终导致金融危机——这是对Polanyi"虚拟商品"概念的金融化延伸。',
    relation: '断裂与继承：继承了Polanyi对市场脱嵌的批判，但将其分析焦点从实体商品转向金融资产。'
  },
  {
    year: '2022',
    thinker: 'Clara Mattei',
    title: '《资本秩序》出版',
    work: 'The Capital Order',
    description: 'Mattei提出紧缩是一种"阶级工程"，通过制造稀缺来维持资本积累的秩序。这是将Polanyi和明斯基的洞见应用于当代紧缩政治经济学的尝试。',
    relation: '综合与更新：整合Polanyi的"双重运动"与明斯基的周期理论，解释了21世纪的新自由主义紧缩政策。'
  }
];

export function Timeline() {
  const [expandedEvent, setExpandedEvent] = useState<number | null>(null);

  const toggleEvent = (index: number) => {
    setExpandedEvent(expandedEvent === index ? null : index);
  };

  return (
    <motion.div 
      className="w-full"
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
    >
      <div className="relative">
        {/* 时间轴线 */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-amber-500/50 via-amber-500/30 to-transparent transform md:-translate-x-1/2"></div>

        {/* 时间轴事件 */}
        <div className="space-y-8">
          {timelineEvents.map((event, index) => {
            const isExpanded = expandedEvent === index;
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={index}
                variants={slideUp}
                className={`
                  relative flex flex-col md:flex-row gap-4 md:gap-8
                  ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}
                `}
              >
                {/* 节点 */}
                <motion.button
                  onClick={() => toggleEvent(index)}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  className={`
                    absolute left-4 md:left-1/2 w-4 h-4 rounded-full border-2 transform -translate-x-1/2 z-10
                    transition-all duration-300 cursor-pointer
                    ${isExpanded 
                      ? 'bg-amber-500 border-amber-500 shadow-lg shadow-amber-500/50' 
                      : 'bg-[#1a1a2e] border-amber-500/50 hover:border-amber-500'}
                  `}
                  style={{ top: '24px' }}
                />

                {/* 年份标签 - 移动端隐藏，桌面端根据奇偶定位 */}
                <div className={`
                  hidden md:block md:w-1/2 
                  ${isEven ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12'}
                `}>
                  <span className="text-2xl font-bold text-amber-500/80">
                    {event.year}
                  </span>
                </div>

                {/* 内容卡片 */}
                <div className={`
                  ml-12 md:ml-0 md:w-1/2
                  ${isEven ? 'md:pl-12' : 'md:pr-12'}
                `}
                >
                  <motion.div
                    onClick={() => toggleEvent(index)}
                    className={`
                      p-5 rounded-xl border cursor-pointer transition-all duration-300
                      ${isExpanded 
                        ? 'bg-white/10 border-amber-500/30' 
                        : 'bg-white/5 border-white/10 hover:border-white/20'}
                    `}
                    whileHover={{ scale: 1.01 }}
                  >
                    {/* 移动端年份 */}
                    <div className="md:hidden text-sm font-bold text-amber-500/80 mb-2">
                      {event.year}
                    </div>

                    {/* 思想家 */}
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs px-2 py-0.5 rounded bg-amber-500/20 text-amber-400">
                        {event.thinker}
                      </span>                    </div>

                    {/* 标题 */}
                    <h4 className="text-lg font-semibold text-white mb-1">
                      {event.title}
                    </h4>

                    {/* 作品名 */}
                    <p className="text-xs text-gray-500 mb-3">
                      {event.work}
                    </p>

                    {/* 展开的内容 */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: ANIMATION_DURATION, ease: 'easeOut' }}
                          className="overflow-hidden"
                        >
                          <div className="pt-4 border-t border-white/10 space-y-3">
                            <div>
                              <p className="text-xs text-amber-500/80 mb-1">内容概要</p>
                              <p className="text-sm text-gray-300 leading-relaxed">
                                {event.description}
                              </p>
                            </div>                            
                            <div>
                              <p className="text-xs text-amber-500/80 mb-1">与前后脉络的关系</p>
                              <p className="text-sm text-gray-400 leading-relaxed italic">
                                {event.relation}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* 展开提示 */}
                    <div className="mt-3 flex justify-center">
                      <motion.div
                        animate={{ rotate: isExpanded ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                        className="text-gray-500"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </motion.div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
