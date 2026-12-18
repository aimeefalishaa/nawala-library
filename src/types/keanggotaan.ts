export type StatusAnggota =
  | 'menunggu'
  | 'aktif'
  | 'ditolak'
  | 'dinonaktifkan';

export interface MemberProfile {
  uid: string;
  email: string;
  namaLengkap: string;
  nomorIdentitas: string;
  nomorTelepon: string;
  instansi: string;
  status: StatusAnggota;
  createdAtMs?: number;
  updatedAtMs?: number;
}

export interface DaftarAnggotaInput {
  namaLengkap: string;
  nomorIdentitas: string;
  nomorTelepon: string;
  instansi: string;
}

export interface EditProfilAnggotaInput {
  namaLengkap: string;
  nomorTelepon: string;
  instansi: string;
}
