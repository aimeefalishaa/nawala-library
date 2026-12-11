import { ArrowRight, BookOpen, Search } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { KategoriKoleksi, KoleksiItem } from '../types/koleksi';
import { KategoriRingkasan } from '../utils/katalog';
import { KoleksiCard } from './KoleksiCard';

interface BerandaViewProps {
  koleksiTerbaru: KoleksiItem[];
  kategoriRingkasan: KategoriRingkasan[];
  totalKoleksi: number;
  loading: boolean;
  isAdmin: boolean;
  onSearchSubmit: (query: string) => void;
  onSelectKoleksi: (id: string) => void;
  onSelectKategori: (kategori: KategoriKoleksi) => void;
  onLihatSemuaKatalog: () => void;
  onBukaKelola: () => void;
}

export function BerandaView({
  koleksiTerbaru,
  kategoriRingkasan,
  totalKoleksi,
  loading,
  isAdmin,
  onSearchSubmit,
  onSelectKoleksi,
  onSelectKategori,
  onLihatSemuaKatalog,
  onBukaKelola,
}: BerandaViewProps) {
  const [kataPencarian, setKataPencarian] = useState('');
  const [imgGagal, setImgGagal] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSearchSubmit(kataPencarian.trim());
  };

  return (
    <div>
      {/* Hero Section with Large Search Bar */}
      <section className="border-b border-[#E4DFD5] bg-[#F5F1E8]/60">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
            {/* Left Column: Editorial Headline + Large Search Bar */}
            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-xs font-semibold tracking-widest text-[#14532D] uppercase">
                Perpustakaan Digital Nusantara ·{' '}
                {loading ? 'Memuat Koleksi' : `${totalKoleksi} Koleksi`}
              </p>

              <h1 className="mt-3 font-serif text-4xl leading-[1.12] font-semibold tracking-tight text-[#1A1F1C] sm:text-5xl">
                Jelajahi khazanah buku, riset, dan karya ilmiah Indonesia.
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4B554F] sm:text-lg">
                Nawala Library menghimpun buku rujukan, skripsi mahasiswa,
                jurnal ilmiah, dan laporan penelitian pilihan agar mudah
                dibaca serta diunduh oleh siapa saja.
              </p>

              {/* Prominent Large Search Bar */}
              <form
                onSubmit={handleSubmit}
                role="search"
                aria-label="Pencarian koleksi perpustakaan"
                className="mt-8"
              >
                <label
                  htmlFor="beranda-search-input"
                  className="mb-2 block text-xs font-medium text-[#525C56]"
                >
                  Cari berdasarkan judul, nama penulis, atau topik penelitian
                </label>
                <div className="flex flex-col gap-2.5 rounded-xl border border-[#D4CEC2] bg-white p-2 shadow-sm transition-shadow focus-within:border-[#14532D] focus-within:ring-2 focus-within:ring-[#14532D]/20 sm:flex-row sm:items-center">
                  <div className="flex min-w-0 flex-1 items-center gap-3 px-2.5">
                    <Search
                      className="h-5 w-5 shrink-0 text-[#525C56]"
                      aria-hidden="true"
                    />
                    <input
                      id="beranda-search-input"
                      type="search"
                      value={kataPencarian}
                      onChange={(e) => setKataPencarian(e.target.value)}
                      placeholder="Cari judul, penulis, atau topik..."
                      className="min-h-[44px] w-full bg-transparent text-base text-[#1A1F1C] placeholder:text-[#78827C] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="min-h-[44px] shrink-0 rounded-lg bg-[#14532D] px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
                  >
                    Cari Koleksi
                  </button>
                </div>
              </form>

              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#525C56]">
                <span>Pencarian cepat:</span>
                <button
                  type="button"
                  onClick={() => onSearchSubmit('Nusantara')}
                  className="font-medium text-[#14532D] underline decoration-[#14532D]/35 underline-offset-4 hover:decoration-[#14532D]"
                >
                  Nusantara
                </button>
                <button
                  type="button"
                  onClick={() => onSearchSubmit('Batik')}
                  className="font-medium text-[#14532D] underline decoration-[#14532D]/35 underline-offset-4 hover:decoration-[#14532D]"
                >
                  Batik Pekalongan
                </button>
                <button
                  type="button"
                  onClick={() => onSearchSubmit('Ketahanan Pangan')}
                  className="font-medium text-[#14532D] underline decoration-[#14532D]/35 underline-offset-4 hover:decoration-[#14532D]"
                >
                  Ketahanan Pangan
                </button>
              </div>
            </div>

            {/* Right Column: Editorial Library Photograph */}
            <div className="lg:col-span-5">
              <figure className="h-full overflow-hidden rounded-xl border border-[#DFD9CD] bg-[#E8E3D9]">
                {!imgGagal ? (
                  <img
                    src="/src/assets/images/nawala_reading_room_1795660258820.jpg"
                    alt="Ruang baca Nawala Library dengan rak buku kayu jati dan lampu baca hijau tua"
                    referrerPolicy="no-referrer"
                    onError={() => setImgGagal(true)}
                    className="aspect-[16/10] w-full object-cover lg:aspect-auto lg:h-full"
                  />
                ) : (
                  <div className="flex aspect-[16/10] w-full flex-col items-center justify-center bg-[#14532D] p-8 text-center text-[#FBF9F5] lg:h-full">
                    <BookOpen className="mb-3 h-10 w-10 opacity-85" />
                    <p className="font-serif text-lg font-medium">
                      Ruang Baca Nawala Library
                    </p>
                    <p className="mt-1 text-xs opacity-80">
                      Arsip Pengetahuan Nusantara
                    </p>
                  </div>
                )}
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Koleksi Terbaru */}
      <section className="mx-auto max-w-6xl px-4 pt-14 sm:px-6 lg:px-8 lg:pt-16">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E4DFD5] pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-widest text-[#14532D] uppercase">
              Pembaruan Arsip
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-[#1A1F1C] sm:text-3xl">
              Koleksi Terbaru
            </h2>
          </div>

          <button
            type="button"
            onClick={onLihatSemuaKatalog}
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#14532D] whitespace-nowrap transition-colors hover:text-[#166534] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14532D]"
          >
            <span>Lihat Semua Katalog</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {loading ? (
          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[0, 1, 2, 3].map((slot) => (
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
        ) : koleksiTerbaru.length > 0 ? (
          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {koleksiTerbaru.map((item) => (
              <KoleksiCard
                key={item.id}
                item={item}
                onSelect={onSelectKoleksi}
              />
            ))}
          </div>
        ) : (
          <div className="mt-7 rounded-xl border border-[#E4DFD5] bg-white px-6 py-10 text-center">
            <p className="font-serif text-lg font-semibold text-[#1A1F1C]">
              Belum ada koleksi tersimpan di Firestore
            </p>
            <p className="mx-auto mt-1.5 max-w-md text-sm text-[#525C56]">
              Koleksi yang ditambahkan oleh admin melalui halaman Kelola Koleksi
              akan langsung tampil di sini.
            </p>
            {isAdmin && (
              <button
                type="button"
                onClick={onBukaKelola}
                className="mt-5 inline-flex min-h-[42px] items-center rounded-lg bg-[#14532D] px-5 py-2 text-sm font-semibold text-white hover:bg-[#166534]"
              >
                Tambah Koleksi Sekarang
              </button>
            )}
          </div>
        )}
      </section>

      {/* Section: Kategori */}
      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 lg:px-8 lg:pt-20">
        <div className="border-b border-[#E4DFD5] pb-5">
          <p className="text-xs font-semibold tracking-widest text-[#14532D] uppercase">
            Klasifikasi Koleksi
          </p>
          <h2 className="mt-1 font-serif text-2xl font-semibold text-[#1A1F1C] sm:text-3xl">
            Kategori
          </h2>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {kategoriRingkasan.map((kat, index) => (
            <button
              key={kat.kategori}
              type="button"
              onClick={() => onSelectKategori(kat.kategori)}
              className="group flex h-full flex-col justify-between rounded-xl border border-[#E4DFD5] bg-white p-6 text-left transition-all duration-150 hover:border-[#14532D] hover:bg-[#F5F8F6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-[#525C56]">
                  <span className="font-mono font-medium tabular-nums">
                    0{index + 1}.
                  </span>
                  <span className="font-mono tabular-nums">
                    {kat.jumlah} koleksi
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-xl font-semibold text-[#1A1F1C] transition-colors group-hover:text-[#14532D]">
                  {kat.kategori}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#525C56]">
                  {kat.deskripsi}
                </p>
              </div>

              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#14532D]">
                <span>Telusuri {kat.kategori}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
