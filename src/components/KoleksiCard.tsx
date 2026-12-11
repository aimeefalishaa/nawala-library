import { ArrowUpRight } from 'lucide-react';
import { KoleksiItem } from '../types/koleksi';
import { SampulKoleksi } from './SampulKoleksi';

interface KoleksiCardProps {
  item: KoleksiItem;
  onSelect: (id: string) => void;
}

export function KoleksiCard({ item, onSelect }: KoleksiCardProps) {
  return (
    <article className="group flex h-full flex-col justify-between rounded-xl border border-[#E4DFD5] bg-white p-5 transition-all duration-150 hover:border-[#14532D]/45 hover:shadow-sm">
      <div>
        {/* Automatic Color-Block Cover with Title Initials + Metadata */}
        <div className="flex items-start gap-4">
          <SampulKoleksi
            judul={item.judul}
            penulis={item.penulis}
            tahun={item.tahun}
            kategori={item.kategori}
            variant="kartu"
          />

          <div className="min-w-0 flex-1">
            {/* Clean unboxed metadata (Zero-Pill Rule) */}
            <div className="mb-1.5 flex items-center gap-1.5 text-xs text-[#525C56]">
              <span className="truncate font-medium text-[#14532D]">
                {item.kategori}
              </span>
              <span aria-hidden="true">·</span>
              <span className="shrink-0 font-mono tabular-nums">
                {item.tahun}
              </span>
            </div>

            {/* Title */}
            <h3 className="font-serif text-base leading-snug font-semibold text-[#1A1F1C] transition-colors group-hover:text-[#14532D]">
              <button
                type="button"
                onClick={() => onSelect(item.id)}
                className="text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
              >
                {item.judul}
              </button>
            </h3>

            {/* Author */}
            <p className="mt-1 truncate text-xs font-medium text-[#3F4843]">
              {item.penulis}
            </p>
          </div>
        </div>

        {/* Abstract snippet */}
        <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-[#525C56]">
          {item.abstrak}
        </p>
      </div>

      {/* Action footer */}
      <div className="mt-5 flex items-center justify-between border-t border-[#EFECE4] pt-3.5">
        <span className="text-xs text-[#66706A]">Arsip Nawala</span>
        <button
          type="button"
          onClick={() => onSelect(item.id)}
          aria-label={`Lihat detail ${item.judul}`}
          className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-[#14532D] whitespace-nowrap transition-colors hover:text-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
        >
          <span>Lihat Detail</span>
          <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </article>
  );
}
