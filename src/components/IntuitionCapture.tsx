import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { Intuition } from '../types';
import { fadeIn, slideUp, staggerContainer, ANIMATION_DURATION } from '../lib/animations';

export function IntuitionCapture() {
  const [intuitions, setIntuitions] = useLocalStorage<Intuition[]>('philosophy-intuitions', []);
  const [inputValue, setInputValue] = useState('');
  const [showConfirmClear, setShowConfirmClear] = useState(false);

  const handleSave = () => {
    if (!inputValue.trim()) return;

    const newIntuition: Intuition = {
      id: Date.now().toString(),
      content: inputValue.trim(),
      createdAt: new Date().toISOString()
    };

    setIntuitions(prev => [newIntuition, ...prev]);
    setInputValue('');
  };

  const handleDelete = (id: string) => {
    setIntuitions(prev => prev.filter(i => i.id !== id));
  };

  const handleClearAll = () => {
    setIntuitions([]);
    setShowConfirmClear(false);
  };

  const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleString('zh-CN', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getContentSummary = (content: string, maxLength: number = 50) => {
    if (content.length <= maxLength) return content;
    return content.slice(0, maxLength) + '...';
  };

  return (
    <motion.div 
      className="w-full"
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
    >
      {/* 输入区域 */}
      <motion.div 
        variants={fadeIn}
        className="mb-6"
      >
        <textarea
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="描述你当前的感受...（例如：今天有种说不出的焦虑，好像被困在某种循环里）"
          className="w-full p-4 rounded-xl bg-white/5 border border-white/10 text-gray-200 placeholder-gray-500 resize-none focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/30 transition-all duration-300"
          rows={4}
        />
        <div className="flex justify-between items-center mt-3">
          <span className="text-xs text-gray-500">
            {inputValue.length} 字符
          </span>          
          <button
            onClick={handleSave}
            disabled={!inputValue.trim()}
            className="px-4 py-2 rounded-lg bg-amber-500 text-white text-sm font-medium hover:bg-amber-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
          >
            保存记录
          </button>
        </div>
      </motion.div>

      {/* 历史记录列表 */}
      <motion.div variants={fadeIn}>
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-lg font-medium text-white">
            历史记录
            {intuitions.length > 0 && (
              <span className="ml-2 text-sm text-gray-500">({intuitions.length})</span>
            )}
          </h4>          
          {intuitions.length > 0 && (
            <button
              onClick={() => setShowConfirmClear(true)}
              className="text-xs text-red-400 hover:text-red-300 transition-colors"
            >
              清空全部
            </button>
          )}
        </div>

        <AnimatePresence mode="wait">
          {intuitions.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="p-8 text-center rounded-xl bg-white/5 border border-white/10 border-dashed"
            >
              <p className="text-gray-500">
                还没有记录，写下你的第一个直觉...
              </p>
              <p className="text-xs text-gray-600 mt-2">
                这些记录帮助你追踪自己思考的变化轨迹
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="list"
              className="space-y-3"
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              {intuitions.map((intuition) => (
                <motion.div
                  key={intuition.id}
                  variants={slideUp}
                  layout
                  className="group p-4 rounded-lg bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-300"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-300 leading-relaxed">
                        {getContentSummary(intuition.content)}
                      </p>
                      <p className="text-xs text-gray-500 mt-2">
                        {formatDate(intuition.createdAt)}
                      </p>
                    </div>                    
                    <button
                      onClick={() => handleDelete(intuition.id)}
                      className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-400/10 transition-all duration-200"
                      title="删除"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* 清空确认对话框 */}
      <AnimatePresence>
        {showConfirmClear && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50"
            onClick={() => setShowConfirmClear(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: ANIMATION_DURATION, ease: 'easeOut' }}
              className="p-6 rounded-xl bg-[#1a1a2e] border border-white/10 max-w-sm mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <h4 className="text-lg font-semibold text-white mb-2">
                确认清空？
              </h4>              
              <p className="text-sm text-gray-400 mb-6">
                这将删除所有 {intuitions.length} 条直觉记录，此操作不可恢复。
              </p>              
              <div className="flex gap-3">
                <button
                  onClick={() => setShowConfirmClear(false)}
                  className="flex-1 px-4 py-2 rounded-lg bg-white/5 text-gray-300 hover:bg-white/10 transition-colors"
                >
                  取消
                </button>                
                <button
                  onClick={handleClearAll}
                  className="flex-1 px-4 py-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors"
                >
                  确认清空
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
