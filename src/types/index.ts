/** 哲学光谱导航器 - TypeScript 类型定义 */

/** 光谱阶段: 1=无意识, 2=直觉, 3=躯体化, 4=承认真空 */
export type SpectrumStage = 1 | 2 | 3 | 4;

/** 思想家接口 */
export interface Thinker {
  id: string;
  name: string;
  nameOriginal?: string;
  nationality: string;
  period: string;
  concepts: string[];
  quote: string;
  works: string[];
  spectrumStage: SpectrumStage;
}

/** 现象解释 */
export interface PhenomenonInterpretation {
  thinkerId: string;
  thinkerName: string;
  interpretation: string;
}

/** 现象接口 */
export interface Phenomenon {
  id: string;
  name: string;
  interpretations: PhenomenonInterpretation[];
}

/** 直觉记录 */
export interface Intuition {
  id: string;
  content: string;
  createdAt: string;
}

/** 光谱阶段配置 */
export interface SpectrumStageConfig {
  stage: SpectrumStage;
  name: string;
  nameCn: string;
  description: string;
  color: string;
  gradientColor: string;
}
