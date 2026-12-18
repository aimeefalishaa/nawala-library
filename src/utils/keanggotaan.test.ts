import test from 'node:test';
import assert from 'node:assert/strict';
import { MemberProfile } from '../types/keanggotaan';
import {
  filterAnggota,
  formatTanggalKeanggotaan,
  getRingkasanStatusAnggota,
  parseStatusAnggota,
  STATUS_ANGGOTA_META,
  validateDaftarAnggotaForm,
  validateProfilAnggotaForm,
} from './keanggotaan';

const SAMPLE_MEMBERS: MemberProfile[] = [
  {
    uid: 'uid-1',
    email: 'budi.santoso@kampus.ac.id',
    namaLengkap: 'Budi Santoso',
    nomorIdentitas: '2205113001',
    nomorTelepon: '081234567890',
    instansi: 'Fakultas Ilmu Budaya UI',
    status: 'menunggu',
    createdAtMs: 1000,
  },
  {
    uid: 'uid-2',
    email: 'siti.rahma@sma1.sch.id',
    namaLengkap: 'Siti Rahmawati',
    nomorIdentitas: '3171045501990002',
    nomorTelepon: '+6285611223344',
    instansi: 'XII IPA 2 - SMAN 1 Yogyakarta',
    status: 'aktif',
    createdAtMs: 3000,
  },
  {
    uid: 'uid-3',
    email: 'ardi.pratama@mail.id',
    namaLengkap: 'Ardi Pratama',
    nomorIdentitas: '21098871',
    nomorTelepon: '08199887766',
    instansi: 'Politeknik Negeri Bandung',
    status: 'ditolak',
    createdAtMs: 2000,
  },
  {
    uid: 'uid-4',
    email: 'rina.putri@mail.id',
    namaLengkap: 'Rina Putri',
    nomorIdentitas: '20014455',
    nomorTelepon: '082112233445',
    instansi: 'Institut Teknologi Sepuluh Nopember',
    status: 'dinonaktifkan',
    createdAtMs: 1500,
  },
];

test('validateDaftarAnggotaForm menerima data lengkap valid dan menolak input tidak valid', () => {
  const invalid = validateDaftarAnggotaForm({
    namaLengkap: 'A',
    nomorIdentitas: '12',
    nomorTelepon: 'abc',
    instansi: 'X',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.namaLengkap);
  assert.ok(invalid.errors.nomorIdentitas);
  assert.ok(invalid.errors.nomorTelepon);
  assert.ok(invalid.errors.instansi);

  const valid = validateDaftarAnggotaForm({
    namaLengkap: 'Budi Santoso',
    nomorIdentitas: '2205113001',
    nomorTelepon: '0812-3456-7890',
    instansi: 'Universitas Padjadjaran',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('validateProfilAnggotaForm memvalidasi nama, telepon, dan instansi tanpa mengubah status', () => {
  const invalid = validateProfilAnggotaForm({
    namaLengkap: '',
    nomorTelepon: '123',
    instansi: '',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.namaLengkap);
  assert.ok(invalid.errors.nomorTelepon);
  assert.ok(invalid.errors.instansi);

  const valid = validateProfilAnggotaForm({
    namaLengkap: 'Siti Rahmawati, S.S.',
    nomorTelepon: '+62 856 1122 3344',
    instansi: 'SMAN 1 Yogyakarta',
  });
  assert.equal(valid.valid, true);
});

test('filterAnggota menyaring berdasarkan nama, NIM/NIK, instansi, dan status serta mengurutkan terbaru', () => {
  const semua = filterAnggota(SAMPLE_MEMBERS);
  assert.equal(semua.length, 4);
  assert.equal(semua[0].uid, 'uid-2');

  const hasilAktif = filterAnggota(SAMPLE_MEMBERS, { status: 'aktif' });
  assert.equal(hasilAktif.length, 1);
  assert.equal(hasilAktif[0].namaLengkap, 'Siti Rahmawati');

  const hasilNik = filterAnggota(SAMPLE_MEMBERS, { query: '2205113001' });
  assert.equal(hasilNik.length, 1);
  assert.equal(hasilNik[0].uid, 'uid-1');

  const hasilInstansi = filterAnggota(SAMPLE_MEMBERS, { query: 'bandung' });
  assert.equal(hasilInstansi.length, 1);
  assert.equal(hasilInstansi[0].uid, 'uid-3');
});

test('getRingkasanStatusAnggota menghitung jumlah setiap status anggota', () => {
  const ringkasan = getRingkasanStatusAnggota(SAMPLE_MEMBERS);
  assert.deepEqual(ringkasan, {
    semua: 4,
    menunggu: 1,
    aktif: 1,
    ditolak: 1,
    dinonaktifkan: 1,
  });
});

test('parseStatusAnggota dan STATUS_ANGGOTA_META menangani seluruh status resmi', () => {
  assert.equal(parseStatusAnggota('aktif'), 'aktif');
  assert.equal(parseStatusAnggota('status-palsu'), 'menunggu');
  assert.equal(STATUS_ANGGOTA_META.menunggu.label, 'Menunggu Verifikasi');
  assert.equal(STATUS_ANGGOTA_META.dinonaktifkan.label, 'Dinonaktifkan');
  assert.ok(formatTanggalKeanggotaan(1700000000000).length > 5);
  assert.equal(formatTanggalKeanggotaan(undefined), 'Baru saja');
});
