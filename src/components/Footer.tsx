import { HalamanAktif } from './Navbar';

interface FooterProps {
  onNavigate: (halaman: Exclude<HalamanAktif, 'detail'>) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="mt-20 border-t border-[#14532D]/20 bg-[#103B23] text-[#FBF9F5]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
          <div className="md:col-span-5">
            <span className="font-serif text-xl font-semibold tracking-tight text-white">
              Nawala Library
            </span>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#D8E5DC]">
              Perpustakaan digital terbuka yang menghimpun buku, skripsi,
              jurnal ilmiah, dan laporan penelitian untuk mendukung literasi dan
              riset Nusantara.
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-sans text-xs font-semibold tracking-widest text-[#A7C4B2] uppercase">
              Navigasi
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('beranda')}
                  className="text-[#E7F0EA] transition-colors hover:text-white"
                >
                  Beranda
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('katalog')}
                  className="text-[#E7F0EA] transition-colors hover:text-white"
                >
                  Katalog Koleksi
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('tentang')}
                  className="text-[#E7F0EA] transition-colors hover:text-white"
                >
                  Tentang Kami
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('kontak')}
                  className="text-[#E7F0EA] transition-colors hover:text-white"
                >
                  Kontak & Layanan
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-sans text-xs font-semibold tracking-widest text-[#A7C4B2] uppercase">
              Alamat & Surel
            </h2>
            <address className="mt-3 space-y-1.5 text-sm not-italic text-[#E7F0EA]">
              <p>Jl. Cikini Raya No. 74, Menteng</p>
              <p>Jakarta Pusat 10330, Indonesia</p>
              <p className="pt-1">
                <a
                  href="mailto:halo@nawalalibrary.id"
                  className="underline decoration-[#A7C4B2]/60 underline-offset-4 hover:text-white"
                >
                  halo@nawalalibrary.id
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-6 text-xs text-[#B9D1C2] sm:flex-row sm:items-center">
          <p>© 2026 Nawala Library. Seluruh hak cipta dilindungi.</p>
          <p>Akses Koleksi Digital · Bahasa Indonesia</p>
        </div>
      </div>
    </footer>
  );
}
