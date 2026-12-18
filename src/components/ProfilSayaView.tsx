import { CheckCircle2, LogIn, Save, UserCheck, X } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { useFirebase } from '../context/FirebaseContext';
import { EditProfilAnggotaInput } from '../types/keanggotaan';
import {
  formatTanggalKeanggotaan,
  STATUS_ANGGOTA_META,
  validateProfilAnggotaForm,
} from '../utils/keanggotaan';
import { StatusAnggotaBadge } from './StatusAnggotaBadge';

interface ProfilSayaViewProps {
  onBukaDaftar: () => void;
  onKembaliKeKatalog: () => void;
}

export function ProfilSayaView({
  onBukaDaftar,
  onKembaliKeKatalog,
}: ProfilSayaViewProps) {
  const {
    user,
    authReady,
    authLoading,
    memberProfile,
    memberChecked,
    loginDenganGoogle,
    perbaruiProfilAnggota,
  } = useFirebase();

  const [form, setForm] = useState<EditProfilAnggotaInput>({
    namaLengkap: '',
    nomorTelepon: '',
    instansi: '',
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof EditProfilAnggotaInput, string>>
  >({});
  const [simpanLoading, setSimpanLoading] = useState(false);
  const [pesanSukses, setPesanSukses] = useState<string | null>(null);
  const [pesanError, setPesanError] = useState<string | null>(null);

  useEffect(() => {
    if (memberProfile) {
      setForm({
        namaLengkap: memberProfile.namaLengkap,
        nomorTelepon: memberProfile.nomorTelepon,
        instansi: memberProfile.instansi,
      });
    }
  }, [memberProfile]);

  if (!authReady || (user && !memberChecked)) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <p className="text-sm text-[#525C56]">
          Memuat profil keanggotaan Anda...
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
            Profil Keanggotaan
          </p>
          <h1 className="mt-2 font-serif text-2xl font-semibold text-[#1A1F1C] sm:text-3xl">
            Masuk untuk Melihat Profil Saya
          </h1>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#525C56]">
            Silakan masuk menggunakan akun Google Anda untuk melihat status
            keanggotaan dan memperbarui informasi kontak Anda.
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

  if (!memberProfile) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-14 sm:px-6">
        <div className="rounded-xl border border-[#E4DFD5] bg-white p-8 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#E9F2EC] text-[#14532D]">
            <UserCheck className="h-6 w-6" aria-hidden="true" />
          </div>
          <p className="mt-4 text-xs font-semibold tracking-widest text-[#14532D] uppercase">
            Belum Terdaftar
          </p>
          <h1 className="mt-2 font-serif text-2xl font-semibold text-[#1A1F1C] sm:text-3xl">
            Anda Belum Terdaftar sebagai Anggota
          </h1>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#525C56]">
            Akun <strong>{user.email}</strong> belum memiliki profil keanggotaan.
            Lengkapi formulir pendaftaran terlebih dahulu untuk memperoleh status
            anggota Nawala Library.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onBukaDaftar}
              className="inline-flex min-h-[44px] items-center rounded-lg bg-[#14532D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
            >
              Daftar Anggota Sekarang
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

  const statusMeta = STATUS_ANGGOTA_META[memberProfile.status];

  const handleFieldChange = (
    field: keyof EditProfilAnggotaInput,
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
    setPesanSukses(null);
    setPesanError(null);

    const hasil = validateProfilAnggotaForm(form);
    if (!hasil.valid) {
      setErrors(hasil.errors);
      return;
    }

    setErrors({});
    setSimpanLoading(true);
    try {
      await perbaruiProfilAnggota(form);
      setPesanSukses('Perubahan data profil anggota berhasil disimpan.');
    } catch (err) {
      setPesanError(
        err instanceof Error ? err.message : 'Gagal memperbarui profil anggota.'
      );
    } finally {
      setSimpanLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <div className="border-b border-[#E4DFD5] pb-6">
        <p className="text-xs font-semibold tracking-widest text-[#14532D] uppercase">
          Kartu & Data Keanggotaan
        </p>
        <div className="mt-1.5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1 className="font-serif text-3xl font-semibold text-[#1A1F1C] sm:text-4xl">
              Profil Saya
            </h1>
            <p className="mt-1 text-sm text-[#525C56]">
              Pantau status keanggotaan Anda dan perbarui data kontak bila
              diperlukan.
            </p>
          </div>
          <StatusAnggotaBadge status={memberProfile.status} />
        </div>
      </div>

      {/* Status Explanation Box */}
      <div
        className={`mt-6 rounded-xl border p-5 ${statusMeta.surfaceClass} ${statusMeta.borderClass}`}
      >
        <p className={`text-sm font-semibold ${statusMeta.textColorClass}`}>
          Status Keanggotaan: {statusMeta.label}
        </p>
        <p className="mt-1 text-sm leading-relaxed text-[#333B36]">
          {statusMeta.keteranganProfil}
        </p>
      </div>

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
        {/* Read-only Identity & Membership Summary */}
        <section
          aria-labelledby="identitas-anggota-heading"
          className="rounded-xl border border-[#E4DFD5] bg-[#F7F4EE] p-6 lg:col-span-5"
        >
          <h2
            id="identitas-anggota-heading"
            className="font-serif text-xl font-semibold text-[#1A1F1C]"
          >
            Ringkasan Keanggotaan
          </h2>

          <dl className="mt-5 divide-y divide-[#E4DFD5] text-sm">
            <div className="pb-3.5">
              <dt className="text-xs text-[#525C56]">Email Google</dt>
              <dd className="mt-1 font-medium break-all text-[#1A1F1C]">
                {memberProfile.email}
              </dd>
            </div>
            <div className="py-3.5">
              <dt className="text-xs text-[#525C56]">
                Nomor Identitas (NIM / NIK)
              </dt>
              <dd className="mt-1 font-mono font-medium text-[#1A1F1C] tabular-nums">
                {memberProfile.nomorIdentitas}
              </dd>
            </div>
            <div className="py-3.5">
              <dt className="text-xs text-[#525C56]">Status Verifikasi</dt>
              <dd className="mt-1.5 flex flex-col gap-1">
                <div>
                  <StatusAnggotaBadge status={memberProfile.status} />
                </div>
                <span className="text-xs text-[#525C56]">
                  Hanya dapat diubah oleh admin perpustakaan.
                </span>
              </dd>
            </div>
            <div className="pt-3.5">
              <dt className="text-xs text-[#525C56]">Terdaftar Sejak</dt>
              <dd className="mt-1 font-medium text-[#1A1F1C]">
                {formatTanggalKeanggotaan(memberProfile.createdAtMs)}
              </dd>
            </div>
          </dl>
        </section>

        {/* Editable Member Profile Form (Name, Phone, Instansi ONLY) */}
        <section
          aria-labelledby="ubah-profil-heading"
          className="rounded-xl border border-[#E4DFD5] bg-white p-6 sm:p-7 lg:col-span-7"
        >
          <h2
            id="ubah-profil-heading"
            className="font-serif text-xl font-semibold text-[#1A1F1C]"
          >
            Perbarui Data Profil
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-[#525C56]">
            Anda dapat memperbarui nama lengkap, nomor telepon, dan asal
            instansi atau kelas. Nomor identitas dan status hanya dikelola oleh
            admin.
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-5">
            <div>
              <label
                htmlFor="prof-nama"
                className="block text-sm font-medium text-[#1A1F1C]"
              >
                Nama Lengkap
              </label>
              <input
                id="prof-nama"
                type="text"
                value={form.namaLengkap}
                onChange={(e) =>
                  handleFieldChange('namaLengkap', e.target.value)
                }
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
                htmlFor="prof-telepon"
                className="block text-sm font-medium text-[#1A1F1C]"
              >
                Nomor Telepon
              </label>
              <input
                id="prof-telepon"
                type="tel"
                value={form.nomorTelepon}
                onChange={(e) =>
                  handleFieldChange('nomorTelepon', e.target.value)
                }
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
                htmlFor="prof-instansi"
                className="block text-sm font-medium text-[#1A1F1C]"
              >
                Instansi / Kelas
              </label>
              <input
                id="prof-instansi"
                type="text"
                value={form.instansi}
                onChange={(e) => handleFieldChange('instansi', e.target.value)}
                aria-invalid={Boolean(errors.instansi)}
                className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D4CEC2] bg-[#FBF9F5]/60 px-3.5 py-2 text-sm text-[#1A1F1C] focus:border-[#14532D] focus:bg-white focus:ring-2 focus:ring-[#14532D]/20 focus:outline-none"
              />
              {errors.instansi && (
                <p className="mt-1 text-xs text-[#9A3412]">{errors.instansi}</p>
              )}
            </div>

            <div className="pt-1">
              <button
                type="submit"
                disabled={simpanLoading}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#14532D] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#166534] disabled:opacity-60"
              >
                <Save className="h-4 w-4" aria-hidden="true" />
                <span>
                  {simpanLoading ? 'Menyimpan...' : 'Simpan Perubahan'}
                </span>
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
