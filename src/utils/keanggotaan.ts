import {
  DaftarAnggotaInput,
  EditProfilAnggotaInput,
  MemberProfile,
  StatusAnggota,
} from '../types/keanggotaan';

export const MEMBER_LIMITS = {
  namaMin: 2,
  namaMax: 120,
  identitasMin: 4,
  identitasMax: 40,
  teleponMin: 6,
  teleponMax: 25,
  instansiMin: 2,
  instansiMax: 120,
} as const;

export const SEMUA_STATUS_ANGGOTA: readonly StatusAnggota[] = [
  'menunggu',
  'aktif',
  'ditolak',
  'dinonaktifkan',
];

export interface StatusAnggotaMeta {
  status: StatusAnggota;
  label: string;
  keteranganProfil: string;
  textColorClass: string;
  surfaceClass: string;
  borderClass: string;
}

export const STATUS_ANGGOTA_META: Record<StatusAnggota, StatusAnggotaMeta> = {
  menunggu: {
    status: 'menunggu',
    label: 'Menunggu Verifikasi',
    keteranganProfil:
      'Pendaftaran keanggotaan Anda sedang ditinjau oleh pustakawan admin.',
    textColorClass: 'text-[#78350F]',
    surfaceClass: 'bg-[#FEF7EC]',
    borderClass: 'border-[#D97706]/30',
  },
  aktif: {
    status: 'aktif',
    label: 'Aktif',
    keteranganProfil:
      'Keanggotaan Anda telah disetujui dan berstatus aktif di Nawala Library.',
    textColorClass: 'text-[#14532D]',
    surfaceClass: 'bg-[#E9F2EC]',
    borderClass: 'border-[#14532D]/25',
  },
  ditolak: {
    status: 'ditolak',
    label: 'Ditolak',
    keteranganProfil:
      'Permohonan keanggotaan Anda belum dapat disetujui. Periksa kelengkapan data atau hubungi layanan perpustakaan.',
    textColorClass: 'text-[#9A3412]',
    surfaceClass: 'bg-[#FEF2F2]',
    borderClass: 'border-[#9A3412]/30',
  },
  dinonaktifkan: {
    status: 'dinonaktifkan',
    label: 'Dinonaktifkan',
    keteranganProfil:
      'Status keanggotaan Anda saat ini dinonaktifkan oleh admin. Hubungi pustakawan untuk pengaktifan kembali.',
    textColorClass: 'text-[#4B554F]',
    surfaceClass: 'bg-[#F2EFE8]',
    borderClass: 'border-[#D4CEC2]',
  },
};

export function parseStatusAnggota(raw: unknown): StatusAnggota {
  if (
    typeof raw === 'string' &&
    (SEMUA_STATUS_ANGGOTA as readonly string[]).includes(raw)
  ) {
    return raw as StatusAnggota;
  }
  return 'menunggu';
}

export interface DaftarAnggotaValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof DaftarAnggotaInput, string>>;
}

export interface EditProfilValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof EditProfilAnggotaInput, string>>;
}

export function validateDaftarAnggotaForm(
  input: DaftarAnggotaInput
): DaftarAnggotaValidationResult {
  const errors: Partial<Record<keyof DaftarAnggotaInput, string>> = {};

  const nama = input.namaLengkap.trim();
  const identitas = input.nomorIdentitas.trim();
  const telepon = input.nomorTelepon.trim();
  const instansi = input.instansi.trim();

  if (
    nama.length < MEMBER_LIMITS.namaMin ||
    nama.length > MEMBER_LIMITS.namaMax
  ) {
    errors.namaLengkap = `Nama lengkap harus antara ${MEMBER_LIMITS.namaMin} hingga ${MEMBER_LIMITS.namaMax} karakter.`;
  }

  if (
    identitas.length < MEMBER_LIMITS.identitasMin ||
    identitas.length > MEMBER_LIMITS.identitasMax
  ) {
    errors.nomorIdentitas = `NIM/NIK harus antara ${MEMBER_LIMITS.identitasMin} hingga ${MEMBER_LIMITS.identitasMax} karakter.`;
  } else if (!/^[a-zA-Z0-9.\-/ ]+$/.test(identitas)) {
    errors.nomorIdentitas =
      'NIM/NIK hanya boleh berisi huruf, angka, titik, spasi, atau tanda hubung.';
  }

  const digitTelepon = telepon.replace(/\D/g, '');
  if (
    telepon.length < MEMBER_LIMITS.teleponMin ||
    telepon.length > MEMBER_LIMITS.teleponMax ||
    !/^[+\d\s()-]+$/.test(telepon) ||
    digitTelepon.length < 6
  ) {
    errors.nomorTelepon = `Nomor telepon tidak valid (minimal 6 digit, maksimal ${MEMBER_LIMITS.teleponMax} karakter).`;
  }

  if (
    instansi.length < MEMBER_LIMITS.instansiMin ||
    instansi.length > MEMBER_LIMITS.instansiMax
  ) {
    errors.instansi = `Instansi atau kelas harus antara ${MEMBER_LIMITS.instansiMin} hingga ${MEMBER_LIMITS.instansiMax} karakter.`;
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateProfilAnggotaForm(
  input: EditProfilAnggotaInput
): EditProfilValidationResult {
  const errors: Partial<Record<keyof EditProfilAnggotaInput, string>> = {};

  const nama = input.namaLengkap.trim();
  const telepon = input.nomorTelepon.trim();
  const instansi = input.instansi.trim();

  if (
    nama.length < MEMBER_LIMITS.namaMin ||
    nama.length > MEMBER_LIMITS.namaMax
  ) {
    errors.namaLengkap = `Nama lengkap harus antara ${MEMBER_LIMITS.namaMin} hingga ${MEMBER_LIMITS.namaMax} karakter.`;
  }

  const digitTelepon = telepon.replace(/\D/g, '');
  if (
    telepon.length < MEMBER_LIMITS.teleponMin ||
    telepon.length > MEMBER_LIMITS.teleponMax ||
    !/^[+\d\s()-]+$/.test(telepon) ||
    digitTelepon.length < 6
  ) {
    errors.nomorTelepon = `Nomor telepon tidak valid (minimal 6 digit, maksimal ${MEMBER_LIMITS.teleponMax} karakter).`;
  }

  if (
    instansi.length < MEMBER_LIMITS.instansiMin ||
    instansi.length > MEMBER_LIMITS.instansiMax
  ) {
    errors.instansi = `Instansi atau kelas harus antara ${MEMBER_LIMITS.instansiMin} hingga ${MEMBER_LIMITS.instansiMax} karakter.`;
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export interface FilterAnggotaOptions {
  query?: string;
  status?: StatusAnggota | 'Semua';
}

export function filterAnggota(
  members: readonly MemberProfile[],
  options: FilterAnggotaOptions = {}
): MemberProfile[] {
  const q = (options.query ?? '').trim().toLowerCase();
  const status = options.status ?? 'Semua';

  return [...members]
    .filter((m) => {
      if (status !== 'Semua' && m.status !== status) {
        return false;
      }
      if (!q) {
        return true;
      }
      const haystack = [
        m.namaLengkap,
        m.nomorIdentitas,
        m.email,
        m.nomorTelepon,
        m.instansi,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    })
    .sort((a, b) => (b.createdAtMs ?? 0) - (a.createdAtMs ?? 0));
}

export interface RingkasanStatusAnggota {
  semua: number;
  menunggu: number;
  aktif: number;
  ditolak: number;
  dinonaktifkan: number;
}

export function getRingkasanStatusAnggota(
  members: readonly MemberProfile[]
): RingkasanStatusAnggota {
  const counts: RingkasanStatusAnggota = {
    semua: members.length,
    menunggu: 0,
    aktif: 0,
    ditolak: 0,
    dinonaktifkan: 0,
  };

  for (const m of members) {
    counts[m.status] += 1;
  }

  return counts;
}

export function formatTanggalKeanggotaan(ms?: number): string {
  if (!ms) {
    return 'Baru saja';
  }
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(ms));
}
