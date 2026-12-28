import { ProjectStatus } from '../types/portfolio';

interface StatusBadgeProps {
  status: ProjectStatus;
  label: string;
}

const STYLES: Record<ProjectStatus, string> = {
  live: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
  live_warmup: 'border-sky-500/40 bg-sky-500/10 text-sky-300',
};

export default function StatusBadge({ status, label }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${STYLES[status]}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          status === 'live' ? 'bg-emerald-400' : 'bg-sky-400'
        }`}
      />
      {label}
    </span>
  );
}
