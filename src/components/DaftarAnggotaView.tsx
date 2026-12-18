import { CheckCircle2, LogIn, UserCheck, X } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { useFirebase } from '../context/FirebaseContext';
import { DaftarAnggotaInput } from '../types/keanggotaan';
import { validateDaftarAnggotaForm } from '../utils/keanggotaan';

interface DaftarAnggotaViewProps {
  onSelesaiDaftar: () => void;
  onBukaProfil: () => void;
  onKembaliKeKatalog: () => void;
}

export function DaftarAnggotaView({
  onSelesaiDaftar,
  onBukaProfil,
  onKembaliKeKatalog,
}: DaftarAnggotaViewProps) {
  const {
    user,
    authReady,
    authLoading,
    memberProfile,
    memberChecked,
    loginDenganGoogle,
    daftarAnggota,
  } = useFirebase();

  const [form, setForm] = useState<DaftarAnggotaInput>({
    namaLengkap: '',
    nomorIdentitas: '',
    nomorTelepon: '',
    instansi: '',
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof DaftarAnggotaInput, string>>
  >({});
  const [simpanLoading, setSimpanLoading] = useState(false);
  const [pesanError, setPesanError] = useState<string | null>(null);

  useEffect(() => {
    if (user?.displayName && !form.namaLengkap) {
      setForm((prev) => ({
        ...prev,
        namaLengkap: user.displayName ?? '',
      }));
    }
  }, [user?.displayName, form.namaLengkap]);

  if (!authReady || (user && !memberChecked)) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <p className="text-sm text-[#525C56]">
          Memuat status keanggotaan dari Firestore...
        </p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-14 sm:px-6">
        <div className="rounded-xl border border-[#E4DFD5] bg-white p-8 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#E9F2EC] text-[#14532D]">
            <UserCheck className="h-6 w-6" aria-hidden="true" />
          </div>
          <p className="mt-4 text-xs font-semibold tracking-widest text-[#14532D] uppercase">
            Keanggotaan Nawala Library
          </p>
          <h1 className="mt-2 font-serif text-2xl font-semibold text-[#1A1F1C] sm:text-3xl">
            Daftar Anggota Perpustakaan
          </h1>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#525C56]">
            Silakan masuk terlebih dahulu menggunakan akun Google Anda untuk
            mengisi formulir pendaftaran anggota Nawala Library.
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

  if (memberProfile) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-14 sm:px-6">
        <div className="rounded-xl border border-[#E4DFD5] bg-white p-8 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#E9F2EC] text-[#14532D]">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <p className="mt-4 text-xs font-semibold tracking-widest text-[#14532D] uppercase">
            Keanggotaan Terdaftar
          </p>
          <h1 className="mt-2 font-serif text-2xl font-semibold text-[#1A1F1C] sm:text-3xl">
            Anda Sudah Terdaftar sebagai Anggota
          </h1>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#525C56]">
            Akun <strong>{user.email}</strong> telah memiliki catatan
            keanggotaan di Nawala Library. Anda dapat memantau status verifikasi
            dan memperbarui kontak melalui halaman Profil Saya.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onBukaProfil}
              className="inline-flex min-h-[44px] items-center rounded-lg bg-[#14532D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
            >
              Buka Profil Saya
            </button>
            <button
              type="button"
              onClick={onKembaliKeKatalog}
              className="inline-flex min-h-[44px] items-center rounded-lg border border-[#D4CEC2] bg-white px-5 py-2.5 text-sm font-medium text-[#333B36] hover:border-[#14532D] hover:text-[#14532D]"
            >
              Jelajahi Katalog
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleFieldChange = (
    field: keyof DaftarAnggotaInput,
    value: string
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setPesanError(null);

    const hasil = validateDaftarAnggotaForm(form);
    if (!hasil.valid) {
      setErrors(hasil.errors);
      return;
    }

    setErrors({});
    setSimpanLoading(true);
    try {
      await daftarAnggota(form);
      onSelesaiDaftar();
    } catch (err) {
      setPesanError(
        err instanceof Error
          ? err.message
          : 'Gagal menyimpan pendaftaran anggota.'
      );
    } finally {
      setSimpanLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <div className="border-b border-[#E4DFD5] pb-6">
        <p className="text-xs font-semibold tracking-widest text-[#14532D] uppercase">
          Pendaftaran Keanggotaan
        </p>
        <h1 className="mt-1.5 font-serif text-3xl font-semibold text-[#1A1F1C] sm:text-4xl">
          Daftar Anggota Nawala Library
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#525C56]">
          Lengkapi data diri Anda untuk mendaftar sebagai anggota. Setelah
          dikirim, permohonan Anda akan berstatus{' '}
          <strong className="font-medium text-[#1A1F1C]">Menunggu</strong>{' '}
          hingga diverifikasi oleh pustakawan admin.
        </p>
      </div>

      {pesanError && (
        <div
          role="alert"
          className="mt-6 flex items-center justify-between gap-3 rounded-lg border border-[#9A3412]/30 bg-[#FEF2F2] px-4 py-3 text-sm text-[#9A3412]"
        >
          <span>{pesanError}</span>
          <button
            type="button"
            onClick={() => setPesanError(null)}
            aria-label="Tutup pesan galat"
            className="rounded p-1 hover:bg-[#9A3412]/10"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        <section
          aria-labelledby="form-daftar-heading"
          className="rounded-xl border border-[#E4DFD5] bg-white p-6 sm:p-7 lg:col-span-8"
        >
          <h2
            id="form-daftar-heading"
            className="font-serif text-xl font-semibold text-[#1A1F1C]"
          >
            Formulir Identitas Anggota
          </h2>

          <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-5">
            <div>
              <label
                htmlFor="reg-nama"
                className="block text-sm font-medium text-[#1A1F1C]"
              >
                Nama Lengkap
              </label>
              <input
                id="reg-nama"
                type="text"
                value={form.namaLengkap}
                onChange={(e) =>
                  handleFieldChange('namaLengkap', e.target.value)
                }
                placeholder="Contoh: Siti Rahmawati"
                aria-invalid={Boolean(errors.namaLengkap)}
                className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D4CEC2] bg-[#FBF9F5]/60 px-3.5 py-2 text-sm text-[#1A1F1C] focus:border-[#14532D] focus:bg-white focus:ring-2 focus:ring-[#14532D]/20 focus:outline-none"
              />
              {errors.namaLengkap && (
                <p className="mt-1 text-xs text-[#9A3412]">
                  {errors.namaLengkap}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="reg-identitas"
                className="block text-sm font-medium text-[#1A1F1C]"
              >
                Nomor Identitas (NIM / NIK)
              </label>
              <input
                id="reg-identitas"
                type="text"
                value={form.nomorIdentitas}
                onChange={(e) =>
                  handleFieldChange('nomorIdentitas', e.target.value)
                }
                placeholder="Contoh: 2205113001 atau 3171045501990002"
                aria-invalid={Boolean(errors.nomorIdentitas)}
                className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D4CEC2] bg-[#FBF9F5]/60 px-3.5 py-2 font-mono text-sm text-[#1A1F1C] tabular-nums focus:border-[#14532D] focus:bg-white focus:ring-2 focus:ring-[#14532D]/20 focus:outline-none"
              />
              {errors.nomorIdentitas && (
                <p className="mt-1 text-xs text-[#9A3412]">
                  {errors.nomorIdentitas}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="reg-telepon"
                className="block text-sm font-medium text-[#1A1F1C]"
              >
                Nomor Telepon
              </label>
              <input
                id="reg-telepon"
                type="tel"
                value={form.nomorTelepon}
                onChange={(e) =>
                  handleFieldChange('nomorTelepon', e.target.value)
                }
                placeholder="Contoh: 081234567890"
                aria-invalid={Boolean(errors.nomorTelepon)}
                className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D4CEC2] bg-[#FBF9F5]/60 px-3.5 py-2 font-mono text-sm text-[#1A1F1C] tabular-nums focus:border-[#14532D] focus:bg-white focus:ring-2 focus:ring-[#14532D]/20 focus:outline-none"
              />
              {errors.nomorTelepon && (
                <p className="mt-1 text-xs text-[#9A3412]">
                  {errors.nomorTelepon}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="reg-instansi"
                className="block text-sm font-medium text-[#1A1F1C]"
              >
                Instansi / Kelas
              </label>
              <input
                id="reg-instansi"
                type="text"
                value={form.instansi}
                onChange={(e) => handleFieldChange('instansi', e.target.value)}
                placeholder="Contoh: Fakultas Ilmu Budaya / XII IPA 2 / Masyarakat Umum"
                aria-invalid={Boolean(errors.instansi)}
                className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D4CEC2] bg-[#FBF9F5]/60 px-3.5 py-2 text-sm text-[#1A1F1C] focus:border-[#14532D] focus:bg-white focus:ring-2 focus:ring-[#14532D]/20 focus:outline-none"
              />
              {errors.instansi && (
                <p className="mt-1 text-xs text-[#9A3412]">{errors.instansi}</p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="submit"
                disabled={simpanLoading}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#14532D] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#166534] disabled:opacity-60"
              >
                {simpanLoading
                  ? 'Mengirim Pendaftaran...'
                  : 'Kirim Pendaftaran Anggota'}
              </button>
              <button
                type="button"
                onClick={onKembaliKeKatalog}
                className="inline-flex min-h-[44px] items-center rounded-lg border border-[#D4CEC2] bg-white px-5 py-2.5 text-sm font-medium text-[#333B36] hover:border-[#14532D] hover:text-[#14532D]"
              >
                Lewati ke Katalog
              </button>
            </div>
          </form>
        </section>

        <aside className="rounded-xl border border-[#E4DFD5] bg-[#F7F4EE] p-6 lg:col-span-4">
          <p className="text-xs font-semibold tracking-widest text-[#14532D] uppercase">
            Akun Terhubung
          </p>
          <dl className="mt-4 space-y-4 text-sm">
            <div>
              <dt className="text-xs text-[#525C56]">Email Google</dt>
              <dd className="mt-0.5 font-medium break-all text-[#1A1F1C]">
                {user.email}
              </dd>
            </div>
            <div className="border-t border-[#E4DFD5] pt-4">
              <dt className="text-xs text-[#525C56]">Status Awal</dt>
              <dd className="mt-0.5 font-medium text-[#78350F]">
                Menunggu Verifikasi Admin
              </dd>
            </div>
            <div className="border-t border-[#E4DFD5] pt-4">
              <dt className="text-xs text-[#525C56]">Catatan Keamanan</dt>
              <dd className="mt-1 text-xs leading-relaxed text-[#525C56]">
                Data Anda disimpan secara privat dan hanya dapat dibaca oleh
                Anda sendiri serta admin Nawala Library.
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  );
}
