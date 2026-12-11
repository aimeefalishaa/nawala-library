export type KategoriKoleksi =
  | 'Buku'
  | 'Skripsi'
  | 'Jurnal'
  | 'Laporan Penelitian';

export interface KoleksiItem {
  id: string;
  judul: string;
  penulis: string;
  tahun: number;
  kategori: KategoriKoleksi;
  abstrak: string;
  tautanBerkas: string;
  createdAtMs?: number;
  updatedAtMs?: number;
  createdByUid?: string;
}

export interface KoleksiFormInput {
  judul: string;
  penulis: string;
  tahun: string;
  kategori: KategoriKoleksi;
  abstrak: string;
  tautanBerkas: string;
}

export interface AdminEntry {
  email: string;
  nama: string;
  addedAtMs?: number;
  addedByUid?: string;
}
