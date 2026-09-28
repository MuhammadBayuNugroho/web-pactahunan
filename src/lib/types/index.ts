/**
 * Core Type Definitions for PESANTUN System
 * Portal Data & Administrasi Terpadu PAC IPNU IPPNU Tahunan
 */

export type RoleId = "SUPER_ADMIN" | "ADMIN_PAC" | "ADMIN_RANTING" | "ADMIN_KOMISARIAT";

export type UnitType = "PAC" | "RANTING" | "KOMISARIAT";

export type PeriodStatus = "ACTIVE" | "ARCHIVED";

export type UnitStatus = "ACTIVE" | "INACTIVE";

export type UserStatus = "ACTIVE" | "INACTIVE";

export type LogAction = 
  | "LOGIN"
  | "LOGOUT"
  | "CREATE"
  | "UPDATE"
  | "DELETE"
  | "SUBMIT"
  | "VERIFY"
  | "APPROVE"
  | "REJECT"
  | "STATUS_CHANGE"
  | "UPLOAD"
  | "PERIOD_CHANGE";

export type LetterStatus = 
  | "DRAFT"
  | "DIAJUKAN"
  | "DIVERIFIKASI"
  | "DISETUJUI"
  | "REVISI"
  | "SELESAI"
  | "DITOLAK";

export type LetterType = 
  | "REKOMENDASI_SP"
  | "UNDANGAN"
  | "PERMOHONAN_KEGIATAN"
  | "SURAT_UMUM";

export interface Period {
  id: string;
  name: string;           // e.g. "2025–2027"
  startYear: number;       // e.g. 2025
  endYear: number;         // e.g. 2027
  status: PeriodStatus;    // "ACTIVE" or "ARCHIVED"
  createdAt: string;
  updatedAt: string;
}

export interface Unit {
  id: string;
  name: string;           // e.g. "PR IPNU IPPNU Mantingan"
  type: UnitType;         // "PAC", "RANTING", "KOMISARIAT"
  parentId: string | null;// "pac_tahunan" or null
  code: string;           // e.g. "PR-01"
  status: UnitStatus;
  createdAt: string;
}

export interface Role {
  id: RoleId;
  name: string;
  description: string;
}

export interface Permission {
  id: string;
  name: string;
  description: string;
}

export interface RolePermission {
  roleId: RoleId;
  permissionId: string;
}

export interface User {
  id: string;
  roleId: RoleId;
  unitId: string;
  status: UserStatus;
  createdAt: string;
  lastLoginAt?: string;
}

export interface ActiveContext {
  userId: string;
  userName: string;
  role: RoleId;
  unitId: string;
  unitName: string;
  periodId: string;
  periodName: string;
  permissions: string[];
  loginTimestamp: string;
}

export interface ActivityLog {
  id: string;
  userId: string;
  roleId: RoleId;
  unitId: string;
  periodId: string;
  action: LogAction;
  module: string;         // e.g. "AUTH", "ADMINISTRASI", "EVENT", "REPOSITORY"
  recordId?: string;
  description: string;
  oldValue?: string;
  newValue?: string;
  ipAddress?: string;
  userAgent?: string;
  createdAt: string;
}

export interface LetterHistory {
  id: string;
  status: LetterStatus;
  note?: string;
  actorName: string;
  actorRole: string;
  createdAt: string;
}

export interface LetterSubmission {
  id: string;
  ticketNumber: string;    // e.g. "REQ-2026-0891"
  type: LetterType;
  banom?: "ipnu" | "ippnu" | "bersama";
  unitName: string;
  unitId?: string;
  periodId: string;
  noSurat: string;
  tglSurat: string;
  senderName: string;
  senderPhone: string;
  perihal: string;
  agenda?: string;
  tempat?: string;
  waktu?: string;
  fileBerkasUrl?: string;
  filePengurusUrl?: string;
  status: LetterStatus;
  catatan?: string;
  history: LetterHistory[];
  createdAt: string;
  updatedAt: string;
}

export interface Member {
  id: string;
  nia?: string;
  nama: string;
  jenisKelamin: "L" | "P";
  unitId: string;
  status: "AKTIF" | "ALUMNI";
  source: "manual" | "sipadu";
  sipaduId?: string;
  createdAt: string;
  updatedAt: string;
}
