import {
  Ban,
  Check,
  CheckCircle2,
  LogIn,
  Search,
  ShieldAlert,
  Users,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { useFirebase } from '../context/FirebaseContext';
import { StatusAnggota } from '../types/keanggotaan';
import {
  filterAnggota,
  formatTanggalKeanggotaan,
  getRingkasanStatusAnggota,
  SEMUA_STATUS_ANGGOTA,
  STATUS_ANGGOTA_META,
} from '../utils/keanggotaan';
import { StatusAnggotaBadge } from './StatusAnggotaBadge';

interface KelolaAnggotaViewProps {
  onKembaliKeKatalog: () => void;
}

export function KelolaAnggotaView({
  onKembaliKeKatalog,
}: KelolaAnggotaViewProps) {
  const {
    user,
    authReady,
    authLoading,
    isAdmin,
    adminChecked,
    membersList,
    membersLoading,
    membersError,
    loginDenganGoogle,
    logout,
    ubahStatusAnggota,
  } = useFirebase();

  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusAnggota | 'Semua'>(
    'Semua'
  );
  const [updatingUid, setUpdatingUid] = useState<string | null>(null);
  const [pesanSukses, setPesanSukses] = useState<string | null>(null);
  const [pesanError, setPesanError] = useState<string | null>(null);

  const ringkasan = useMemo(
    () => getRingkasanStatusAnggota(membersList),
    [membersList]
  );

  const anggotaTersaring = useMemo(
    () =>
      filterAnggota(membersList, {
        query,
        status: statusFilter,
      }),
    [membersList, query, statusFilter]
  );

  if (!authReady || (user && !adminChecked)) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <p className="text-sm text-[#525C56]">
          Memeriksa status masuk dan hak akses admin...
        </p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-14 sm:px-6">
        <div className="rounded-xl border border-[#E4DFD5] bg-white p-8 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#E9F2EC] text-[#14532D]">
            <ShieldAlert className="h-6 w-6" aria-hidden="true" />
          </div>
          <p className="mt-4 text-xs font-semibold tracking-widest text-[#14532D] uppercase">
            Akses Terbatas
          </p>
          <h1 className="mt-2 font-serif text-2xl font-semibold text-[#1A1F1C] sm:text-3xl">
            Halaman Khusus Admin
          </h1>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#525C56]">
            Halaman <strong>Kelola Anggota</strong> hanya dapat diakses oleh
            admin yang terdaftar di koleksi <code>admins</code> Firestore.
            Silakan masuk terlebih dahulu menggunakan akun Google admin Anda.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              disabled={authLoading}
              onClick={() => void loginDenganGoogle()}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#14532D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#166534] disabled:opacity-60"
            >
              <LogIn className="h-4 w-4" aria-hidden="true" />
              <span>Masuk dengan Google</span>
            </button>
            <button
              type="button"
              onClick={onKembaliKeKatalog}
              className="inline-flex min-h-[44px] items-center rounded-lg border border-[#D4CEC2] bg-white px-5 py-2.5 text-sm font-medium text-[#333B36] hover:border-[#14532D] hover:text-[#14532D]"
            >
              Kembali ke Katalog
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-14 sm:px-6">
        <div
          role="alert"
          className="rounded-xl border border-[#9A3412]/30 bg-white p-8 text-center"
        >
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#FEF2F2] text-[#9A3412]">
            <ShieldAlert className="h-6 w-6" aria-hidden="true" />
          </div>
          <p className="mt-4 text-xs font-semibold tracking-widest text-[#9A3412] uppercase">
            Akses Ditolak
          </p>
          <h1 className="mt-2 font-serif text-2xl font-semibold text-[#1A1F1C] sm:text-3xl">
            Akun Anda Tidak Memiliki Izin Admin
          </h1>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#525C56]">
            Anda masuk sebagai pengguna biasa (
            <strong className="text-[#1A1F1C]">{user.email}</strong>). Hanya
            admin yang terdaftar di koleksi <code>admins</code> Firestore yang
            boleh membaca seluruh daftar anggota dan mengubah status
            keanggotaan.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onKembaliKeKatalog}
              className="inline-flex min-h-[44px] items-center rounded-lg bg-[#14532D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#166534]"
            >
              Kembali ke Katalog
            </button>
            <button
              type="button"
              onClick={() => void logout()}
              className="inline-flex min-h-[44px] items-center rounded-lg border border-[#D4CEC2] bg-white px-5 py-2.5 text-sm font-medium text-[#333B36] hover:border-[#14532D]"
            >
              Keluar dari Akun Ini
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleUbahStatus = async (
    uid: string,
    nama: string,
    statusBaru: StatusAnggota
  ) => {
    setUpdatingUid(uid);
    setPesanSukses(null);
    setPesanError(null);
    try {
      await ubahStatusAnggota(uid, statusBaru);
      setPesanSukses(
        `Status keanggotaan ${nama} berhasil diubah menjadi ${STATUS_ANGGOTA_META[statusBaru].label}.`
      );
    } catch (err) {
      setPesanError(
        err instanceof Error
          ? err.message
          : 'Gagal memperbarui status keanggotaan.'
      );
    } finally {
      setUpdatingUid(null);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      {/* Page Header */}
      <div className="border-b border-[#E4DFD5] pb-6">
        <p className="text-xs font-semibold tracking-widest text-[#14532D] uppercase">
          Panel Administrasi Keanggotaan
        </p>
        <div className="mt-1.5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1 className="font-serif text-3xl font-semibold text-[#1A1F1C] sm:text-4xl">
              Kelola Anggota
            </h1>
            <p className="mt-1 text-sm text-[#525C56]">
              Verifikasi pendaftaran anggota baru dan kelola status keanggotaan
              perpustakaan.
            </p>
          </div>
          <div className="font-mono text-xs text-[#525C56] tabular-nums">
            {ringkasan.semua} total anggota
          </div>
        </div>
      </div>

      {/* Ringkasan Status */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-[#E4DFD5] bg-white p-4">
          <p className="text-xs text-[#525C56]">Menunggu Verifikasi</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-[#78350F] tabular-nums">
            {ringkasan.menunggu}
          </p>
        </div>
        <div className="rounded-xl border border-[#E4DFD5] bg-white p-4">
          <p className="text-xs text-[#525C56]">Anggota Aktif</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-[#14532D] tabular-nums">
            {ringkasan.aktif}
          </p>
        </div>
        <div className="rounded-xl border border-[#E4DFD5] bg-white p-4">
          <p className="text-xs text-[#525C56]">Ditolak</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-[#9A3412] tabular-nums">
            {ringkasan.ditolak}
          </p>
        </div>
        <div className="rounded-xl border border-[#E4DFD5] bg-white p-4">
          <p className="text-xs text-[#525C56]">Dinonaktifkan</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-[#4B554F] tabular-nums">
            {ringkasan.dinonaktifkan}
          </p>
        </div>
      </div>

      {/* Feedback Alerts */}
      {pesanSukses && (
        <div
          role="status"
          className="mt-6 flex items-center justify-between gap-3 rounded-lg bg-[#E9F2EC] px-4 py-3 text-sm text-[#14532D]"
        >
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{pesanSukses}</span>
          </div>
          <button
            type="button"
            onClick={() => setPesanSukses(null)}
            aria-label="Tutup pesan sukses"
            className="rounded p-1 hover:bg-[#14532D]/10"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {(pesanError || membersError) && (
        <div
          role="alert"
          className="mt-6 flex items-center justify-between gap-3 rounded-lg border border-[#9A3412]/30 bg-[#FEF2F2] px-4 py-3 text-sm text-[#9A3412]"
        >
          <span>{pesanError ?? membersError}</span>
          {pesanError && (
            <button
              type="button"
              onClick={() => setPesanError(null)}
              aria-label="Tutup pesan galat"
              className="rounded p-1 hover:bg-[#9A3412]/10"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      )}

      {/* Search & Status Filter Toolbar */}
      <div className="mt-6 flex flex-col justify-between gap-4 rounded-xl border border-[#E4DFD5] bg-white p-4 sm:p-5 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#647069]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari nama, NIM/NIK, email, telepon, atau instansi..."
            aria-label="Cari anggota"
            className="min-h-[42px] w-full rounded-lg border border-[#D4CEC2] bg-[#FBF9F5]/60 py-2 pr-4 pl-10 text-sm text-[#1A1F1C] placeholder:text-[#6B7570] focus:border-[#14532D] focus:bg-white focus:ring-2 focus:ring-[#14532D]/20 focus:outline-none"
          />
        </div>

        <div
          role="group"
          aria-label="Filter status anggota"
          className="flex flex-wrap items-center gap-1.5 rounded-lg bg-[#F2EFE8] p-1"
        >
          {(['Semua', ...SEMUA_STATUS_ANGGOTA] as const).map((statusOption) => {
            const aktif = statusFilter === statusOption;
            const label =
              statusOption === 'Semua'
                ? 'Semua'
                : statusOption === 'menunggu'
                  ? 'Menunggu'
                  : STATUS_ANGGOTA_META[statusOption].label;
            return (
              <button
                key={statusOption}
                type="button"
                onClick={() => setStatusFilter(statusOption)}
                aria-pressed={aktif}
                className={`min-h-[34px] rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  aktif
                    ? 'bg-white text-[#14532D] shadow-xs'
                    : 'text-[#525C56] hover:text-[#1A1F1C]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Table / Empty / Loading */}
      <section
        aria-label="Daftar anggota terdaftar"
        className="mt-6 overflow-hidden rounded-xl border border-[#E4DFD5] bg-white"
      >
        {membersLoading ? (
          <p className="px-6 py-12 text-center text-sm text-[#525C56]">
            Memuat daftar anggota dari Firestore...
          </p>
        ) : anggotaTersaring.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <Users
              className="mx-auto h-8 w-8 text-[#96A09A]"
              aria-hidden="true"
            />
            <p className="mt-3 font-serif text-lg font-semibold text-[#1A1F1C]">
              {membersList.length === 0
                ? 'Belum ada anggota yang mendaftar'
                : 'Tidak ada anggota yang sesuai filter'}
            </p>
            <p className="mt-1 text-sm text-[#525C56]">
              {membersList.length === 0
                ? 'Pengunjung yang masuk dengan Google dapat mengisi formulir Daftar Anggota.'
                : 'Coba ubah kata kunci pencarian atau pilih filter status lainnya.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E4DFD5] bg-[#F7F4EE] text-xs font-semibold tracking-wider text-[#525C56] uppercase">
                  <th scope="col" className="px-5 py-3.5">
                    Anggota
                  </th>
                  <th scope="col" className="px-5 py-3.5">
                    NIM / NIK & Instansi
                  </th>
                  <th scope="col" className="px-5 py-3.5">
                    Telepon & Terdaftar
                  </th>
                  <th scope="col" className="px-5 py-3.5">
                    Status
                  </th>
                  <th scope="col" className="px-5 py-3.5 text-right">
                    Aksi Verifikasi
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFECE4]">
                {anggotaTersaring.map((anggota) => {
                  const busy = updatingUid === anggota.uid;
                  return (
                    <tr
                      key={anggota.uid}
                      className="transition-colors hover:bg-[#FBF9F5]"
                    >
                      <td className="px-5 py-4 align-top">
                        <p className="font-semibold text-[#1A1F1C]">
                          {anggota.namaLengkap}
                        </p>
                        <p className="mt-0.5 text-xs text-[#525C56]">
                          {anggota.email}
                        </p>
                      </td>
                      <td className="px-5 py-4 align-top">
                        <p className="font-mono text-xs font-medium text-[#1A1F1C] tabular-nums">
                          {anggota.nomorIdentitas}
                        </p>
                        <p className="mt-0.5 text-xs text-[#525C56]">
                          {anggota.instansi}
                        </p>
                      </td>
                      <td className="px-5 py-4 align-top">
                        <p className="font-mono text-xs text-[#1A1F1C] tabular-nums">
                          {anggota.nomorTelepon}
                        </p>
                        <p className="mt-0.5 text-xs text-[#525C56]">
                          {formatTanggalKeanggotaan(anggota.createdAtMs)}
                        </p>
                      </td>
                      <td className="px-5 py-4 align-top">
                        <StatusAnggotaBadge status={anggota.status} />
                      </td>
                      <td className="px-5 py-4 text-right align-top">
                        <div className="inline-flex flex-wrap items-center justify-end gap-1.5">
                          <button
                            type="button"
                            disabled={busy || anggota.status === 'aktif'}
                            aria-label={`Setujui keanggotaan ${anggota.namaLengkap}`}
                            onClick={() =>
                              void handleUbahStatus(
                                anggota.uid,
                                anggota.namaLengkap,
                                'aktif'
                              )
                            }
                            className="inline-flex min-h-[34px] items-center gap-1 rounded-md border border-[#14532D]/35 bg-[#E9F2EC] px-2.5 py-1 text-xs font-semibold text-[#14532D] whitespace-nowrap transition-colors hover:bg-[#14532D] hover:text-white disabled:cursor-not-allowed disabled:opacity-45"
                          >
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Setujui</span>
                          </button>

                          <button
                            type="button"
                            disabled={busy || anggota.status === 'ditolak'}
                            aria-label={`Tolak keanggotaan ${anggota.namaLengkap}`}
                            onClick={() =>
                              void handleUbahStatus(
                                anggota.uid,
                                anggota.namaLengkap,
                                'ditolak'
                              )
                            }
                            className="inline-flex min-h-[34px] items-center gap-1 rounded-md border border-[#9A3412]/35 bg-[#FEF2F2] px-2.5 py-1 text-xs font-semibold text-[#9A3412] whitespace-nowrap transition-colors hover:bg-[#9A3412] hover:text-white disabled:cursor-not-allowed disabled:opacity-45"
                          >
                            <X className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Tolak</span>
                          </button>

                          <button
                            type="button"
                            disabled={
                              busy || anggota.status === 'dinonaktifkan'
                            }
                            aria-label={`Nonaktifkan keanggotaan ${anggota.namaLengkap}`}
                            onClick={() =>
                              void handleUbahStatus(
                                anggota.uid,
                                anggota.namaLengkap,
                                'dinonaktifkan'
                              )
                            }
                            className="inline-flex min-h-[34px] items-center gap-1 rounded-md border border-[#D4CEC2] bg-white px-2.5 py-1 text-xs font-medium text-[#4B554F] whitespace-nowrap transition-colors hover:border-[#4B554F] hover:bg-[#F2EFE8] disabled:cursor-not-allowed disabled:opacity-45"
                          >
                            <Ban className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Nonaktifkan</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
