import { RotateCcw, Search, X } from 'lucide-react';
import { KategoriKoleksi, KoleksiItem } from '../types/koleksi';
import { SEMUA_KATEGORI } from '../utils/katalog';
import { KoleksiCard } from './KoleksiCard';

interface KatalogViewProps {
  koleksiTersaring: KoleksiItem[];
  totalKoleksi: number;
  loading: boolean;
  error: string | null;
  isAdmin: boolean;
  query: string;
  kategoriAktif: KategoriKoleksi | 'Semua';
  onQueryChange: (value: string) => void;
  onKategoriChange: (kategori: KategoriKoleksi | 'Semua') => void;
  onResetFilter: () => void;
  onSelectKoleksi: (id: string) => void;
  onBukaKelola: () => void;
}

const PILIHAN_TAB: (KategoriKoleksi | 'Semua')[] = [
  'Semua',
  ...SEMUA_KATEGORI,
];

export function KatalogView({
  koleksiTersaring,
  totalKoleksi,
  loading,
  error,
  isAdmin,
  query,
  kategoriAktif,
  onQueryChange,
  onKategoriChange,
  onResetFilter,
  onSelectKoleksi,
  onBukaKelola,
}: KatalogViewProps) {
  const adaFilterAktif = query.trim() !== '' || kategoriAktif !== 'Semua';

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      {/* Header Halaman */}
      <div className="border-b border-[#E4DFD5] pb-6">
        <p className="text-xs font-semibold tracking-widest text-[#14532D] uppercase">
          Direktori Arsip Terbuka
        </p>
        <div className="mt-1.5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <h1 className="font-serif text-3xl font-semibold text-[#1A1F1C] sm:text-4xl">
            Katalog Koleksi
          </h1>
          <p className="text-sm text-[#525C56] tabular-nums">
            {loading ? (
              'Memuat koleksi...'
            ) : (
              <>
                Menampilkan{' '}
                <strong className="font-semibold text-[#1A1F1C]">
                  {koleksiTersaring.length}
                </strong>{' '}
                dari {totalKoleksi} koleksi
              </>
            )}
          </p>
        </div>
      </div>

      {/* Toolbar Pencarian & Filter Kategori */}
      <div className="mt-6 space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <label htmlFor="katalog-search-input" className="sr-only">
              Cari koleksi berdasarkan judul atau penulis
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#525C56]"
              aria-hidden="true"
            />
            <input
              id="katalog-search-input"
              type="search"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder="Cari berdasarkan judul, penulis, atau abstrak..."
              className="min-h-[44px] w-full rounded-lg border border-[#D4CEC2] bg-white py-2.5 pr-10 pl-10 text-sm text-[#1A1F1C] placeholder:text-[#78827C] focus:border-[#14532D] focus:ring-2 focus:ring-[#14532D]/20 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => onQueryChange('')}
                aria-label="Hapus kata kunci pencarian"
                className="absolute top-1/2 right-2.5 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-[#525C56] hover:bg-[#F2EFE8] hover:text-[#1A1F1C]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {adaFilterAktif && (
            <button
              type="button"
              onClick={onResetFilter}
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-lg border border-[#D4CEC2] bg-white px-4 py-2 text-sm font-medium text-[#333B36] whitespace-nowrap transition-colors hover:border-[#14532D] hover:text-[#14532D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Atur Ulang</span>
            </button>
          )}
        </div>

        {/* Interactive Category Tabs */}
        <div
          role="group"
          aria-label="Filter kategori koleksi"
          className="flex flex-wrap items-center gap-2"
        >
          {PILIHAN_TAB.map((kat) => {
            const aktif = kategoriAktif === kat;
            return (
              <button
                key={kat}
                type="button"
                aria-pressed={aktif}
                onClick={() => onKategoriChange(kat)}
                className={`min-h-[40px] shrink-0 rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] ${
                  aktif
                    ? 'bg-[#14532D] text-white'
                    : 'border border-[#E4DFD5] bg-white text-[#3F4843] hover:border-[#14532D]/50 hover:text-[#14532D]'
                }`}
              >
                {kat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Daftar Kartu Koleksi / Status */}
      {error ? (
        <div
          role="alert"
          className="mt-10 rounded-xl border border-[#9A3412]/30 bg-white px-6 py-10 text-center"
        >
          <p className="font-serif text-xl font-semibold text-[#9A3412]">
            Gagal Memuat Koleksi
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#525C56]">
            {error}
          </p>
        </div>
      ) : loading ? (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2, 3, 4, 5].map((slot) => (
            <div
              key={slot}
              className="h-64 animate-pulse rounded-xl border border-[#E4DFD5] bg-white p-5"
            >
              <div className="h-9 rounded-lg bg-[#EAE6DC]" />
              <div className="mt-4 h-4 w-24 rounded bg-[#EAE6DC]" />
              <div className="mt-3 h-5 w-4/5 rounded bg-[#EAE6DC]" />
              <div className="mt-2 h-4 w-1/2 rounded bg-[#EAE6DC]" />
              <div className="mt-4 h-12 rounded bg-[#F3F0E8]" />
            </div>
          ))}
        </div>
      ) : koleksiTersaring.length > 0 ? (
        <div
          data-testid="katalog-grid"
          className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {koleksiTersaring.map((item) => (
            <KoleksiCard
              key={item.id}
              item={item}
              onSelect={onSelectKoleksi}
            />
          ))}
        </div>
      ) : totalKoleksi === 0 ? (
        <div className="mt-10 rounded-xl border border-[#E4DFD5] bg-white px-6 py-14 text-center">
          <p className="font-serif text-xl font-semibold text-[#1A1F1C]">
            Belum ada koleksi di database
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#525C56]">
            Koleksi perpustakaan di Firestore masih kosong. Admin dapat
            menambahkan buku, skripsi, jurnal, atau laporan penelitian melalui
            halaman Kelola Koleksi.
          </p>
          {isAdmin && (
            <button
              type="button"
              onClick={onBukaKelola}
              className="mt-6 inline-flex min-h-[44px] items-center rounded-lg bg-[#14532D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#166534]"
            >
              Buka Kelola Koleksi
            </button>
          )}
        </div>
      ) : (
        <div className="mt-10 rounded-xl border border-[#E4DFD5] bg-white px-6 py-14 text-center">
          <p className="font-serif text-xl font-semibold text-[#1A1F1C]">
            Koleksi tidak ditemukan
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#525C56]">
            Tidak ada dokumen yang cocok dengan pencarian{' '}
            {query ? `"${query}"` : 'yang dipilih'} pada kategori{' '}
            <span className="font-medium text-[#1A1F1C]">{kategoriAktif}</span>.
          </p>
          <button
            type="button"
            onClick={onResetFilter}
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#14532D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Tampilkan Semua Koleksi</span>
          </button>
        </div>
      )}
    </div>
  );
}
