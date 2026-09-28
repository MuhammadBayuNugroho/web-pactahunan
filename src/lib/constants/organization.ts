import { Period, Unit, Role, Permission } from "../types";

export const DEFAULT_PERIODS: Period[] = [
  {
    id: "prd_2023_2025",
    name: "2023–2025",
    startYear: 2023,
    endYear: 2025,
    status: "ARCHIVED",
    createdAt: "2023-01-01T00:00:00.000Z",
    updatedAt: "2025-01-01T00:00:00.000Z",
  },
  {
    id: "prd_2025_2027",
    name: "2025–2027",
    startYear: 2025,
    endYear: 2027,
    status: "ACTIVE",
    createdAt: "2025-01-01T00:00:00.000Z",
    updatedAt: "2025-01-01T00:00:00.000Z",
  },
  {
    id: "prd_2027_2029",
    name: "2027–2029",
    startYear: 2027,
    endYear: 2029,
    status: "ARCHIVED",
    createdAt: "2027-01-01T00:00:00.000Z",
    updatedAt: "2027-01-01T00:00:00.000Z",
  },
];

export const PAC_UNIT: Unit = {
  id: "pac_tahunan",
  name: "PAC IPNU IPPNU Tahunan",
  type: "PAC",
  parentId: null,
  code: "PAC-TAHUNAN",
  status: "ACTIVE",
  createdAt: "2025-01-01T00:00:00.000Z",
};

export const RANTING_NAMES = [
  "Kecapi I",
  "Kecapi II",
  "Kecapi III",
  "Tahunan",
  "Mantingan",
  "Langon",
  "Sukodono",
  "Tegalsambi",
  "Petekeyan",
  "Mangunan",
  "Semat",
  "Teluk Awur",
  "Senenan",
  "Krapyak",
  "Platar",
  "Ngabul",
  "Demangan",
];

export const KOMISARIAT_NAMES = [
  "MTs Al Hidayah",
  "MTs Mada Nusantara",
  "MA Mada Nusantara",
  "MTs NU Nahdlatul Fata",
  "MA NU Nahdlatul Fata",
  "MA Masalikil Huda",
  "MA Al Anwar",
  "MTs Al Anwar",
  "MTs Al Ikhlas",
  "MTs Zumratul Wildan",
  "SMK Al Hidayah",
  "MA Zumratul Wildan",
  "MTs Masalikil Huda",
  "MA Mafatihul Akhlaq",
  "MTs Mafatihul Akhlaq",
];

export const DEFAULT_UNITS: Unit[] = [
  PAC_UNIT,
  ...RANTING_NAMES.map((name, idx) => ({
    id: `pr_${name.toLowerCase().replace(/[^a-z0-9]/g, "_")}`,
    name: `PR IPNU IPPNU ${name}`,
    type: "RANTING" as const,
    parentId: "pac_tahunan",
    code: `PR-${String(idx + 1).padStart(2, "0")}`,
    status: "ACTIVE" as const,
    createdAt: "2025-01-01T00:00:00.000Z",
  })),
  ...KOMISARIAT_NAMES.map((name, idx) => ({
    id: `pk_${name.toLowerCase().replace(/[^a-z0-9]/g, "_")}`,
    name: `PK IPNU IPPNU ${name}`,
    type: "KOMISARIAT" as const,
    parentId: "pac_tahunan",
    code: `PK-${String(idx + 1).padStart(2, "0")}`,
    status: "ACTIVE" as const,
    createdAt: "2025-01-01T00:00:00.000Z",
  })),
];

export const DEFAULT_ROLES: Role[] = [
  {
    id: "SUPER_ADMIN",
    name: "Super Admin",
    description: "Pengelola penuh sistem, pengguna, role, unit, dan konfigurasi global.",
  },
  {
    id: "ADMIN_PAC",
    name: "Admin PAC Tahunan",
    description: "Pengelola administrasi, berita, kegiatan, dan monitoring unit se-Kecamatan Tahunan.",
  },
  {
    id: "ADMIN_RANTING",
    name: "Admin Pimpinan Ranting",
    description: "Pengelola profil, kegiatan, dokumen, dan pengajuan administrasi pimpinan ranting desa.",
  },
  {
    id: "ADMIN_KOMISARIAT",
    name: "Admin Pimpinan Komisariat",
    description: "Pengelola profil, kegiatan, dokumen, dan pengajuan administrasi pimpinan komisariat sekolah.",
  },
];

export const DEFAULT_PERMISSIONS: Permission[] = [
  { id: "view_dashboard", name: "Lihat Dashboard", description: "Mengakses dashboard konsol" },
  { id: "manage_news", name: "Kelola Berita", description: "Membuat, merubah, dan menghapus berita" },
  { id: "manage_events", name: "Kelola Kegiatan", description: "Membuat dan mengelola agenda kegiatan" },
  { id: "manage_documents", name: "Kelola Dokumen", description: "Mengunggah dokumen publik/internal" },
  { id: "manage_letters", name: "Kelola Surat", description: "Mengirim dan mengelola pengajuan persuratan" },
  { id: "verify_submission", name: "Verifikasi Pengajuan", description: "Memverifikasi berkas pengajuan unit" },
  { id: "approve_submission", name: "Setujui Pengajuan", description: "Menyetujui permohonan SP / surat" },
  { id: "manage_organization", name: "Kelola Organisasi", description: "Mengatur profil pimpinan dan legalitas" },
  { id: "manage_period", name: "Kelola Periode", description: "Mengubah status aktif periode kepengurusan" },
  { id: "manage_users", name: "Kelola User", description: "Mengatur pengguna dan password admin" },
  { id: "manage_repository", name: "Kelola Repository", description: "Mengatur arsip dokumen digital" },
  { id: "view_activity_logs", name: "Lihat Log Aktivitas", description: "Melihat rekam jejak audit trail" },
  { id: "manage_system", name: "Kelola Sistem Global", description: "Mengakses konfigurasi super admin" },
];

export const ROLE_PERMISSIONS_MAP: Record<string, string[]> = {
  SUPER_ADMIN: DEFAULT_PERMISSIONS.map((p) => p.id),
  ADMIN_PAC: [
    "view_dashboard",
    "manage_news",
    "manage_events",
    "manage_documents",
    "manage_letters",
    "verify_submission",
    "approve_submission",
    "manage_organization",
    "manage_repository",
    "view_activity_logs",
  ],
  ADMIN_RANTING: [
    "view_dashboard",
    "manage_news",
    "manage_events",
    "manage_documents",
    "manage_letters",
    "manage_organization",
  ],
  ADMIN_KOMISARIAT: [
    "view_dashboard",
    "manage_news",
    "manage_events",
    "manage_documents",
    "manage_letters",
    "manage_organization",
  ],
};
