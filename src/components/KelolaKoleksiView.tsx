import {
  CheckCircle2,
  Database,
  ExternalLink,
  LogIn,
  Pencil,
  Plus,
  ShieldAlert,
  Trash2,
  UserPlus,
  X,
} from 'lucide-react';
import { FormEvent, useState } from 'react';
import { useFirebase } from '../context/FirebaseContext';
import { KategoriKoleksi, KoleksiFormInput, KoleksiItem } from '../types/koleksi';
import {
  PRIMARY_ADMIN_EMAIL,
  sanitizeExternalUrl,
  SEMUA_KATEGORI,
  validateKoleksiForm,
} from '../utils/katalog';

interface KelolaKoleksiViewProps {
  onKembaliKeKatalog: () => void;
}

const INITIAL_FORM: KoleksiFormInput = {
  judul: '',
  penulis: '',
  tahun: String(new Date().getFullYear()),
  kategori: 'Buku',
  abstrak: '',
  tautanBerkas: '',
};

export function KelolaKoleksiView({
  onKembaliKeKatalog,
}: KelolaKoleksiViewProps) {
  const {
    user,
    authReady,
    authLoading,
    isAdmin,
    adminChecked,
    koleksi,
    koleksiLoading,
    adminsList,
    loginDenganGoogle,
    logout,
    tambahKoleksi,
    ubahKoleksi,
    hapusKoleksi,
    imporDataContoh,
    tambahAdmin,
    hapusAdmin,
  } = useFirebase();

  const [form, setForm] = useState<KoleksiFormInput>(INITIAL_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [errors, setErrors] = useState<
    Partial<Record<keyof KoleksiFormInput, string>>
  >({});
  const [simpanLoading, setSimpanLoading] = useState(false);
  const [pesanSukses, setPesanSukses] = useState<string | null>(null);
  const [pesanError, setPesanError] = useState<string | null>(null);
  const [konfirmasiHapusId, setKonfirmasiHapusId] = useState<string | null>(
    null
  );
  const [hapusLoadingId, setHapusLoadingId] = useState<string | null>(null);

  const [adminEmailBaru, setAdminEmailBaru] = useState('');
  const [adminNamaBaru, setAdminNamaBaru] = useState('');
  const [adminStatusMsg, setAdminStatusMsg] = useState<string | null>(null);
  const [adminErrorMsg, setAdminErrorMsg] = useState<string | null>(null);
  const [adminSaving, setAdminSaving] = useState(false);

  const [konfirmasiImporTerbuka, setKonfirmasiImporTerbuka] = useState(false);
  const [imporLoading, setImporLoading] = useState(false);

  // Loading authentication / role check
  if (!authReady || (user && !adminChecked)) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <p className="text-sm text-[#525C56]">
          Memeriksa status masuk dan hak akses admin...
        </p>
      </div>
    );
  }

  // Not signed in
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
            Halaman <strong>Kelola Koleksi</strong> hanya dapat diakses oleh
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

  // Signed in as regular (non-admin) user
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
            email yang terdaftar di koleksi <code>admins</code> Firestore yang
            dapat membuka halaman Kelola Koleksi untuk menambah, mengubah, atau
            menghapus data.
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

  // Authenticated Admin Workspace
  const handleFieldChange = (field: keyof KoleksiFormInput, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleMulaiUbah = (item: KoleksiItem) => {
    setEditingId(item.id);
    setForm({
      judul: item.judul,
      penulis: item.penulis,
      tahun: String(item.tahun),
      kategori: item.kategori,
      abstrak: item.abstrak,
      tautanBerkas: item.tautanBerkas,
    });
    setErrors({});
    setPesanSukses(null);
    setPesanError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBatalUbah = () => {
    setEditingId(null);
    setForm(INITIAL_FORM);
    setErrors({});
  };

  const handleSubmitKoleksi = async (e: FormEvent) => {
    e.preventDefault();
    setPesanSukses(null);
    setPesanError(null);

    const hasil = validateKoleksiForm(form);
    if (!hasil.valid) {
      setErrors(hasil.errors);
      return;
    }

    setErrors({});
    setSimpanLoading(true);
    try {
      if (editingId) {
        await ubahKoleksi(editingId, form);
        setPesanSukses(`Koleksi "${form.judul.trim()}" berhasil diperbarui.`);
        setEditingId(null);
      } else {
        await tambahKoleksi(form);
        setPesanSukses(
          `Koleksi "${form.judul.trim()}" berhasil ditambahkan ke Firestore.`
        );
      }
      setForm(INITIAL_FORM);
    } catch (err) {
      setPesanError(
        err instanceof Error
          ? err.message
          : 'Gagal menyimpan koleksi ke Firestore.'
      );
    } finally {
      setSimpanLoading(false);
    }
  };

  const handleKonfirmasiHapus = async (id: string) => {
    setHapusLoadingId(id);
    setPesanSukses(null);
    setPesanError(null);
    try {
      await hapusKoleksi(id);
      if (editingId === id) {
        handleBatalUbah();
      }
      setKonfirmasiHapusId(null);
      setPesanSukses('Koleksi berhasil dihapus dari Firestore.');
    } catch (err) {
      setPesanError(
        err instanceof Error ? err.message : 'Gagal menghapus koleksi.'
      );
    } finally {
      setHapusLoadingId(null);
    }
  };

  const handleTambahAdmin = async (e: FormEvent) => {
    e.preventDefault();
    setAdminStatusMsg(null);
    setAdminErrorMsg(null);
    setAdminSaving(true);
    try {
      await tambahAdmin(adminEmailBaru, adminNamaBaru);
      setAdminStatusMsg(
        `Email ${adminEmailBaru.trim().toLowerCase()} ditambahkan sebagai admin.`
      );
      setAdminEmailBaru('');
      setAdminNamaBaru('');
    } catch (err) {
      setAdminErrorMsg(
        err instanceof Error ? err.message : 'Gagal menambahkan admin.'
      );
    } finally {
      setAdminSaving(false);
    }
  };

  const jalankanImporContoh = async () => {
    setImporLoading(true);
    setPesanSukses(null);
    setPesanError(null);
    try {
      const hasil = await imporDataContoh();
      setKonfirmasiImporTerbuka(false);
      if (hasil.ditambahkan === 0) {
        setPesanSukses(
          'Semua 12 koleksi contoh sudah ada di Firestore sehingga tidak ada duplikat yang ditambahkan.'
        );
      } else if (hasil.dilewati > 0) {
        setPesanSukses(
          `Berhasil mengimpor ${hasil.ditambahkan} koleksi contoh baru (${hasil.dilewati} judul yang sudah ada dilewati).`
        );
      } else {
        setPesanSukses(
          `Berhasil mengimpor ${hasil.ditambahkan} koleksi contoh ke Firestore.`
        );
      }
    } catch (err) {
      setPesanError(
        err instanceof Error
          ? err.message
          : 'Gagal mengimpor data contoh ke Firestore.'
      );
    } finally {
      setImporLoading(false);
    }
  };

  const handleKlikImporContoh = () => {
    setPesanSukses(null);
    setPesanError(null);
    if (koleksi.length > 0) {
      setKonfirmasiImporTerbuka(true);
      return;
    }
    void jalankanImporContoh();
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      {/* Page Header */}
      <div className="border-b border-[#E4DFD5] pb-6">
        <p className="text-xs font-semibold tracking-widest text-[#14532D] uppercase">
          Panel Administrasi Firestore
        </p>
        <div className="mt-1.5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1 className="font-serif text-3xl font-semibold text-[#1A1F1C] sm:text-4xl">
              Kelola Koleksi
            </h1>
            <p className="mt-1 text-sm text-[#525C56]">
              Masuk sebagai admin:{' '}
              <strong className="font-medium text-[#1A1F1C]">
                {user.email}
              </strong>
            </p>
          </div>

          <button
            type="button"
            disabled={imporLoading || koleksiLoading}
            onClick={handleKlikImporContoh}
            className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-lg border border-[#14532D] bg-white px-4 py-2 text-sm font-semibold text-[#14532D] whitespace-nowrap transition-colors hover:bg-[#E9F2EC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] disabled:opacity-60"
          >
            <Database className="h-4 w-4" aria-hidden="true" />
            <span>
              {imporLoading ? 'Mengimpor...' : 'Impor Data Contoh'}
            </span>
          </button>
        </div>
      </div>

      {/* Inline Duplicate-Prevention Confirmation */}
      {konfirmasiImporTerbuka && (
        <div
          role="alertdialog"
          aria-labelledby="judul-konfirmasi-impor"
          className="mt-6 rounded-xl border border-[#14532D]/35 bg-[#F3F7F4] p-5"
        >
          <h2
            id="judul-konfirmasi-impor"
            className="font-serif text-lg font-semibold text-[#1A1F1C]"
          >
            Konfirmasi Impor Data Contoh
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[#3F4843]">
            Koleksi Firestore saat ini sudah berisi{' '}
            <strong className="font-semibold text-[#1A1F1C]">
              {koleksi.length} data
            </strong>
            . Untuk mencegah duplikat, hanya judul contoh yang belum ada yang
            akan ditambahkan. Lanjutkan mengimpor data contoh?
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              disabled={imporLoading}
              onClick={() => void jalankanImporContoh()}
              className="inline-flex min-h-[40px] items-center rounded-lg bg-[#14532D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#166534] disabled:opacity-60"
            >
              {imporLoading ? 'Mengimpor...' : 'Ya, Lanjutkan Impor'}
            </button>
            <button
              type="button"
              disabled={imporLoading}
              onClick={() => setKonfirmasiImporTerbuka(false)}
              className="inline-flex min-h-[40px] items-center rounded-lg border border-[#D4CEC2] bg-white px-4 py-2 text-xs font-medium text-[#333B36] hover:bg-[#F2EFE8]"
            >
              Batal
            </button>
          </div>
        </div>
      )}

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

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        {/* Form Tambah / Ubah Koleksi */}
        <section
          aria-labelledby="form-koleksi-heading"
          className="rounded-xl border border-[#E4DFD5] bg-white p-6 lg:col-span-5"
        >
          <div className="flex items-center justify-between gap-2">
            <h2
              id="form-koleksi-heading"
              className="font-serif text-xl font-semibold text-[#1A1F1C]"
            >
              {editingId ? 'Ubah Koleksi' : 'Tambah Koleksi Baru'}
            </h2>
            {editingId && (
              <button
                type="button"
                onClick={handleBatalUbah}
                className="text-xs font-medium text-[#525C56] underline underline-offset-4 hover:text-[#1A1F1C]"
              >
                Batal Ubah
              </button>
            )}
          </div>

          <form onSubmit={handleSubmitKoleksi} noValidate className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="kol-judul"
                className="block text-sm font-medium text-[#1A1F1C]"
              >
                Judul Koleksi
              </label>
              <input
                id="kol-judul"
                type="text"
                value={form.judul}
                onChange={(e) => handleFieldChange('judul', e.target.value)}
                placeholder="Contoh: Sejarah Maritim Nusantara"
                aria-invalid={Boolean(errors.judul)}
                className="mt-1.5 min-h-[42px] w-full rounded-lg border border-[#D4CEC2] bg-[#FBF9F5]/60 px-3.5 py-2 text-sm text-[#1A1F1C] focus:border-[#14532D] focus:bg-white focus:ring-2 focus:ring-[#14532D]/20 focus:outline-none"
              />
              {errors.judul && (
                <p className="mt-1 text-xs text-[#9A3412]">{errors.judul}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="kol-penulis"
                className="block text-sm font-medium text-[#1A1F1C]"
              >
                Penulis / Peneliti
              </label>
              <input
                id="kol-penulis"
                type="text"
                value={form.penulis}
                onChange={(e) => handleFieldChange('penulis', e.target.value)}
                placeholder="Contoh: Prof. Dr. Ratna Kusumawardhani"
                aria-invalid={Boolean(errors.penulis)}
                className="mt-1.5 min-h-[42px] w-full rounded-lg border border-[#D4CEC2] bg-[#FBF9F5]/60 px-3.5 py-2 text-sm text-[#1A1F1C] focus:border-[#14532D] focus:bg-white focus:ring-2 focus:ring-[#14532D]/20 focus:outline-none"
              />
              {errors.penulis && (
                <p className="mt-1 text-xs text-[#9A3412]">{errors.penulis}</p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="kol-tahun"
                  className="block text-sm font-medium text-[#1A1F1C]"
                >
                  Tahun Terbit
                </label>
                <input
                  id="kol-tahun"
                  type="number"
                  min={1800}
                  max={2100}
                  value={form.tahun}
                  onChange={(e) => handleFieldChange('tahun', e.target.value)}
                  aria-invalid={Boolean(errors.tahun)}
                  className="mt-1.5 min-h-[42px] w-full rounded-lg border border-[#D4CEC2] bg-[#FBF9F5]/60 px-3.5 py-2 font-mono text-sm text-[#1A1F1C] tabular-nums focus:border-[#14532D] focus:bg-white focus:ring-2 focus:ring-[#14532D]/20 focus:outline-none"
                />
                {errors.tahun && (
                  <p className="mt-1 text-xs text-[#9A3412]">{errors.tahun}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="kol-kategori"
                  className="block text-sm font-medium text-[#1A1F1C]"
                >
                  Kategori
                </label>
                <select
                  id="kol-kategori"
                  value={form.kategori}
                  onChange={(e) =>
                    handleFieldChange(
                      'kategori',
                      e.target.value as KategoriKoleksi
                    )
                  }
                  className="mt-1.5 min-h-[42px] w-full rounded-lg border border-[#D4CEC2] bg-[#FBF9F5]/60 px-3 py-2 text-sm text-[#1A1F1C] focus:border-[#14532D] focus:bg-white focus:ring-2 focus:ring-[#14532D]/20 focus:outline-none"
                >
                  {SEMUA_KATEGORI.map((kat) => (
                    <option key={kat} value={kat}>
                      {kat}
                    </option>
                  ))}
                </select>
                {errors.kategori && (
                  <p className="mt-1 text-xs text-[#9A3412]">
                    {errors.kategori}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="kol-tautan"
                className="block text-sm font-medium text-[#1A1F1C]"
              >
                Tautan Berkas (URL PDF / Dokumen)
              </label>
              <input
                id="kol-tautan"
                type="url"
                value={form.tautanBerkas}
                onChange={(e) =>
                  handleFieldChange('tautanBerkas', e.target.value)
                }
                placeholder="https://contoh.id/dokumen/naskah.pdf"
                aria-invalid={Boolean(errors.tautanBerkas)}
                className="mt-1.5 min-h-[42px] w-full rounded-lg border border-[#D4CEC2] bg-[#FBF9F5]/60 px-3.5 py-2 text-sm text-[#1A1F1C] focus:border-[#14532D] focus:bg-white focus:ring-2 focus:ring-[#14532D]/20 focus:outline-none"
              />
              {errors.tautanBerkas && (
                <p className="mt-1 text-xs text-[#9A3412]">
                  {errors.tautanBerkas}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="kol-abstrak"
                className="block text-sm font-medium text-[#1A1F1C]"
              >
                Abstrak
              </label>
              <textarea
                id="kol-abstrak"
                rows={4}
                value={form.abstrak}
                onChange={(e) => handleFieldChange('abstrak', e.target.value)}
                placeholder="Ringkasan isi atau temuan utama koleksi..."
                aria-invalid={Boolean(errors.abstrak)}
                className="mt-1.5 w-full rounded-lg border border-[#D4CEC2] bg-[#FBF9F5]/60 px-3.5 py-2 text-sm leading-relaxed text-[#1A1F1C] focus:border-[#14532D] focus:bg-white focus:ring-2 focus:ring-[#14532D]/20 focus:outline-none"
              />
              {errors.abstrak && (
                <p className="mt-1 text-xs text-[#9A3412]">{errors.abstrak}</p>
              )}
            </div>

            <div className="pt-1">
              <button
                type="submit"
                disabled={simpanLoading}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#14532D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#166534] disabled:opacity-60"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>
                  {simpanLoading
                    ? 'Menyimpan...'
                    : editingId
                      ? 'Simpan Perubahan'
                      : 'Tambah Koleksi'}
                </span>
              </button>
            </div>
          </form>
        </section>

        {/* Daftar Koleksi & Manajemen Admin */}
        <div className="space-y-8 lg:col-span-7">
          {/* Daftar Koleksi Firestore */}
          <section
            aria-labelledby="daftar-koleksi-admin-heading"
            className="rounded-xl border border-[#E4DFD5] bg-white p-6"
          >
            <div className="flex items-center justify-between gap-2 border-b border-[#EFECE4] pb-4">
              <h2
                id="daftar-koleksi-admin-heading"
                className="font-serif text-xl font-semibold text-[#1A1F1C]"
              >
                Daftar Koleksi Tersimpan
              </h2>
              <span className="font-mono text-xs text-[#525C56] tabular-nums">
                {koleksi.length} item
              </span>
            </div>

            {koleksiLoading ? (
              <p className="py-8 text-center text-sm text-[#525C56]">
                Memuat data koleksi dari Firestore...
              </p>
            ) : koleksi.length === 0 ? (
              <p className="py-8 text-center text-sm text-[#525C56]">
                Belum ada koleksi di Firestore. Gunakan formulir di samping
                untuk menambahkan koleksi pertama.
              </p>
            ) : (
              <ul className="divide-y divide-[#EFECE4]">
                {koleksi.map((item) => {
                  const safeUrl = sanitizeExternalUrl(item.tautanBerkas);
                  const isConfirming = konfirmasiHapusId === item.id;
                  return (
                    <li key={item.id} className="py-4">
                      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 text-xs text-[#525C56]">
                            <span className="font-medium text-[#14532D]">
                              {item.kategori}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums">
                              {item.tahun}
                            </span>
                          </div>
                          <h3 className="mt-1 font-serif text-base font-semibold text-[#1A1F1C]">
                            {item.judul}
                          </h3>
                          <p className="mt-0.5 text-sm text-[#525C56]">
                            {item.penulis}
                          </p>
                          {safeUrl && (
                            <a
                              href={safeUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-[#14532D] underline underline-offset-4 hover:text-[#166534]"
                            >
                              <span>Tautan Berkas</span>
                              <ExternalLink
                                className="h-3 w-3"
                                aria-hidden="true"
                              />
                            </a>
                          )}
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleMulaiUbah(item)}
                            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#D4CEC2] bg-white px-3 py-1.5 text-xs font-medium text-[#333B36] hover:border-[#14532D] hover:text-[#14532D]"
                          >
                            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Ubah</span>
                          </button>

                          {isConfirming ? (
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                disabled={hapusLoadingId === item.id}
                                onClick={() => void handleKonfirmasiHapus(item.id)}
                                className="inline-flex min-h-[36px] items-center rounded-lg bg-[#9A3412] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#7C2D12] disabled:opacity-60"
                              >
                                {hapusLoadingId === item.id
                                  ? 'Menghapus...'
                                  : 'Ya, Hapus'}
                              </button>
                              <button
                                type="button"
                                onClick={() => setKonfirmasiHapusId(null)}
                                className="inline-flex min-h-[36px] items-center rounded-lg border border-[#D4CEC2] bg-white px-2.5 py-1.5 text-xs text-[#525C56] hover:bg-[#F2EFE8]"
                              >
                                Batal
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setKonfirmasiHapusId(item.id)}
                              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#9A3412]/35 bg-white px-3 py-1.5 text-xs font-medium text-[#9A3412] hover:bg-[#FEF2F2]"
                            >
                              <Trash2
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                              <span>Hapus</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          {/* Manajemen Daftar Admin (Koleksi Firestore: admins) */}
          <section
            aria-labelledby="daftar-admin-heading"
            className="rounded-xl border border-[#E4DFD5] bg-white p-6"
          >
            <h2
              id="daftar-admin-heading"
              className="font-serif text-lg font-semibold text-[#1A1F1C]"
            >
              Daftar Admin (Koleksi <code>admins</code>)
            </h2>
            <p className="mt-1 text-xs text-[#525C56]">
              Hanya email pada daftar ini yang dapat menulis, mengubah, atau
              menghapus koleksi.
            </p>

            {adminStatusMsg && (
              <p className="mt-3 rounded-lg bg-[#E9F2EC] px-3 py-2 text-xs text-[#14532D]">
                {adminStatusMsg}
              </p>
            )}
            {adminErrorMsg && (
              <p className="mt-3 rounded-lg bg-[#FEF2F2] px-3 py-2 text-xs text-[#9A3412]">
                {adminErrorMsg}
              </p>
            )}

            <ul className="mt-4 divide-y divide-[#EFECE4] border-y border-[#EFECE4]">
              {adminsList.map((adm) => {
                const isPrimary =
                  adm.email.toLowerCase() === PRIMARY_ADMIN_EMAIL;
                return (
                  <li
                    key={adm.email}
                    className="flex items-center justify-between gap-3 py-3 text-sm"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-medium text-[#1A1F1C]">
                        {adm.email}
                      </p>
                      <p className="text-xs text-[#525C56]">
                        {adm.nama}
                        {isPrimary ? ' · Admin Utama' : ''}
                      </p>
                    </div>
                    {!isPrimary && (
                      <button
                        type="button"
                        onClick={() => void hapusAdmin(adm.email)}
                        className="shrink-0 rounded-lg border border-[#9A3412]/35 px-2.5 py-1 text-xs font-medium text-[#9A3412] hover:bg-[#FEF2F2]"
                      >
                        Hapus
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>

            <form
              onSubmit={handleTambahAdmin}
              className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-12"
            >
              <input
                type="email"
                value={adminEmailBaru}
                onChange={(e) => setAdminEmailBaru(e.target.value)}
                placeholder="email-admin@gmail.com"
                aria-label="Email admin baru"
                className="min-h-[40px] rounded-lg border border-[#D4CEC2] bg-[#FBF9F5]/60 px-3 py-2 text-sm text-[#1A1F1C] sm:col-span-5"
              />
              <input
                type="text"
                value={adminNamaBaru}
                onChange={(e) => setAdminNamaBaru(e.target.value)}
                placeholder="Nama admin"
                aria-label="Nama admin baru"
                className="min-h-[40px] rounded-lg border border-[#D4CEC2] bg-[#FBF9F5]/60 px-3 py-2 text-sm text-[#1A1F1C] sm:col-span-4"
              />
              <button
                type="submit"
                disabled={adminSaving}
                className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg bg-[#14532D] px-3 py-2 text-xs font-semibold text-white hover:bg-[#166534] disabled:opacity-60 sm:col-span-3"
              >
                <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Tambah</span>
              </button>
            </form>
          </section>
        </div>
      </div>
    </div>
  );
}
