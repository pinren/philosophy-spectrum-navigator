import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import type { Thinker } from '../types';
import { exportToPng } from '../lib/export';
import { slideUp } from '../lib/animations';

interface ThinkerCardProps {
  thinker: Thinker;
}

export function ThinkerCard({ thinker }: ThinkerCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async () => {
    if (!cardRef.current || isExporting) return;
    
    setIsExporting(true);
    try {
      await exportToPng(cardRef.current, `thinker-${thinker.id}-${Date.now()}`);
    } finally {
      setIsExporting(false);
    }
  };

  const getStageColor = (stage: number) => {
    switch (stage) {
      case 1: return 'border-blue-500/30 bg-blue-500/10';
      case 2: return 'border-green-500/30 bg-green-500/10';
      case 3: return 'border-yellow-500/30 bg-yellow-500/10';
      case 4: return 'border-purple-500/30 bg-purple-500/10';
      default: return 'border-gray-500/30 bg-gray-500/10';
    }
  };

  const getStageAccentColor = (stage: number) => {
    switch (stage) {
      case 1: return 'text-blue-400';
      case 2: return 'text-green-400';
      case 3: return 'text-yellow-400';
      case 4: return 'text-purple-400';
      default: return 'text-gray-400';
    }
  };

  return (
    <motion.div
      ref={cardRef}
      className={`
        relative p-5 rounded-xl border backdrop-blur-sm
        ${getStageColor(thinker.spectrumStage)}
        transition-all duration-300 hover:shadow-lg
      `}
      variants={slideUp}
      whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
    >
      {/* 导出按钮 */}
      <button
        onClick={handleExport}
        disabled={isExporting}
        className="absolute top-3 right-3 p-1.5 rounded-lg bg-white/5 hover:bg-white/10 transition-colors disabled:opacity-50"
        title="导出为图片"
      >
        <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
        </svg>
      </button>

      {/* 头像/首字母占位 */}
      <div className="flex items-start gap-4 mb-4">
        <div className={`
          w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold
          ${getStageColor(thinker.spectrumStage)} ${getStageAccentColor(thinker.spectrumStage)}
        `}>
          {thinker.name.charAt(0)}
        </div>
        
        <div className="flex-1 min-w-0">
          {/* 姓名 */}
          <h4 className="text-lg font-semibold text-white truncate">
            {thinker.name}
            {thinker.nameOriginal && (
              <span className="text-sm text-gray-400 ml-2 font-normal">
                {thinker.nameOriginal}
              </span>
            )}
          </h4>          
          {/* 国籍/时期 */}
          <p className="text-xs text-gray-500 mt-0.5">
            {thinker.nationality} · {thinker.period}
          </p>
        </div>
      </div>

      {/* 核心概念标签 */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {thinker.concepts.map((concept) => (
          <span
            key={concept}
            className={`
              px-2 py-0.5 text-xs rounded-full
              bg-white/10 text-gray-300
              border border-white/5
            `}
          >
            {concept}
          </span>
        ))}
      </div>

      {/* 引述 */}
      <blockquote className="mb-4 pl-3 border-l-2 border-white/20">
        <p className="text-sm italic text-gray-300 leading-relaxed font-serif">
          "{thinker.quote}"
        </p>
      </blockquote>

      {/* 代表作品 */}
      <div className="pt-3 border-t border-white/10">
        <p className="text-xs text-gray-500 mb-1.5">代表作品：</p>
        <div className="flex flex-wrap gap-1.5">
          {thinker.works.map((work) => (
            <span
              key={work}
              className="text-xs text-gray-400 bg-white/5 px-2 py-0.5 rounded"
            >
              {work}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
