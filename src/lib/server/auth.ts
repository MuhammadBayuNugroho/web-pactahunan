import { ActiveContext, RoleId } from "../types";
import { DEFAULT_PERIODS, DEFAULT_UNITS, ROLE_PERMISSIONS_MAP } from "../constants/organization";

/**
 * Utility untuk membuat Hash SHA-256 sederhana untuk password
 */
export async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(`PESANTUN_SALT_${password}`);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}

/**
 * Memverifikasi kecocokan password dengan hash
 */
export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  const computed = await hashPassword(password);
  return computed === hash;
}

export interface LoginParams {
  role: RoleId;
  unitId: string;
  periodId: string;
  password: string;
}

export interface LoginResult {
  success: boolean;
  message: string;
  activeContext?: ActiveContext;
}

/**
 * Mengautentikasi login admin berbasis (Role + Unit + Periode + Password)
 */
export async function authenticateAdmin(params: LoginParams): Promise<LoginResult> {
  const { role, unitId, periodId, password } = params;

  if (!password || password.trim().length === 0) {
    return { success: false, message: "Password / PIN wajib diisi." };
  }

  // 1. Validasi Keberadaan Periode
  const targetPeriod = DEFAULT_PERIODS.find((p) => p.id === periodId);
  if (!targetPeriod) {
    return { success: false, message: "Periode kepengurusan tidak valid." };
  }

  // 2. Validasi Keberadaan Unit
  const targetUnit = DEFAULT_UNITS.find((u) => u.id === unitId || u.name === unitId);
  if (!targetUnit && role !== "SUPER_ADMIN") {
    return { success: false, message: "Unit pimpinan tidak ditemukan." };
  }

  const unitName = targetUnit ? targetUnit.name : "PAC IPNU IPPNU Tahunan";
  const resolvedUnitId = targetUnit ? targetUnit.id : "pac_tahunan";

  // 3. Pengecekan Password / PIN Otorisasi (berbasis environment variable server)
  const validPasswords: Record<RoleId, string[]> = {
    SUPER_ADMIN: [process.env.PASSWORD_SUPER_ADMIN || "super123", process.env.GAS_ADMIN_PIN || "admin1234"],
    ADMIN_PAC: [process.env.PASSWORD_ADMIN_PAC || "pac123", process.env.GAS_ADMIN_PIN || "admin1234"],
    ADMIN_RANTING: [process.env.PASSWORD_ADMIN_RANTING || "ranting123", process.env.GAS_ADMIN_PIN || "admin1234"],
    ADMIN_KOMISARIAT: [process.env.PASSWORD_ADMIN_KOMISARIAT || "komisariat123", process.env.GAS_ADMIN_PIN || "admin1234"],
  };

  const allowedPasswords = validPasswords[role] || ["admin1234"];
  const isPasswordValid = allowedPasswords.includes(password.trim());

  if (!isPasswordValid) {
    return { success: false, message: "Password / PIN otorisasi salah. Akses ditolak." };
  }

  // 4. Konstruksi Active Context Sistem
  const permissions = ROLE_PERMISSIONS_MAP[role] || [];
  const userName =
    role === "SUPER_ADMIN"
      ? "Super Administrator IT"
      : role === "ADMIN_PAC"
      ? "Pimpinan Harian PAC Tahunan"
      : `Admin ${unitName}`;

  const activeContext: ActiveContext = {
    userId: `usr_${resolvedUnitId}_${role.toLowerCase()}`,
    userName,
    role,
    unitId: resolvedUnitId,
    unitName,
    periodId: targetPeriod.id,
    periodName: targetPeriod.name,
    permissions,
    loginTimestamp: new Date().toISOString(),
  };

  return {
    success: true,
    message: "Login berhasil. Selamat datang kembali!",
    activeContext,
  };
}
