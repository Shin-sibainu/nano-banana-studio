/**
 * Static data for image generation components
 */

export interface ImageStyle {
  value: string;
  label: string;
  icon: string;
  description: string;
  gradient: string;
}

export interface AspectRatio {
  value: string;
  label: string;
  description: string;
  width: number;
  height: number;
}

export interface PromptExample {
  category: string;
  prompts: string[];
}

export const imageStyles: ImageStyle[] = [
  {
    value: 'realistic',
    label: 'リアル',
    icon: '📷',
    description: '写真のようなリアルな画像',
    gradient: 'from-gray-500 to-slate-600'
  },
  {
    value: 'anime',
    label: 'アニメ',
    icon: '🌌',
    description: '日本のアニメスタイル',
    gradient: 'from-pink-500 to-purple-600'
  },
  {
    value: 'illustration',
    label: 'イラスト',
    icon: '🎨',
    description: 'アート風のイラスト',
    gradient: 'from-orange-500 to-yellow-500'
  },
  {
    value: 'watercolor',
    label: '水彩画',
    icon: '🖌️',
    description: '柔らかい水彩画風',
    gradient: 'from-blue-400 to-cyan-500'
  },
  {
    value: 'oil-painting',
    label: '油絵',
    icon: '🎭',
    description: 'クラシックな油絵風',
    gradient: 'from-amber-600 to-orange-700'
  },
  {
    value: '3d-render',
    label: '3Dレンダー',
    icon: '🎮',
    description: '3DCGのような表現',
    gradient: 'from-purple-500 to-indigo-600'
  },
  {
    value: 'minimalist',
    label: 'ミニマル',
    icon: '⚪',
    description: 'シンプルでモダン',
    gradient: 'from-gray-400 to-gray-600'
  },
  {
    value: 'abstract',
    label: '抽象画',
    icon: '🌀',
    description: '抽象的な芸術作品',
    gradient: 'from-red-500 to-pink-600'
  },
];

export const aspectRatios: AspectRatio[] = [
  { value: '1:1', label: '1:1', description: '正方形', width: 1024, height: 1024 },
  { value: '16:9', label: '16:9', description: 'ワイド', width: 1344, height: 768 },
  { value: '9:16', label: '9:16', description: '縦長', width: 768, height: 1344 },
  { value: '4:3', label: '4:3', description: '標準', width: 1024, height: 768 },
];

export const promptExamples: PromptExample[] = [
  {
    category: 'ファンタジー',
    prompts: [
      '魔法の森、輝く蝶々、月光、幻想的',
      '浮遊する島、雲の上、夕焼け空',
      'ドラゴン、炎、古代の城、壮大な'
    ]
  },
  {
    category: '風景',
    prompts: [
      '桜満開、富士山、春の朝',
      'オーロラ、雪山、星空、神秘的',
      '熱帯のビーチ、夕日、ヤシの木'
    ]
  },
  {
    category: 'サイバーパンク',
    prompts: [
      'ネオン街、雨の夜、未来都市',
      'ロボット、ホログラム、暗い路地',
      'サイバー忍者、日本、テクノロジー'
    ]
  }
];