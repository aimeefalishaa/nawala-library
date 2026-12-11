import { useEffect, useMemo, useState } from 'react';
import { BerandaView } from './components/BerandaView';
import { DetailKoleksiView } from './components/DetailKoleksiView';
import { Footer } from './components/Footer';
import { KatalogView } from './components/KatalogView';
import { KelolaKoleksiView } from './components/KelolaKoleksiView';
import { KontakView } from './components/KontakView';
import { HalamanAktif, Navbar } from './components/Navbar';
import { TentangView } from './components/TentangView';
import { useFirebase } from './context/FirebaseContext';
import { KategoriKoleksi } from './types/koleksi';
import {
  filterKoleksi,
  getKategoriRingkasan,
  getKoleksiTerbaru,
} from './utils/katalog';

function parseHashToHalaman(hash: string): HalamanAktif {
  const clean = hash.replace(/^#\/?/, '').toLowerCase();
  if (clean === 'katalog') return 'katalog';
  if (clean === 'tentang') return 'tentang';
  if (clean === 'kontak') return 'kontak';
  if (clean === 'kelola-koleksi' || clean === 'admin') return 'kelola';
  return 'beranda';
}

function halamanToHash(halaman: Exclude<HalamanAktif, 'detail'>): string {
  if (halaman === 'kelola') return '#kelola-koleksi';
  return `#${halaman}`;
}

export default function App() {
  const { koleksi, koleksiLoading, koleksiError, isAdmin } = useFirebase();

  const [halaman, setHalaman] = useState<HalamanAktif>(() =>
    parseHashToHalaman(window.location.hash)
  );
  const [queryKatalog, setQueryKatalog] = useState('');
  const [kategoriFilter, setKategoriFilter] = useState<
    KategoriKoleksi | 'Semua'
  >('Semua');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashToHalaman(window.location.hash);
      setHalaman(next);
      if (next !== 'katalog') {
        setSelectedId(null);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const koleksiTerbaru = useMemo(
    () => getKoleksiTerbaru(koleksi, 4),
    [koleksi]
  );

  const kategoriRingkasan = useMemo(
    () => getKategoriRingkasan(koleksi),
    [koleksi]
  );

  const koleksiTersaring = useMemo(
    () =>
      filterKoleksi(koleksi, {
        query: queryKatalog,
        kategori: kategoriFilter,
      }),
    [koleksi, queryKatalog, kategoriFilter]
  );

  const itemTerpilih = useMemo(
    () => koleksi.find((item) => item.id === selectedId) ?? null,
    [koleksi, selectedId]
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleNavigate = (tujuan: Exclude<HalamanAktif, 'detail'>) => {
    setHalaman(tujuan);
    if (tujuan !== 'katalog') {
      setSelectedId(null);
    }
    const targetHash = halamanToHash(tujuan);
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    scrollToTop();
  };

  const handleSearchFromBeranda = (query: string) => {
    setQueryKatalog(query);
    setKategoriFilter('Semua');
    setSelectedId(null);
    handleNavigate('katalog');
  };

  const handleSelectKategoriFromBeranda = (kategori: KategoriKoleksi) => {
    setKategoriFilter(kategori);
    setQueryKatalog('');
    setSelectedId(null);
    handleNavigate('katalog');
  };

  const handleSelectKoleksi = (id: string) => {
    setSelectedId(id);
    setHalaman('detail');
    scrollToTop();
  };

  const handleResetFilter = () => {
    setQueryKatalog('');
    setKategoriFilter('Semua');
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FBF9F5] text-[#1A1F1C]">
      <Navbar halamanAktif={halaman} onNavigate={handleNavigate} />

      <main className="flex-1">
        {halaman === 'beranda' && (
          <BerandaView
            koleksiTerbaru={koleksiTerbaru}
            kategoriRingkasan={kategoriRingkasan}
            totalKoleksi={koleksi.length}
            loading={koleksiLoading}
            isAdmin={isAdmin}
            onSearchSubmit={handleSearchFromBeranda}
            onSelectKoleksi={handleSelectKoleksi}
            onSelectKategori={handleSelectKategoriFromBeranda}
            onLihatSemuaKatalog={() => handleNavigate('katalog')}
            onBukaKelola={() => handleNavigate('kelola')}
          />
        )}

        {halaman === 'katalog' && (
          <KatalogView
            koleksiTersaring={koleksiTersaring}
            totalKoleksi={koleksi.length}
            loading={koleksiLoading}
            error={koleksiError}
            isAdmin={isAdmin}
            query={queryKatalog}
            kategoriAktif={kategoriFilter}
            onQueryChange={setQueryKatalog}
            onKategoriChange={setKategoriFilter}
            onResetFilter={handleResetFilter}
            onSelectKoleksi={handleSelectKoleksi}
            onBukaKelola={() => handleNavigate('kelola')}
          />
        )}

        {halaman === 'detail' && itemTerpilih && (
          <DetailKoleksiView
            item={itemTerpilih}
            onBack={() => handleNavigate('katalog')}
          />
        )}

        {halaman === 'detail' && !itemTerpilih && (
          <div className="mx-auto max-w-2xl px-4 py-16 text-center">
            <h1 className="font-serif text-2xl font-semibold text-[#1A1F1C]">
              Koleksi tidak ditemukan
            </h1>
            <p className="mt-2 text-sm text-[#525C56]">
              Dokumen yang Anda pilih mungkin telah dihapus oleh admin.
            </p>
            <button
              type="button"
              onClick={() => handleNavigate('katalog')}
              className="mt-6 inline-flex min-h-[42px] items-center rounded-lg bg-[#14532D] px-5 py-2 text-sm font-semibold text-white"
            >
              Kembali ke Katalog
            </button>
          </div>
        )}

        {halaman === 'tentang' && <TentangView />}

        {halaman === 'kontak' && <KontakView />}

        {halaman === 'kelola' && (
          <KelolaKoleksiView
            onKembaliKeKatalog={() => handleNavigate('katalog')}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
