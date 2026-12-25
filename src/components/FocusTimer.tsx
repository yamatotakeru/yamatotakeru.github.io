import { useEffect, useState } from 'react';

const PRESETS = [
  { label: 'Focus 25m', seconds: 25 * 60 },
  { label: 'Short 5m', seconds: 5 * 60 },
  { label: 'Sprint 15m', seconds: 15 * 60 },
  { label: 'Demo 10s', seconds: 10 },
] as const;

const STORAGE_KEY = 'personal-lab-focus-sessions';

/**
 * ブラウザ完結のミニ・フォーカスタイマー（React コンポーネント例）
 *
 * - サーバーや DB を使わずに localStorage で完了セッション数を記録します
 * - GitHub Pages（完全無料・静的ホスティング）のまま実用 Web アプリが動く実例です
 */
export default function FocusTimer() {
  const [selectedSeconds, setSelectedSeconds] = useState<number>(PRESETS[0].seconds);
  const [remaining, setRemaining] = useState<number>(PRESETS[0].seconds);
  const [running, setRunning] = useState(false);
  const [completedCount, setCompletedCount] = useState(0);

  // 初回表示時にブラウザ（localStorage）から完了回数を読み込む
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) setCompletedCount(Number(saved) || 0);
    } catch {
      // localStorage が使えない環境でもエラーにしない
    }
  }, []);

  // running が true の間だけ 1 秒ごとにカウントダウンする
  useEffect(() => {
    if (!running) return;

    const timer = window.setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          setRunning(false);
          setCompletedCount((count) => {
            const next = count + 1;
            try {
              window.localStorage.setItem(STORAGE_KEY, String(next));
            } catch {
              // ignore
            }
            return next;
          });
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [running]);

  const selectPreset = (seconds: number) => {
    setRunning(false);
    setSelectedSeconds(seconds);
    setRemaining(seconds);
  };

  const reset = () => {
    setRunning(false);
    setRemaining(selectedSeconds);
  };

  const minutes = String(Math.floor(remaining / 60)).padStart(2, '0');
  const seconds = String(remaining % 60).padStart(2, '0');
  const progress =
    selectedSeconds > 0 ? Math.round(((selectedSeconds - remaining) / selectedSeconds) * 100) : 0;

  return (
    <div className="my-6 rounded-lg border border-[#1b2e28] bg-[#0e151b] p-5 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#1b2e28]">
        <div>
          <div className="font-mono text-xs text-emerald-400">$ ./focus-timer --local-storage</div>
          <h3 className="text-base font-bold text-[#e2f5ea] mt-1">FocusTimer Web</h3>
        </div>
        <div className="font-mono text-xs px-2.5 py-1 rounded bg-[#0b2920] text-emerald-300 border border-[#194738]">
          completed: {completedCount}
        </div>
      </div>

      {/* プリセット選択 */}
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((preset) => {
          const active = selectedSeconds === preset.seconds;
          return (
            <button
              key={preset.label}
              type="button"
              onClick={() => selectPreset(preset.seconds)}
              className={`font-mono text-xs px-3 py-1.5 rounded border cursor-pointer transition-colors ${
                active
                  ? 'bg-[#0b2920] text-emerald-300 border-emerald-500/70'
                  : 'bg-[#0a1015] text-[#7b968a] border-[#1b2e28] hover:text-[#e2f5ea]'
              }`}
            >
              {preset.label}
            </button>
          );
        })}
      </div>

      {/* タイマー本体 */}
      <div className="rounded-md border border-[#1b2e28] bg-[#0a1015] p-6 text-center space-y-4">
        <div className="font-mono text-5xl sm:text-6xl font-extrabold tracking-wider text-[#e2f5ea] tabular-nums">
          {minutes}:{seconds}
        </div>

        {/* プログレスバー */}
        <div className="w-full h-1.5 rounded-full bg-[#162329] overflow-hidden">
          <div
            className="h-full bg-emerald-400 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        {remaining === 0 && (
          <div className="font-mono text-xs text-emerald-300">
            ✓ Session complete! Count saved to browser localStorage.
          </div>
        )}

        <div className="flex items-center justify-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => {
              if (remaining === 0) setRemaining(selectedSeconds);
              setRunning((prev) => !prev);
            }}
            className="font-mono text-xs font-bold px-5 py-2.5 rounded bg-emerald-500 hover:bg-emerald-400 text-[#080c10] cursor-pointer transition-colors"
          >
            {running ? 'PAUSE' : remaining === 0 ? 'RESTART' : 'START'}
          </button>
          <button
            type="button"
            onClick={reset}
            className="font-mono text-xs px-4 py-2.5 rounded border border-[#1b2e28] bg-[#0e151b] text-[#94a3b8] hover:text-[#e2f5ea] cursor-pointer transition-colors"
          >
            RESET
          </button>
        </div>
      </div>
    </div>
  );
}
