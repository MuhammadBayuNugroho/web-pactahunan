import { ActivityLog, LogAction, RoleId } from "../types";

export interface CreateLogParams {
  userId: string;
  roleId: RoleId;
  unitId: string;
  periodId: string;
  action: LogAction;
  module: string;
  recordId?: string;
  description: string;
  oldValue?: string;
  newValue?: string;
  ipAddress?: string;
  userAgent?: string;
}

/**
 * Membuat objek ActivityLog immutable dengan ID unik dan timestamp ISO
 */
export function createLogEntry(params: CreateLogParams): ActivityLog {
  return {
    id: `log_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    userId: params.userId,
    roleId: params.roleId,
    unitId: params.unitId,
    periodId: params.periodId,
    action: params.action,
    module: params.module,
    recordId: params.recordId || "",
    description: params.description,
    oldValue: params.oldValue || "",
    newValue: params.newValue || "",
    ipAddress: params.ipAddress || "127.0.0.1",
    userAgent: params.userAgent || "Web Browser",
    createdAt: new Date().toISOString(),
  };
}

/**
 * Menyimpan Activity Log ke Google Apps Script backend
 */
export async function sendActivityLog(log: ActivityLog): Promise<boolean> {
  if (typeof window === "undefined") return false;

  try {
    const res = await fetch("/api/gas", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...log,
        logAction: log.action,
        action: "logActivity",
      }),
    });
    return res.ok;
  } catch (err) {
    console.error("Gagal mengirim activity log ke server:", err);
    return false;
  }
}
