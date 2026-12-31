import { ProjectStatus } from '../types/portfolio';

interface StatusBadgeProps {
  status: ProjectStatus;
  label: string;
}

const STYLES: Record<ProjectStatus, string> = {
  live: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  live_warmup: 'border-sky-200 bg-sky-50 text-sky-700',
};

export default function StatusBadge({ status, label }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${STYLES[status]}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          status === 'live' ? 'bg-emerald-500' : 'bg-sky-500'
        }`}
      />
      {label}
    </span>
  );
}
