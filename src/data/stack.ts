export interface StackItem {
  name: string;
  note: string;
  level: 'main' | 'using' | 'exploring';
}

export interface StackCategory {
  id: string;
  label: string;
  command: string;
  items: StackItem[];
}

/**
 * 自分の技術スタック一覧
 * 新しい技術を試したらここに追記するだけでサイト全体に反映されます。
 */
export const TECH_STACK: StackCategory[] = [
  {
    id: 'frontend',
    label: 'Frontend & Web',
    command: 'frontend',
    items: [
      { name: 'Astro', note: 'このサイトの基盤。高速＆Markdown管理', level: 'main' },
      { name: 'React', note: 'ページ内で動くWebアプリ・UI部品', level: 'exploring' },
      { name: 'TypeScript', note: '型安全にAIと協働するための標準言語', level: 'using' },
      { name: 'Tailwind CSS', note: '素早いデザイン調整・ダークテーマ構築', level: 'using' },
    ],
  },
  {
    id: 'mobile',
    label: 'Mobile & Apps',
    command: 'mobile',
    items: [
      { name: 'Flutter / Dart', note: 'クロスプラットフォーム個人アプリ開発', level: 'main' },
      { name: 'Android / Google Play', note: 'アプリ公開・ストア運用', level: 'using' },
    ],
  },
  {
    id: 'workflow',
    label: 'Workflow & AI',
    command: 'workflow',
    items: [
      { name: 'Git / GitHub Pages', note: '無料＆安全な静的サイト自動デプロイ', level: 'main' },
      { name: 'AI Pair Coding', note: '設計壁打ち・実装・リファクタリング', level: 'main' },
      { name: 'Markdown / MDX', note: '思考ログと動くデモの一体管理', level: 'main' },
    ],
  },
];

export const LEVEL_BADGE: Record<StackItem['level'], { label: string; className: string }> = {
  main: {
    label: 'main',
    className: 'bg-emerald-950/90 text-emerald-300 border-emerald-800/70',
  },
  using: {
    label: 'using',
    className: 'bg-cyan-950/80 text-cyan-300 border-cyan-800/70',
  },
  exploring: {
    label: 'exploring',
    className: 'bg-amber-950/70 text-amber-300 border-amber-800/60',
  },
};
