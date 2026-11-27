import { ProjectStatus } from '../types/portfolio';

interface StatusBadgeProps {
  status: ProjectStatus;
  label: string;
}

const STATUS_STYLES: Record<ProjectStatus, string> = {
  completed_github:
    'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
  in_progress:
    'border-blue-500/40 bg-blue-500/10 text-blue-300',
  pending_verification:
    'border-amber-500/40 bg-amber-500/10 text-amber-300',
};

export default function StatusBadge({ status, label }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${STATUS_STYLES[status]}`}
    >
      {label}
    </span>
  );
}
