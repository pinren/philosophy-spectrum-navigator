import type { Thinker } from '../types';

/** 思想家数据 - 按光谱阶段分配 */
export const thinkers: Thinker[] = [
  // Stage 2: 直觉到裂缝 (intuition)
  {
    id: 'xiangbiao',
    name: '项飙',
    nameOriginal: 'Xiang Biao',
    nationality: '中国',
    period: '当代',
    concepts: ['悬浮', '附近消失', '工作洞'],
    quote: '当附近消失，人们成为悬浮的存在，不知道自己站在哪里，也不知道要去哪里。',
    works: ['跨越边界的社区', '把自己作为方法'],
    spectrumStage: 2
  },
  {
    id: 'han',
    name: '韩秉哲',
    nameOriginal: 'Byung-Chul Han',
    nationality: '韩国/德国',
    period: '当代',
    concepts: ['倦怠社会', '成就强制', '透明社会'],
    quote: '功绩主体将自己视为自由空间，却同时成为自己的雇主和自身的劳动营。',
    works: ['倦怠社会', '在群中', '透明社会'],
    spectrumStage: 2
  },
  
  // Stage 3: 正在滑出 (somatic)
  {
    id: 'mattei',
    name: 'Clara Mattei',
    nameOriginal: 'Clara E. Mattei',
    nationality: '意大利/英国',
    period: '当代',
    concepts: ['紧缩', '阶级工程', '资本秩序'],
    quote: '紧缩不仅是经济政策，更是一种阶级工程——通过制造稀缺来维持资本积累的秩序。',
    works: ['资本秩序', 'The Capital Order'],
    spectrumStage: 3
  },
  {
    id: 'polanyi',
    name: '卡尔·波兰尼',
    nameOriginal: 'Karl Polanyi',
    nationality: '匈牙利/英国',
    period: '1886-1964',
    concepts: ['双重运动', '虚假商品', '嵌入'],
    quote: '劳动力、土地和货币都是虚拟商品，让市场脱离社会控制将导致灾难性的后果。',
    works: ['巨变', '大转型'],
    spectrumStage: 3
  },
  {
    id: 'minsky',
    name: '海曼·明斯基',
    nameOriginal: 'Hyman Minsky',
    nationality: '美国',
    period: '1919-1996',
    concepts: ['金融不稳定假说', '庞氏阶段', '货币经理资本主义'],
    quote: '稳定孕育着不稳定。长期的繁荣会诱导冒险行为，最终导致金融危机。',
    works: ['稳定不稳定的经济', '凯恩斯', '货币经理资本主义'],
    spectrumStage: 3
  },
  
  // Stage 4: 已分化出去 (acceptance)
  {
    id: 'dostoevsky',
    name: '陀思妥耶夫斯基',
    nameOriginal: 'Fyodor Dostoevsky',
    nationality: '俄国',
    period: '1821-1881',
    concepts: ['地下室人', '多余的人', '自由意志'],
    quote: '一个人，哪怕他明知这样做对自己不利，却仍然会去做——仅仅为了证明自己有权这样做。',
    works: ['地下室手记', '罪与罚', '卡拉马佐夫兄弟'],
    spectrumStage: 4
  }
];

/** 按阶段获取思想家 */
export const getThinkersByStage = (stage: number): Thinker[] => {
  return thinkers.filter(t => t.spectrumStage === stage);
};

/** 根据ID获取思想家 */
export const getThinkerById = (id: string): Thinker | undefined => {
  return thinkers.find(t => t.id === id);
};
