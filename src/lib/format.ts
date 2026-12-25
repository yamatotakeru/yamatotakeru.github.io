export function formatDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export const APP_STATUS_STYLE: Record<string, { label: string; className: string }> = {
  live: {
    label: 'LIVE',
    className: 'bg-emerald-950/90 text-emerald-300 border-emerald-800/80',
  },
  beta: {
    label: 'BETA',
    className: 'bg-cyan-950/80 text-cyan-300 border-cyan-800/80',
  },
  wip: {
    label: 'WIP',
    className: 'bg-amber-950/70 text-amber-300 border-amber-800/70',
  },
  archived: {
    label: 'ARCHIVED',
    className: 'bg-slate-900 text-slate-400 border-slate-700',
  },
};

export const NOTE_STAGE_STYLE: Record<string, { label: string; className: string }> = {
  seed: {
    label: 'seed',
    className: 'bg-amber-950/70 text-amber-300 border-amber-800/70',
  },
  growing: {
    label: 'growing',
    className: 'bg-cyan-950/80 text-cyan-300 border-cyan-800/80',
  },
  evergreen: {
    label: 'evergreen',
    className: 'bg-emerald-950/90 text-emerald-300 border-emerald-800/80',
  },
};
