import type { Phenomenon } from '../types';

/** 现象数据 - 6位思想家对4种中国语境现象的解释 */
export const phenomena: Phenomenon[] = [
  {
    id: 'anxiety',
    name: '焦虑',
    interpretations: [
      {
        thinkerId: 'xiangbiao',
        thinkerName: '项飙',
        interpretation: '附近消失导致的本体性焦虑。当人与具体的生活世界脱节，悬浮在抽象的社会结构中，焦虑成为存在的底色。'
      },
      {
        thinkerId: 'han',
        thinkerName: '韩秉哲',
        interpretation: '功绩社会中自我剥削的产物。焦虑源于"我可以"的无限压力——不再是外部压迫，而是自我驱动的成就强制。'
      },
      {
        thinkerId: 'mattei',
        thinkerName: 'Mattei',
        interpretation: '紧缩政策制造的生存焦虑。当公共资源被削减，个体被迫为基本生存竞争，焦虑成为维持资本秩序的机制。'
      },
      {
        thinkerId: 'polanyi',
        thinkerName: 'Polanyi',
        interpretation: '市场脱嵌引发的社会保护焦虑。当市场逻辑入侵所有生活领域，人们的焦虑是对自我毁灭市场的本能防御反应。'
      },
      {
        thinkerId: 'minsky',
        thinkerName: 'Minsky',
        interpretation: '金融不稳定性带来的系统性焦虑。债务融资的投机行为积累风险，焦虑是对即将到来的经济崩溃的直觉感知。'
      },
      {
        thinkerId: 'dostoevsky',
        thinkerName: '陀思妥耶夫斯基',
        interpretation: '自由的重负与存在焦虑。当人意识到自己有无限选择的可能，反而因无法确定"应该"做什么而陷入焦虑。'
      }
    ]
  },
  {
    id: 'internal-friction',
    name: '内耗',
    interpretations: [
      {
        thinkerId: 'xiangbiao',
        thinkerName: '项飙',
        interpretation: '附近消失后的意义真空。当具体的人际关系和社会支持网络瓦解，个体在抽象系统中自我消耗，找不到行动的锚点。'
      },
      {
        thinkerId: 'han',
        thinkerName: '韩秉哲',
        interpretation: '功绩主体的自我剥削内循环。内耗是"你应该成为更好的自己"这一内在命令的无限执行，永无止境的自我优化。'
      },
      {
        thinkerId: 'mattei',
        thinkerName: 'Mattei',
        interpretation: '紧缩造成的资源竞争内耗。当蛋糕不再做大，人们的精力被导向内部争夺，相互消耗而非共同创造。'
      },
      {
        thinkerId: 'polanyi',
        thinkerName: 'Polanyi',
        interpretation: '虚拟商品化导致的自我撕裂。当人的劳动力成为商品，人的本质与社会关系被割裂，内耗是这种分裂的体感。'
      },
      {
        thinkerId: 'minsky',
        thinkerName: 'Minsky',
        interpretation: '庞氏融资阶段的心理内耗。当经济泡沫需要不断寻找新资金维持，参与者陷入"继续赌还是退出"的消耗性决策。'
      },
      {
        thinkerId: 'dostoevsky',
        thinkerName: '陀思妥耶夫斯基',
        interpretation: '地下室人的自我折磨循环。明知某种选择更有利，却故意选择不利，以证明自由意志的存在——理性的自我消耗。'
      }
    ]
  },
  {
    id: 'burnout',
    name: '倦怠',
    interpretations: [
      {
        thinkerId: 'xiangbiao',
        thinkerName: '项飙',
        interpretation: '悬浮状态的能量耗尽。长期没有根基地漂浮，试图抓住每个机会却又无法扎根，最终心力枯竭。'
      },
      {
        thinkerId: 'han',
        thinkerName: '韩秉哲',
        interpretation: '功绩社会的高峰病症。倦怠是对过度积极性的反抗，是"我能"变成"我必须"后的系统性崩溃。'
      },
      {
        thinkerId: 'mattei',
        thinkerName: 'Mattei',
        interpretation: '长期紧缩下的集体疲惫。一代人在资源约束中挣扎求生，激情与希望被漫长的匮乏逐渐消磨殆尽。'
      },
      {
        thinkerId: 'polanyi',
        thinkerName: 'Polanyi',
        interpretation: '社会自我保护机制的耗竭。当市场扩张持续侵蚀社会保护，抵御这种侵蚀的集体能量最终被耗尽。'
      },
      {
        thinkerId: 'minsky',
        thinkerName: 'Minsky',
        interpretation: '金融周期的末期衰竭。长期繁荣后的投机狂热耗尽经济活力，系统达到耗散状态，准备进入紧缩阶段。'
      },
      {
        thinkerId: 'dostoevsky',
        thinkerName: '陀思妥耶夫斯基',
        interpretation: '地下室人主动选择的消极倦怠。通过拒绝行动、沉溺于自我分析，体验一种另类的存在状态——痛苦但真实。'
      }
    ]
  },
  {
    id: 'procrastination',
    name: '拖延',
    interpretations: [
      {
        thinkerId: 'xiangbiao',
        thinkerName: '项飙',
        interpretation: '附近消失导致的行动瘫痪。当目标抽象遥远，缺乏具体的附近支持，人倾向于逃避那些"应该做"的事。'
      },
      {
        thinkerId: 'han',
        thinkerName: '韩秉哲',
        interpretation: '功绩社会的隐性反抗。拖延是对无限成就要求的消极抵抗，是倦怠的前兆，也是自我保存的本能。'
      },
      {
        thinkerId: 'mattei',
        thinkerName: 'Mattei',
        interpretation: '紧缩下的未来虚无。当努力与回报脱节，当人们看不到投资未来的意义，拖延成为理性的生存策略。'
      },
      {
        thinkerId: 'polanyi',
        thinkerName: 'Polanyi',
        interpretation: '市场侵蚀生活领域后的抵抗。拖延是人对商品化劳动的无声抗议，试图夺回被资本逻辑占据的时间。'
      },
      {
        thinkerId: 'minsky',
        thinkerName: 'Minsky',
        interpretation: '庞氏阶段的投机拖延。明知风险累积却推迟调整，期待能在崩溃前退出，是系统性的拖延行为。'
      },
      {
        thinkerId: 'dostoevsky',
        thinkerName: '陀思妥耶夫斯基',
        interpretation: '自由意志的消极行使。地下室人拖延行动，恰恰是为了证明：即使对抗自身利益，我也是自由的。'
      }
    ]
  }
];

/** 获取所有现象 */
export const getAllPhenomena = (): Phenomenon[] => {
  return phenomena;
};

/** 根据ID获取现象 */
export const getPhenomenonById = (id: string): Phenomenon | undefined => {
  return phenomena.find(p => p.id === id);
};
