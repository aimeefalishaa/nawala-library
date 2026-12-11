import { KategoriKoleksi } from '../types/koleksi';
import { getInisialJudul, getWarnaSampul } from '../utils/katalog';

interface SampulKoleksiProps {
  judul: string;
  penulis: string;
  tahun: number;
  kategori: KategoriKoleksi;
  variant?: 'kartu' | 'detail';
}

export function SampulKoleksi({
  judul,
  penulis,
  tahun,
  kategori,
  variant = 'kartu',
}: SampulKoleksiProps) {
  const inisial = getInisialJudul(judul);
  const warna = getWarnaSampul(judul, kategori);

  if (variant === 'detail') {
    return (
      <div
        className="relative overflow-hidden rounded-xl border border-[#DFD9CD] p-6 shadow-sm"
        style={{ backgroundColor: warna.bg, color: warna.text }}
      >
        {/* Book spine crease */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-3.5"
          style={{ backgroundColor: warna.spine }}
        />

        <div className="pl-3">
          <div
            className="flex items-center justify-between border-b pb-3 text-xs tracking-widest uppercase"
            style={{ borderColor: 'rgba(255,255,255,0.2)', color: warna.accent }}
          >
            <span>{kategori}</span>
            <span className="font-mono tabular-nums">{tahun}</span>
          </div>

          <div className="my-8 flex items-center justify-center">
            <div
              className="flex h-28 w-28 items-center justify-center rounded-lg border"
              style={{
                borderColor: 'rgba(255,255,255,0.28)',
                backgroundColor: warna.spine,
              }}
            >
              <span className="font-serif text-5xl font-semibold tracking-tight">
                {inisial}
              </span>
            </div>
          </div>

          <p className="font-serif text-lg leading-snug font-medium">
            {judul}
          </p>
          <p className="mt-2 text-xs" style={{ color: warna.accent }}>
            {penulis}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative flex h-24 w-18 shrink-0 flex-col justify-between overflow-hidden rounded-lg p-2.5 select-none"
      style={{ backgroundColor: warna.bg, color: warna.text }}
      aria-hidden="true"
    >
      <div
        className="absolute inset-y-0 left-0 w-2"
        style={{ backgroundColor: warna.spine }}
      />
      <div className="pl-1.5">
        <span
          className="block font-mono text-[9px] tracking-wider uppercase"
          style={{ color: warna.accent }}
        >
          {tahun}
        </span>
      </div>
      <div className="flex flex-1 items-center justify-center pl-1.5">
        <span className="font-serif text-2xl font-semibold tracking-tight">
          {inisial}
        </span>
      </div>
      <div className="pl-1.5">
        <span
          className="block truncate text-[8px] font-medium tracking-widest uppercase"
          style={{ color: warna.accent }}
        >
          {kategori === 'Laporan Penelitian' ? 'Laporan' : kategori}
        </span>
      </div>
    </div>
  );
}
