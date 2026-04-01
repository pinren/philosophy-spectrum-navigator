import type { SpectrumStageConfig } from '../types';

/** 光谱阶段配置 - 心理阶段而非时代分类 */
export const spectrumStages: SpectrumStageConfig[] = [
  {
    stage: 1,
    name: 'unconscious',
    nameCn: '还在系统不知裂缝',
    description: '完全沉浸在系统逻辑中，尚未意识到任何裂缝。这是最大多数人所处的状态——每天忙碌却不知为何忙碌。',
    color: '#3b82f6',
    gradientColor: 'from-blue-500/20 to-blue-600/20'
  },
  {
    stage: 2,
    name: 'intuition',
    nameCn: '直觉到裂缝',
    description: '开始感到不对劲，但还无法清晰表达。这是一种模糊的不适感——项飙的"悬浮"、韩秉哲的"倦怠"，都是对这种裂缝的直觉捕捉。',
    color: '#22c55e',
    gradientColor: 'from-green-500/20 to-green-600/20'
  },
  {
    stage: 3,
    name: 'somatic',
    nameCn: '正在滑出',
    description: '已经意识到系统的欺骗性，正在经历躯体化的滑出过程。Mattei、Polanyi、Minsky 都提供了分析这种滑出的理论工具。',
    color: '#eab308',
    gradientColor: 'from-yellow-500/20 to-yellow-600/20'
  },
  {
    stage: 4,
    name: 'acceptance',
    nameCn: '已分化出去',
    description: '彻底承认真空的存在，接受不确定性和自由的全部重负。陀思妥耶夫斯基的地下室人，是这种状态的极端写照。',
    color: '#a855f7',
    gradientColor: 'from-purple-500/20 to-purple-600/20'
  }
];

/** 获取阶段配置 */
export const getStageConfig = (stage: number): SpectrumStageConfig | undefined => {
  return spectrumStages.find(s => s.stage === stage);
};

/** 获取所有阶段 */
export const getAllStages = (): SpectrumStageConfig[] => {
  return spectrumStages;
};
