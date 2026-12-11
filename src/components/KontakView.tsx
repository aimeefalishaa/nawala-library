import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { KontakFormData, validateKontakForm } from '../utils/katalog';

const INITIAL_FORM: KontakFormData = {
  nama: '',
  email: '',
  subjek: '',
  pesan: '',
};

export function KontakView() {
  const [form, setForm] = useState<KontakFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<
    Partial<Record<keyof KontakFormData, string>>
  >({});
  const [terkirim, setTerkirim] = useState<KontakFormData | null>(null);

  const handleFieldChange = (field: keyof KontakFormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const hasil = validateKontakForm(form);
    if (!hasil.valid) {
      setErrors(hasil.errors);
      return;
    }
    setErrors({});
    setTerkirim({ ...form });
    setForm(INITIAL_FORM);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="border-b border-[#E4DFD5] pb-6">
        <p className="text-xs font-semibold tracking-widest text-[#14532D] uppercase">
          Layanan Informasi
        </p>
        <h1 className="mt-1.5 font-serif text-3xl font-semibold text-[#1A1F1C] sm:text-4xl">
          Hubungi Kami
        </h1>
        <p className="mt-2 max-w-2xl text-base text-[#525C56]">
          Sampaikan pertanyaan mengenai koleksi, usulan pengadaan naskah, atau
          kerja sama riset bersama tim pustakawan Nawala Library.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Kolom Kiri: Alamat, Email, Jam Layanan Singkat */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-xl border border-[#E4DFD5] bg-white p-6">
            <h2 className="font-serif text-xl font-semibold text-[#1A1F1C]">
              Informasi Kontak
            </h2>

            <dl className="mt-6 space-y-5 text-sm">
              <div className="flex items-start gap-3.5">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#14532D]"
                  aria-hidden="true"
                />
                <div>
                  <dt className="font-semibold text-[#1A1F1C]">Alamat</dt>
                  <dd className="mt-1 leading-relaxed text-[#525C56]">
                    Gedung Nawala Literasi, Lt. 2<br />
                    Jl. Cikini Raya No. 74, Menteng
                    <br />
                    Jakarta Pusat 10330, Indonesia
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-[#EFECE4] pt-5">
                <Mail
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#14532D]"
                  aria-hidden="true"
                />
                <div>
                  <dt className="font-semibold text-[#1A1F1C]">Email Resmi</dt>
                  <dd className="mt-1 space-y-1 text-[#525C56]">
                    <p>
                      <a
                        href="mailto:halo@nawalalibrary.id"
                        className="font-medium text-[#14532D] underline decoration-[#14532D]/35 underline-offset-4 hover:decoration-[#14532D]"
                      >
                        halo@nawalalibrary.id
                      </a>
                    </p>
                    <p className="text-xs">
                      Layanan Referensi: layanan@nawalalibrary.id
                    </p>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-[#EFECE4] pt-5">
                <Phone
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#14532D]"
                  aria-hidden="true"
                />
                <div>
                  <dt className="font-semibold text-[#1A1F1C]">Telepon</dt>
                  <dd className="mt-1 font-mono text-[#525C56] tabular-nums">
                    (021) 3190-4821
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-[#EFECE4] pt-5">
                <Clock
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#14532D]"
                  aria-hidden="true"
                />
                <div>
                  <dt className="font-semibold text-[#1A1F1C]">Jam Layanan</dt>
                  <dd className="mt-1 space-y-0.5 text-[#525C56] tabular-nums">
                    <p>Senin – Jumat: 08.30 – 17.30 WIB</p>
                    <p>Sabtu: 09.00 – 15.00 WIB</p>
                  </dd>
                </div>
              </div>
            </dl>
          </div>
        </div>

        {/* Kolom Kanan: Formulir Kontak (Tampilan Saja) */}
        <div className="lg:col-span-7">
          <div className="rounded-xl border border-[#E4DFD5] bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-serif text-xl font-semibold text-[#1A1F1C]">
                Formulir Kontak
              </h2>
              <span className="text-xs text-[#66706A]">
                Pratinjau antarmuka · Tanpa pengiriman server
              </span>
            </div>

            {terkirim ? (
              <div
                role="status"
                className="mt-6 rounded-lg bg-[#E9F2EC]/75 p-6"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#14532D]"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-[#14532D]">
                      Pesan Berhasil Dicatat (Pratinjau)
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#2B3D32]">
                      Terima kasih, <strong>{terkirim.nama}</strong>. Formulir
                      ini berjalan sebagai tampilan statis tanpa server,
                      sehingga pesan Anda tidak dikirim ke jaringan luar. Untuk
                      korespondensi langsung, silakan hubungi{' '}
                      <span className="font-medium">halo@nawalalibrary.id</span>.
                    </p>
                    <div className="mt-4 border-t border-[#14532D]/15 pt-3 text-xs text-[#3F5748]">
                      Subjek: {terkirim.subjek}
                    </div>
                    <button
                      type="button"
                      onClick={() => setTerkirim(null)}
                      className="mt-5 inline-flex min-h-[40px] items-center rounded-lg bg-[#14532D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#166534]"
                    >
                      Tulis Pesan Lain
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="kontak-nama"
                      className="block text-sm font-medium text-[#1A1F1C]"
                    >
                      Nama Lengkap
                    </label>
                    <input
                      id="kontak-nama"
                      type="text"
                      value={form.nama}
                      onChange={(e) => handleFieldChange('nama', e.target.value)}
                      placeholder="Contoh: Budi Santoso"
                      aria-invalid={Boolean(errors.nama)}
                      aria-describedby={errors.nama ? 'err-nama' : undefined}
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D4CEC2] bg-[#FBF9F5]/60 px-3.5 py-2.5 text-sm text-[#1A1F1C] placeholder:text-[#78827C] focus:border-[#14532D] focus:bg-white focus:ring-2 focus:ring-[#14532D]/20 focus:outline-none"
                    />
                    {errors.nama && (
                      <p id="err-nama" className="mt-1.5 text-xs text-[#9A3412]">
                        {errors.nama}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="kontak-email"
                      className="block text-sm font-medium text-[#1A1F1C]"
                    >
                      Alamat Email
                    </label>
                    <input
                      id="kontak-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      placeholder="nama@contoh.id"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'err-email' : undefined}
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D4CEC2] bg-[#FBF9F5]/60 px-3.5 py-2.5 text-sm text-[#1A1F1C] placeholder:text-[#78827C] focus:border-[#14532D] focus:bg-white focus:ring-2 focus:ring-[#14532D]/20 focus:outline-none"
                    />
                    {errors.email && (
                      <p id="err-email" className="mt-1.5 text-xs text-[#9A3412]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="kontak-subjek"
                    className="block text-sm font-medium text-[#1A1F1C]"
                  >
                    Subjek Pesan
                  </label>
                  <input
                    id="kontak-subjek"
                    type="text"
                    value={form.subjek}
                    onChange={(e) => handleFieldChange('subjek', e.target.value)}
                    placeholder="Contoh: Permintaan Akses Naskah Penelitian"
                    aria-invalid={Boolean(errors.subjek)}
                    aria-describedby={errors.subjek ? 'err-subjek' : undefined}
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D4CEC2] bg-[#FBF9F5]/60 px-3.5 py-2.5 text-sm text-[#1A1F1C] placeholder:text-[#78827C] focus:border-[#14532D] focus:bg-white focus:ring-2 focus:ring-[#14532D]/20 focus:outline-none"
                  />
                  {errors.subjek && (
                    <p id="err-subjek" className="mt-1.5 text-xs text-[#9A3412]">
                      {errors.subjek}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="kontak-pesan"
                    className="block text-sm font-medium text-[#1A1F1C]"
                  >
                    Pesan
                  </label>
                  <textarea
                    id="kontak-pesan"
                    rows={5}
                    value={form.pesan}
                    onChange={(e) => handleFieldChange('pesan', e.target.value)}
                    placeholder="Tuliskan pertanyaan atau masukan Anda..."
                    aria-invalid={Boolean(errors.pesan)}
                    aria-describedby={errors.pesan ? 'err-pesan' : undefined}
                    className="mt-1.5 w-full rounded-lg border border-[#D4CEC2] bg-[#FBF9F5]/60 px-3.5 py-2.5 text-sm leading-relaxed text-[#1A1F1C] placeholder:text-[#78827C] focus:border-[#14532D] focus:bg-white focus:ring-2 focus:ring-[#14532D]/20 focus:outline-none"
                  />
                  {errors.pesan && (
                    <p id="err-pesan" className="mt-1.5 text-xs text-[#9A3412]">
                      {errors.pesan}
                    </p>
                  )}
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#14532D] px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Kirim Pesan</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
