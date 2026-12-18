import { Ban, CheckCircle2, Clock, XCircle } from 'lucide-react';
import { StatusAnggota } from '../types/keanggotaan';
import { STATUS_ANGGOTA_META } from '../utils/keanggotaan';

interface StatusAnggotaBadgeProps {
  status: StatusAnggota;
}

export function StatusAnggotaBadge({ status }: StatusAnggotaBadgeProps) {
  const meta = STATUS_ANGGOTA_META[status];

  const Icon =
    status === 'aktif'
      ? CheckCircle2
      : status === 'ditolak'
        ? XCircle
        : status === 'dinonaktifkan'
          ? Ban
          : Clock;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium whitespace-nowrap ${meta.surfaceClass} ${meta.borderClass} ${meta.textColorClass}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{meta.label}</span>
    </span>
  );
}
