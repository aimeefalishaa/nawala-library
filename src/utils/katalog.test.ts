import test from 'node:test';
import assert from 'node:assert/strict';
import { KoleksiItem } from '../types/koleksi';
import {
  CONTOH_KOLEKSI_SEED,
  filterKoleksi,
  filterKoleksiBelumAda,
  formatKoleksiDocument,
  getInisialJudul,
  getKategoriRingkasan,
  getKoleksiTerbaru,
  getWarnaSampul,
  isEmailAdmin,
  sanitizeExternalUrl,
  SEMUA_KATEGORI,
  validateKoleksiForm,
  validateKontakForm,
} from './katalog';

const SAMPLE_ITEMS: KoleksiItem[] = [
  {
    id: 'kol-1',
    judul: 'Sejarah Maritim Nusantara',
    penulis: 'Prof. Dr. Ratna Kusumawardhani',
    tahun: 2024,
    kategori: 'Buku',
    abstrak:
      'Buku ini menelusuri peran pelabuhan niaga di Kepulauan Nusantara pada abad XVI.',
    tautanBerkas: 'https://arsip.nawalalibrary.id/maritim-nusantara.pdf',
    createdAtMs: 1000,
  },
  {
    id: 'kol-2',
    judul: 'Klasifikasi Motif Batik Pesisir Pekalongan',
    penulis: 'Anisa Rahmawati',
    tahun: 2025,
    kategori: 'Skripsi',
    abstrak:
      'Skripsi ini mengembangkan model jaringan saraf konvolusional untuk motif batik Pekalongan.',
    tautanBerkas: 'https://arsip.nawalalibrary.id/batik-pekalongan.pdf',
    createdAtMs: 3000,
  },
  {
    id: 'kol-3',
    judul: 'Dinamika Bahasa Sunda di Ruang Digital',
    penulis: 'Dr. Siti Aminah',
    tahun: 2025,
    kategori: 'Jurnal',
    abstrak:
      'Studi etnografi virtual mengenai alih kode dan ragam bahasa Sunda di media sosial.',
    tautanBerkas: 'https://arsip.nawalalibrary.id/bahasa-sunda.pdf',
    createdAtMs: 2000,
  },
];

test('CONTOH_KOLEKSI_SEED berisi 12 koleksi campuran kategori tahun 2018-2025 yang valid', () => {
  assert.equal(CONTOH_KOLEKSI_SEED.length, 12);

  for (const kat of SEMUA_KATEGORI) {
    const count = CONTOH_KOLEKSI_SEED.filter((item) => item.kategori === kat).length;
    assert.equal(count, 3, `Kategori ${kat} harus berjumlah 3 item contoh`);
  }

  for (const item of CONTOH_KOLEKSI_SEED) {
    assert.ok(
      item.tahun >= 2018 && item.tahun <= 2025,
      `Tahun ${item.tahun} harus di antara 2018 dan 2025`
    );
    const check = validateKoleksiForm({
      judul: item.judul,
      penulis: item.penulis,
      tahun: String(item.tahun),
      kategori: item.kategori,
      abstrak: item.abstrak,
      tautanBerkas: item.tautanBerkas,
    });
    assert.equal(check.valid, true, `Seed "${item.judul}" harus lolos validasi`);
  }
});

test('getInisialJudul dan getWarnaSampul menghasilkan sampul otomatis yang konsisten', () => {
  assert.equal(getInisialJudul('Jejak Perahu Layar di Selat Karimata'), 'JP');
  assert.equal(getInisialJudul('Nusantara'), 'NU');
  assert.equal(getInisialJudul(''), 'NL');

  const warnaA = getWarnaSampul('Jejak Perahu Layar', 'Buku');
  const warnaB = getWarnaSampul('Jejak Perahu Layar', 'Buku');
  assert.deepEqual(warnaA, warnaB);
  assert.ok(warnaA.bg.startsWith('#'));
});

test('filterKoleksiBelumAda mencegah duplikat judul dan penulis saat impor', () => {
  const existing: KoleksiItem[] = [
    {
      id: 'existing-1',
      judul: CONTOH_KOLEKSI_SEED[0].judul.toLowerCase(),
      penulis: CONTOH_KOLEKSI_SEED[0].penulis,
      tahun: CONTOH_KOLEKSI_SEED[0].tahun,
      kategori: CONTOH_KOLEKSI_SEED[0].kategori,
      abstrak: CONTOH_KOLEKSI_SEED[0].abstrak,
      tautanBerkas: CONTOH_KOLEKSI_SEED[0].tautanBerkas,
    },
  ];
  const tersisa = filterKoleksiBelumAda(CONTOH_KOLEKSI_SEED, existing);
  assert.equal(tersisa.length, 11);
  assert.ok(
    tersisa.every((item) => item.judul !== CONTOH_KOLEKSI_SEED[0].judul)
  );
});

test('filterKoleksi menyaring berdasarkan judul, penulis, dan kategori dengan akurat', () => {
  const hasilBatik = filterKoleksi(SAMPLE_ITEMS, { query: 'Batik' });
  assert.equal(hasilBatik.length, 1);
  assert.equal(hasilBatik[0].id, 'kol-2');

  const hasilPenulis = filterKoleksi(SAMPLE_ITEMS, {
    query: 'Ratna Kusumawardhani',
  });
  assert.equal(hasilPenulis.length, 1);
  assert.equal(hasilPenulis[0].kategori, 'Buku');

  const hasilJurnal = filterKoleksi(SAMPLE_ITEMS, { kategori: 'Jurnal' });
  assert.equal(hasilJurnal.length, 1);
  assert.equal(hasilJurnal[0].id, 'kol-3');

  const hasilKosong = filterKoleksi(SAMPLE_ITEMS, { query: 'TidakAdaXYZ' });
  assert.equal(hasilKosong.length, 0);
});

test('getKoleksiTerbaru mengurutkan berdasarkan tahun lalu waktu unggah terbaru', () => {
  const terbaru = getKoleksiTerbaru(SAMPLE_ITEMS, 2);
  assert.equal(terbaru.length, 2);
  assert.equal(terbaru[0].id, 'kol-2');
  assert.equal(terbaru[1].id, 'kol-3');
});

test('getKategoriRingkasan menghitung jumlah per kategori termasuk yang bernilai 0', () => {
  const ringkasan = getKategoriRingkasan(SAMPLE_ITEMS);
  assert.equal(ringkasan.length, 4);
  assert.equal(ringkasan.find((r) => r.kategori === 'Buku')?.jumlah, 1);
  assert.equal(
    ringkasan.find((r) => r.kategori === 'Laporan Penelitian')?.jumlah,
    0
  );
});

test('isEmailAdmin hanya mengizinkan email terverifikasi yang terdaftar sebagai admin', () => {
  assert.equal(isEmailAdmin('aimeefalishaa@gmail.com', true, []), true);
  assert.equal(isEmailAdmin('aimeefalishaa@gmail.com', false, []), false);
  assert.equal(
    isEmailAdmin('pustakawan@kampus.ac.id', true, ['pustakawan@kampus.ac.id']),
    true
  );
  assert.equal(isEmailAdmin('pengunjung@gmail.com', true, []), false);
  assert.equal(isEmailAdmin(null, true, []), false);
});

test('sanitizeExternalUrl menolak skema berbahaya seperti javascript:', () => {
  assert.equal(
    sanitizeExternalUrl('https://arsip.nawalalibrary.id/berkas.pdf'),
    'https://arsip.nawalalibrary.id/berkas.pdf'
  );
  assert.equal(sanitizeExternalUrl('javascript:alert(1)'), null);
  assert.equal(sanitizeExternalUrl('data:text/html,<h1>x</h1>'), null);
});

test('validateKoleksiForm menegakkan aturan skema firebase-blueprint.json', () => {
  const invalid = validateKoleksiForm({
    judul: 'AB',
    penulis: 'X',
    tahun: '3000',
    kategori: 'Buku',
    abstrak: 'Pendek',
    tautanBerkas: 'javascript:alert(1)',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.judul);
  assert.ok(invalid.errors.penulis);
  assert.ok(invalid.errors.tahun);
  assert.ok(invalid.errors.abstrak);
  assert.ok(invalid.errors.tautanBerkas);

  const valid = validateKoleksiForm({
    judul: 'Arsitektur Vernakular Tropis Nusantara',
    penulis: 'Ir. Bagus Setiawan',
    tahun: '2024',
    kategori: 'Buku',
    abstrak:
      'Kajian menyeluruh tentang prinsip kenyamanan termal pada rumah panggung tradisional.',
    tautanBerkas: 'https://arsip.nawalalibrary.id/arsitektur-tropis.pdf',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('validateKontakForm menolak input kosong/tidak valid dan menerima input valid', () => {
  const invalid = validateKontakForm({
    nama: 'A',
    email: 'bukan-email',
    subjek: 'Hi',
    pesan: 'Pendek',
  });
  assert.equal(invalid.valid, false);

  const valid = validateKontakForm({
    nama: 'Sari Wulandari',
    email: 'sari@example.id',
    subjek: 'Permintaan Informasi Koleksi',
    pesan: 'Apakah saya dapat mengakses koleksi skripsi tahun 2025 secara penuh?',
  });
  assert.equal(valid.valid, true);
});

test('formatKoleksiDocument menyertakan metadata utama dan tautan berkas', () => {
  const doc = formatKoleksiDocument(SAMPLE_ITEMS[0]);
  assert.ok(doc.includes(SAMPLE_ITEMS[0].judul));
  assert.ok(doc.includes(SAMPLE_ITEMS[0].tautanBerkas));
  assert.ok(doc.includes('ABSTRAK'));
});
