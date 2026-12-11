import {
  KategoriKoleksi,
  KoleksiFormInput,
  KoleksiItem,
} from '../types/koleksi';

export const PRIMARY_ADMIN_EMAIL = 'aimeefalishaa@gmail.com';

export const SEMUA_KATEGORI: readonly KategoriKoleksi[] = [
  'Buku',
  'Skripsi',
  'Jurnal',
  'Laporan Penelitian',
];

export const KOLEKSI_LIMITS = {
  judulMin: 3,
  judulMax: 240,
  penulisMin: 2,
  penulisMax: 160,
  tahunMin: 1800,
  tahunMax: 2100,
  abstrakMin: 10,
  abstrakMax: 5000,
  tautanMin: 10,
  tautanMax: 1000,
} as const;

export interface SampulStyle {
  bg: string;
  spine: string;
  accent: string;
  text: string;
}

const PALET_SAMPUL: readonly SampulStyle[] = [
  {
    bg: '#14532D',
    spine: '#0D3B1F',
    accent: '#A7C4B2',
    text: '#FBF9F5',
  },
  {
    bg: '#1B4332',
    spine: '#122E22',
    accent: '#B7E4C7',
    text: '#FBF9F5',
  },
  {
    bg: '#244A39',
    spine: '#183327',
    accent: '#D8E5DC',
    text: '#FBF9F5',
  },
  {
    bg: '#2F4838',
    spine: '#203227',
    accent: '#CBDAC9',
    text: '#FBF9F5',
  },
  {
    bg: '#3B4D36',
    spine: '#283524',
    accent: '#DCE5D5',
    text: '#FBF9F5',
  },
  {
    bg: '#1F3A33',
    spine: '#142722',
    accent: '#B9D6CE',
    text: '#FBF9F5',
  },
];

export interface ContohKoleksiSeed {
  judul: string;
  penulis: string;
  tahun: number;
  kategori: KategoriKoleksi;
  abstrak: string;
  tautanBerkas: string;
}

export const CONTOH_KOLEKSI_SEED: readonly ContohKoleksiSeed[] = [
  {
    judul: 'Jejak Perahu Layar di Selat Karimata',
    penulis: 'Dr. Arman Wirawan',
    tahun: 2024,
    kategori: 'Buku',
    abstrak:
      'Monograf sejarah yang mengulas jalur pelayaran rakyat dan tradisi pembuatan perahu kayu di pesisir Kalimantan Barat pada paruh awal abad ke-20.',
    tautanBerkas:
      'https://arsip.nawalalibrary.id/buku/jejak-perahu-layar-karimata.pdf',
  },
  {
    judul: 'Arsitektur Rumah Panggung Lembah Kerinci',
    penulis: 'Ir. Larasati Kusuma',
    tahun: 2021,
    kategori: 'Buku',
    abstrak:
      'Dokumentasi struktur sambungan kayu tahan gempa dan tata ruang komunal pada rumah adat larik di dataran tinggi Kerinci.',
    tautanBerkas:
      'https://arsip.nawalalibrary.id/buku/arsitektur-rumah-panggung-kerinci.pdf',
  },
  {
    judul: 'Pengantar Ekologi Lahan Basah Tropis',
    penulis: 'Prof. Bramantyo Hadi',
    tahun: 2019,
    kategori: 'Buku',
    abstrak:
      'Buku ajar mengenai dinamika hidrologi rawa gambut, keanekaragaman vegetasi endemik, dan strategi pemulihan ekosistem pesisir.',
    tautanBerkas:
      'https://arsip.nawalalibrary.id/buku/ekologi-lahan-basah-tropis.pdf',
  },
  {
    judul: 'Klasifikasi Motif Tenun Ikat Sumba Timur Menggunakan Jaringan Saraf Tiruan',
    penulis: 'Nadia Puspita Sari',
    tahun: 2025,
    kategori: 'Skripsi',
    abstrak:
      'Penelitian ini merancang model pengenalan citra untuk mengidentifikasi delapan motif tradisional tenun ikat Sumba sebagai alat bantu arsip museum.',
    tautanBerkas:
      'https://arsip.nawalalibrary.id/skripsi/klasifikasi-tenun-ikat-sumba.pdf',
  },
  {
    judul: 'Rancang Bangun Sensor Kelembapan Tanah Lahan Kering Gunungkidul',
    penulis: 'Bagas Prakoso',
    tahun: 2023,
    kategori: 'Skripsi',
    abstrak:
      'Perancangan sistem irigasi tetes bertenaga surya yang menghemat penggunaan air hingga 38 persen pada budidaya palawija musim kemarau.',
    tautanBerkas:
      'https://arsip.nawalalibrary.id/skripsi/sensor-kelembapan-gunungkidul.pdf',
  },
  {
    judul: 'Analisis Keterbacaan Buku Teks Sejarah Sekolah Menengah Pertama',
    penulis: 'Putri Ayuningtyas',
    tahun: 2020,
    kategori: 'Skripsi',
    abstrak:
      'Kajian linguistik terapan mengenai tingkat kompleksitas kalimat dan pemahaman konsep kronologi sejarah pada buku ajar kelas VIII.',
    tautanBerkas:
      'https://arsip.nawalalibrary.id/skripsi/keterbacaan-buku-teks-sejarah.pdf',
  },
  {
    judul: 'Dinamika Alih Kode Bahasa Banjar di Forum Komunitas Daring',
    penulis: 'Dr. Suryani Rahman & Teguh Santosa',
    tahun: 2025,
    kategori: 'Jurnal',
    abstrak:
      'Artikel etnografi digital yang menelaah perpaduan kosakata bahasa Banjar dan bahasa Indonesia dalam interaksi generasi muda di ruang virtual.',
    tautanBerkas:
      'https://arsip.nawalalibrary.id/jurnal/alih-kode-bahasa-banjar.pdf',
  },
  {
    judul: 'Potensi Mikroalga Teluk Ambon sebagai Bahan Baku Bioenergi Lokal',
    penulis: 'Dr. Hendra Kusnadi',
    tahun: 2022,
    kategori: 'Jurnal',
    abstrak:
      'Pengujian laju pertumbuhan dan kandungan lipid tiga galur mikroalga laut endemik perairan Maluku dalam fotobioreaktor skala laboratorium.',
    tautanBerkas:
      'https://arsip.nawalalibrary.id/jurnal/mikroalga-teluk-ambon.pdf',
  },
  {
    judul: 'Kelembagaan Koperasi Petani Kopi Flores dalam Rantai Ekspor',
    penulis: 'Rina Marlina, M.Si.',
    tahun: 2018,
    kategori: 'Jurnal',
    abstrak:
      'Studi ekonomi perdesaan mengenai peran koperasi produsen dalam menjaga konsistensi mutu biji kopi arabika Bajawa dan akses pasar langsung.',
    tautanBerkas:
      'https://arsip.nawalalibrary.id/jurnal/koperasi-kopi-flores.pdf',
  },
  {
    judul: 'Kajian Ketahanan Pangan Keluarga Nelayan Pesisir Utara Jawa',
    penulis: 'Pusat Studi Agraria Nawala',
    tahun: 2025,
    kategori: 'Laporan Penelitian',
    abstrak:
      'Survei terhadap 480 rumah tangga pesisir mengenai dampak banjir rob musiman terhadap pendapatan harian serta strategi lumbung pangan desa.',
    tautanBerkas:
      'https://arsip.nawalalibrary.id/laporan/ketahanan-pangan-pantura.pdf',
  },
  {
    judul: 'Pemetaan Indeks Literasi Digital Pelajar di Wilayah Kepulauan Riau',
    penulis: 'Balai Riset Pendidikan Nusantara',
    tahun: 2024,
    kategori: 'Laporan Penelitian',
    abstrak:
      'Laporan survei lapangan yang mengukur kecakapan verifikasi informasi ilmiah dan keamanan data pribadi di kalangan pelajar tingkat menengah.',
    tautanBerkas:
      'https://arsip.nawalalibrary.id/laporan/literasi-digital-kepri.pdf',
  },
  {
    judul: 'Evaluasi Kualitas Air Sungai Brantas Hulu Pasca Reboisasi Lereng',
    penulis: 'Lembaga Kajian Hidrologi Timur',
    tahun: 2019,
    kategori: 'Laporan Penelitian',
    abstrak:
      'Pemantauan lima tahunan parameter oksigen terlarut dan kekeruhan di 14 titik pantau daerah aliran sungai hulu Jawa Timur.',
    tautanBerkas:
      'https://arsip.nawalalibrary.id/laporan/kualitas-air-brantas-hulu.pdf',
  },
];

export interface FilterKoleksiOptions {
  query?: string;
  kategori?: KategoriKoleksi | 'Semua';
}

export interface KategoriRingkasan {
  kategori: KategoriKoleksi;
  jumlah: number;
  deskripsi: string;
}

export interface KontakFormData {
  nama: string;
  email: string;
  subjek: string;
  pesan: string;
}

export interface KontakValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof KontakFormData, string>>;
}

export interface KoleksiValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof KoleksiFormInput, string>>;
}

const DESKRIPSI_KATEGORI: Record<KategoriKoleksi, string> = {
  Buku: 'Monograf, kajian sejarah, arsitektur, dan pemikiran ekologi Nusantara.',
  Skripsi:
    'Karya ilmiah sarjana terkurasi dari berbagai perguruan tinggi Indonesia.',
  Jurnal: 'Artikel penelitian berkala yang telah melalui penelaahan sejawat.',
  'Laporan Penelitian':
    'Dokumentasi riset lapangan, kebijakan publik, dan kajian lingkungan.',
};

/**
 * Menghasilkan 1-2 huruf inisial judul untuk sampul otomatis blok warna.
 */
export function getInisialJudul(judul: string): string {
  const kata = judul
    .trim()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .split(/\s+/)
    .filter(Boolean);

  if (kata.length === 0) {
    return 'NL';
  }
  if (kata.length === 1) {
    return kata[0].slice(0, 2).toUpperCase();
  }
  return `${kata[0][0]}${kata[1][0]}`.toUpperCase();
}

/**
 * Memilih warna blok sampul secara deterministik dari judul dan kategori.
 */
export function getWarnaSampul(
  judul: string,
  kategori: KategoriKoleksi
): SampulStyle {
  const key = `${kategori}:${judul.trim().toLowerCase()}`;
  let hash = 0;
  for (let i = 0; i < key.length; i += 1) {
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  }
  return PALET_SAMPUL[hash % PALET_SAMPUL.length];
}

/**
 * Menyaring koleksi contoh agar tidak menduplikasi judul & penulis yang sudah ada.
 */
export function filterKoleksiBelumAda(
  kandidat: readonly ContohKoleksiSeed[],
  existingItems: readonly KoleksiItem[]
): ContohKoleksiSeed[] {
  const kunciAda = new Set(
    existingItems.map(
      (item) =>
        `${item.judul.trim().toLowerCase()}::${item.penulis.trim().toLowerCase()}`
    )
  );

  return kandidat.filter((item) => {
    const key = `${item.judul.trim().toLowerCase()}::${item.penulis.trim().toLowerCase()}`;
    return !kunciAda.has(key);
  });
}

/**
 * Menentukan apakah email terverifikasi termasuk admin.
 */
export function isEmailAdmin(
  email: string | null | undefined,
  emailVerified: boolean | undefined,
  adminEmails: readonly string[]
): boolean {
  if (!email || !emailVerified) {
    return false;
  }
  const normalized = email.trim().toLowerCase();
  if (normalized === PRIMARY_ADMIN_EMAIL) {
    return true;
  }
  return adminEmails.some(
    (adminEmail) => adminEmail.trim().toLowerCase() === normalized
  );
}

/**
 * Memastikan tautan berkas hanya memakai protokol http atau https yang aman.
 */
export function sanitizeExternalUrl(url: string): string | null {
  const trimmed = url.trim();
  if (!/^https?:\/\/.+/i.test(trimmed)) {
    return null;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Menyaring koleksi berdasarkan kata kunci (judul, penulis, abstrak)
 * dan kategori yang dipilih.
 */
export function filterKoleksi(
  items: readonly KoleksiItem[],
  options: FilterKoleksiOptions = {}
): KoleksiItem[] {
  const normalizedQuery = (options.query ?? '').trim().toLowerCase();
  const kategori = options.kategori ?? 'Semua';

  return items.filter((item) => {
    const matchKategori = kategori === 'Semua' || item.kategori === kategori;
    if (!matchKategori) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [item.judul, item.penulis, item.kategori, item.abstrak]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

/**
 * Mengambil koleksi terbaru yang diurutkan berdasarkan tahun terbit
 * lalu waktu unggah terbaru di Firestore.
 */
export function getKoleksiTerbaru(
  items: readonly KoleksiItem[],
  limit = 4
): KoleksiItem[] {
  return [...items]
    .sort((a, b) => {
      if (b.tahun !== a.tahun) {
        return b.tahun - a.tahun;
      }
      return (b.createdAtMs ?? 0) - (a.createdAtMs ?? 0);
    })
    .slice(0, Math.max(0, limit));
}

/**
 * Menghitung ringkasan jumlah koleksi untuk setiap kategori.
 */
export function getKategoriRingkasan(
  items: readonly KoleksiItem[]
): KategoriRingkasan[] {
  return SEMUA_KATEGORI.map((kategori) => ({
    kategori,
    jumlah: items.filter((item) => item.kategori === kategori).length,
    deskripsi: DESKRIPSI_KATEGORI[kategori],
  }));
}

/**
 * Memvalidasi input koleksi admin sesuai batasan skema firebase-blueprint.json.
 */
export function validateKoleksiForm(
  input: KoleksiFormInput
): KoleksiValidationResult {
  const errors: Partial<Record<keyof KoleksiFormInput, string>> = {};
  const judul = input.judul.trim();
  const penulis = input.penulis.trim();
  const tahunNum = Number(input.tahun.trim());
  const abstrak = input.abstrak.trim();
  const tautan = input.tautanBerkas.trim();

  if (
    judul.length < KOLEKSI_LIMITS.judulMin ||
    judul.length > KOLEKSI_LIMITS.judulMax
  ) {
    errors.judul = `Judul harus antara ${KOLEKSI_LIMITS.judulMin} hingga ${KOLEKSI_LIMITS.judulMax} karakter.`;
  }

  if (
    penulis.length < KOLEKSI_LIMITS.penulisMin ||
    penulis.length > KOLEKSI_LIMITS.penulisMax
  ) {
    errors.penulis = `Nama penulis harus antara ${KOLEKSI_LIMITS.penulisMin} hingga ${KOLEKSI_LIMITS.penulisMax} karakter.`;
  }

  if (
    !input.tahun.trim() ||
    !Number.isInteger(tahunNum) ||
    tahunNum < KOLEKSI_LIMITS.tahunMin ||
    tahunNum > KOLEKSI_LIMITS.tahunMax
  ) {
    errors.tahun = `Tahun terbit harus berupa angka bulat ${KOLEKSI_LIMITS.tahunMin}–${KOLEKSI_LIMITS.tahunMax}.`;
  }

  if (!SEMUA_KATEGORI.includes(input.kategori)) {
    errors.kategori = 'Pilih salah satu kategori koleksi yang tersedia.';
  }

  if (
    abstrak.length < KOLEKSI_LIMITS.abstrakMin ||
    abstrak.length > KOLEKSI_LIMITS.abstrakMax
  ) {
    errors.abstrak = `Abstrak harus antara ${KOLEKSI_LIMITS.abstrakMin} hingga ${KOLEKSI_LIMITS.abstrakMax} karakter.`;
  }

  if (
    tautan.length < KOLEKSI_LIMITS.tautanMin ||
    tautan.length > KOLEKSI_LIMITS.tautanMax ||
    !sanitizeExternalUrl(tautan)
  ) {
    errors.tautanBerkas =
      'Tautan berkas harus berupa URL valid yang diawali https:// atau http://.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Memvalidasi formulir kontak di sisi klien dengan pesan berbahasa Indonesia.
 */
export function validateKontakForm(
  data: KontakFormData
): KontakValidationResult {
  const errors: Partial<Record<keyof KontakFormData, string>> = {};

  if (!data.nama.trim() || data.nama.trim().length < 2) {
    errors.nama = 'Nama lengkap minimal terdiri dari 2 karakter.';
  }

  const emailTrimmed = data.email.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailTrimmed) {
    errors.email = 'Alamat email wajib diisi.';
  } else if (!emailRegex.test(emailTrimmed)) {
    errors.email = 'Format alamat email belum valid.';
  }

  if (!data.subjek.trim() || data.subjek.trim().length < 4) {
    errors.subjek = 'Subjek pesan minimal 4 karakter.';
  }

  if (!data.pesan.trim() || data.pesan.trim().length < 10) {
    errors.pesan =
      'Isi pesan minimal 10 karakter agar tim kami dapat membantu.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Membentuk konten teks ringkas untuk diunduh dari halaman detail koleksi.
 */
export function formatKoleksiDocument(item: KoleksiItem): string {
  const garis = '============================================================';
  return [
    'NAWALA LIBRARY — DOKUMEN RINGKASAN KOLEKSI DIGITAL',
    garis,
    `ID Koleksi   : ${item.id}`,
    `Judul        : ${item.judul}`,
    `Penulis      : ${item.penulis}`,
    `Kategori     : ${item.kategori}`,
    `Tahun Terbit : ${item.tahun}`,
    `Tautan Berkas: ${item.tautanBerkas}`,
    '',
    'ABSTRAK',
    '------------------------------------------------------------',
    item.abstrak,
    '',
    garis,
    'Sumber: Nawala Library (Perpustakaan Digital Nusantara)',
  ].join('\n');
}
