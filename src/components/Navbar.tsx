import { LogIn, LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useFirebase } from '../context/FirebaseContext';

export type HalamanAktif =
  | 'beranda'
  | 'katalog'
  | 'detail'
  | 'tentang'
  | 'kontak'
  | 'daftar-anggota'
  | 'profil'
  | 'kelola'
  | 'kelola-anggota';

interface NavbarProps {
  halamanAktif: HalamanAktif;
  onNavigate: (halaman: Exclude<HalamanAktif, 'detail'>) => void;
}

const MENU_UMUM: { id: Exclude<HalamanAktif, 'detail'>; label: string }[] = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'katalog', label: 'Katalog' },
  { id: 'tentang', label: 'Tentang' },
  { id: 'kontak', label: 'Kontak' },
];

export function Navbar({ halamanAktif, onNavigate }: NavbarProps) {
  const [menuTerbuka, setMenuTerbuka] = useState(false);
  const {
    user,
    authReady,
    authLoading,
    authError,
    isAdmin,
    memberProfile,
    memberChecked,
    loginDenganGoogle,
    logout,
    clearAuthError,
  } = useFirebase();

  const menuItems: { id: Exclude<HalamanAktif, 'detail'>; label: string }[] = [
    ...MENU_UMUM,
  ];

  if (user && !isAdmin && memberChecked) {
    if (memberProfile) {
      menuItems.push({ id: 'profil', label: 'Profil Saya' });
    } else {
      menuItems.push({ id: 'daftar-anggota', label: 'Daftar Anggota' });
    }
  }

  if (isAdmin) {
    menuItems.push(
      { id: 'kelola', label: 'Kelola Koleksi' },
      { id: 'kelola-anggota', label: 'Kelola Anggota' }
    );
  }

  const handleNav = (id: Exclude<HalamanAktif, 'detail'>) => {
    setMenuTerbuka(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E4DFD5] bg-[#FBF9F5]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('beranda')}
          className="flex shrink-0 items-center gap-2.5 text-left whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14532D]"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect width="28" height="28" rx="6" fill="#14532D" />
            <path
              d="M7.5 8.5C9.8 8.5 12.2 9.2 14 10.6C15.8 9.2 18.2 8.5 20.5 8.5V19.5C18.2 19.5 15.8 20.2 14 21.4C12.2 20.2 9.8 19.5 7.5 19.5V8.5Z"
              stroke="#FBF9F5"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path d="M14 10.6V21.2" stroke="#FBF9F5" strokeWidth="1.5" />
          </svg>
          <span className="font-serif text-xl font-semibold tracking-tight text-[#1A1F1C]">
            Nawala Library
          </span>
        </button>

        {/* Zone 2: Navigation Links (Desktop) */}
        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-5 md:flex"
        >
          {menuItems.map((item) => {
            const aktif =
              halamanAktif === item.id ||
              (item.id === 'katalog' && halamanAktif === 'detail');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                aria-current={aktif ? 'page' : undefined}
                className={`relative shrink-0 py-1.5 text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14532D] ${
                  aktif
                    ? 'text-[#14532D]'
                    : 'text-[#4B554F] hover:text-[#1A1F1C]'
                }`}
              >
                {item.label}
                {aktif && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#14532D]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Login / Logout Primary Action + Mobile Drawer Toggle */}
        <div className="flex shrink-0 items-center gap-3">
          {!authReady ? (
            <span className="hidden text-xs text-[#525C56] md:inline">
              Memuat...
            </span>
          ) : user ? (
            <div className="hidden items-center gap-3 md:flex">
              <span
                title={user.email ?? undefined}
                className="max-w-[150px] truncate text-xs font-medium text-[#525C56]"
              >
                {user.email}
              </span>
              <button
                type="button"
                disabled={authLoading}
                onClick={() => void logout()}
                aria-label={`Keluar dari akun ${user.email ?? ''}`}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#D4CEC2] bg-white px-3.5 py-2 text-sm font-medium text-[#1A1F1C] whitespace-nowrap transition-colors hover:border-[#14532D] hover:text-[#14532D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] disabled:opacity-60"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                <span>Keluar</span>
              </button>
            </div>
          ) : (
            <button
              type="button"
              disabled={authLoading}
              onClick={() => void loginDenganGoogle()}
              className="hidden shrink-0 items-center gap-2 rounded-lg bg-[#14532D] px-4 py-2 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] disabled:opacity-60 md:inline-flex"
            >
              <LogIn className="h-4 w-4" aria-hidden="true" />
              <span>{authLoading ? 'Memproses...' : 'Masuk Google'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMenuTerbuka((prev) => !prev)}
            aria-expanded={menuTerbuka}
            aria-label={menuTerbuka ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#DCD6CA] bg-white text-[#1A1F1C] transition-colors hover:bg-[#F2EFE8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] md:hidden"
          >
            {menuTerbuka ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Inline Auth Feedback Banner */}
      {authError && (
        <div
          role="alert"
          className="border-t border-[#9A3412]/20 bg-[#FEF2F2] px-4 py-2 text-xs text-[#9A3412]"
        >
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 sm:px-2">
            <span>{authError}</span>
            <button
              type="button"
              onClick={clearAuthError}
              aria-label="Tutup pesan autentikasi"
              className="rounded p-1 hover:bg-[#9A3412]/10"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {menuTerbuka && (
        <nav
          aria-label="Navigasi seluler"
          className="border-t border-[#E4DFD5] bg-[#FBF9F5] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {menuItems.map((item) => {
              const aktif =
                halamanAktif === item.id ||
                (item.id === 'katalog' && halamanAktif === 'detail');
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  aria-current={aktif ? 'page' : undefined}
                  className={`flex min-h-[44px] w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${
                    aktif
                      ? 'bg-[#E9F2EC] text-[#14532D]'
                      : 'text-[#333B36] hover:bg-[#F2EFE8]'
                  }`}
                >
                  <span>{item.label}</span>
                  {aktif && (
                    <span className="text-xs font-medium text-[#14532D]">
                      Aktif
                    </span>
                  )}
                </button>
              );
            })}

            <div className="mt-2 border-t border-[#E4DFD5] pt-3">
              {user ? (
                <div className="flex items-center justify-between gap-3 px-1">
                  <span className="truncate text-xs text-[#525C56]">
                    {user.email}
                  </span>
                  <button
                    type="button"
                    disabled={authLoading}
                    onClick={() => {
                      setMenuTerbuka(false);
                      void logout();
                    }}
                    className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg border border-[#D4CEC2] bg-white px-3.5 py-2 text-xs font-semibold text-[#1A1F1C]"
                  >
                    <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Keluar</span>
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  disabled={authLoading}
                  onClick={() => {
                    setMenuTerbuka(false);
                    void loginDenganGoogle();
                  }}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#14532D] px-4 py-2.5 text-sm font-semibold text-white"
                >
                  <LogIn className="h-4 w-4" aria-hidden="true" />
                  <span>Masuk dengan Google</span>
                </button>
              )}
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
