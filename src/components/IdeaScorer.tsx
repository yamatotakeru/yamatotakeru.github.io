import { useState } from 'react';

/**
 * 個人開発アイデア優先度シミュレーター（React コンポーネント例）
 *
 * React の基本:
 * - useState(初期値) で「画面の状態（スライダーの数値など）」を保持します
 * - 値が変わると、React が自動的にスコアと判定テキストを再計算して画面を更新します
 */
export default function IdeaScorer() {
  const [passion, setPassion] = useState(8);
  const [ease, setEase] = useState(7);
  const [learning, setLearning] = useState(9);

  const score = Math.round((passion * 0.4 + ease * 0.3 + learning * 0.3) * 10);

  const result =
    score >= 78
      ? {
          badge: 'PRIORITY: HIGH',
          title: '今週末に小さくプロトタイプを作る価値大',
          advice:
            '熱量・手軽さ・学びのバランスが良好です。まずは最小機能だけで動かして公開してみましょう。',
          color: 'text-emerald-300 border-emerald-800/80 bg-emerald-950/60',
        }
      : score >= 55
        ? {
            badge: 'PRIORITY: MEDIUM',
            title: 'スコープを少し絞れば着手しやすい',
            advice:
              '機能を1つ削って「小さく作れる手軽さ」を上げると、一気に作り切りやすくなります。',
            color: 'text-cyan-300 border-cyan-800/80 bg-cyan-950/60',
          }
        : {
            badge: 'PRIORITY: SEED',
            title: 'まずは思考メモとして寝かせておくのが吉',
            advice:
              '今は無理に実装せず、別のアイデアや技術と組み合わさるタイミングを待つのがおすすめです。',
            color: 'text-amber-300 border-amber-800/80 bg-amber-950/50',
          };

  return (
    <div className="my-6 rounded-lg border border-[#1b2e28] bg-[#0e151b] p-5 shadow-[0_0_0_1px_rgba(52,211,153,0.06)]">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#1b2e28]">
        <div>
          <div className="font-mono text-xs text-emerald-400">$ ./idea-scorer --interactive</div>
          <h3 className="text-base font-bold text-[#e2f5ea] mt-1">
            個人開発アイデア優先度シミュレーター
          </h3>
        </div>
        <span className="font-mono text-[11px] px-2.5 py-1 rounded bg-[#112029] text-cyan-300 border border-[#1e3440]">
          React Island
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 py-5">
        <div className="space-y-2">
          <div className="flex justify-between text-xs">
            <label htmlFor="passion" className="text-[#94a3b8]">
              自分の熱量・面白さ
            </label>
            <span className="font-mono font-bold text-emerald-300">{passion} / 10</span>
          </div>
          <input
            id="passion"
            type="range"
            min={1}
            max={10}
            value={passion}
            onChange={(e) => setPassion(Number(e.target.value))}
            className="w-full accent-emerald-400 cursor-pointer"
          />
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-xs">
            <label htmlFor="ease" className="text-[#94a3b8]">
              小さく作れる手軽さ
            </label>
            <span className="font-mono font-bold text-emerald-300">{ease} / 10</span>
          </div>
          <input
            id="ease"
            type="range"
            min={1}
            max={10}
            value={ease}
            onChange={(e) => setEase(Number(e.target.value))}
            className="w-full accent-emerald-400 cursor-pointer"
          />
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-xs">
            <label htmlFor="learning" className="text-[#94a3b8]">
              技術的な学び
            </label>
            <span className="font-mono font-bold text-emerald-300">{learning} / 10</span>
          </div>
          <input
            id="learning"
            type="range"
            min={1}
            max={10}
            value={learning}
            onChange={(e) => setLearning(Number(e.target.value))}
            className="w-full accent-emerald-400 cursor-pointer"
          />
        </div>
      </div>

      <div className="rounded-md border border-[#1b2e28] bg-[#0a1015] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <span className={`inline-block font-mono text-[11px] px-2 py-0.5 rounded border ${result.color}`}>
            {result.badge}
          </span>
          <div className="text-sm font-bold text-[#e2f5ea]">{result.title}</div>
          <p className="text-xs text-[#7b968a] leading-relaxed">{result.advice}</p>
        </div>

        <div className="sm:text-right shrink-0">
          <div className="font-mono text-[11px] text-[#7b968a]">TOTAL SCORE</div>
          <div className="font-mono text-3xl font-extrabold text-emerald-400 tabular-nums">
            {score}
            <span className="text-sm font-normal text-[#7b968a] ml-1">pt</span>
          </div>
        </div>
      </div>
    </div>
  );
}
