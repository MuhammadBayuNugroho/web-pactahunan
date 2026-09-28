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
export async function sendActivityLog(log: ActivityLog, scriptUrl?: string): Promise<boolean> {
  const url =
    scriptUrl ||
    (typeof window !== "undefined"
      ? localStorage.getItem("appsScriptUrl") || ""
      : "https://script.google.com/macros/s/AKfycbwkcijUZyu64TO2Z_aIf3qxr3bnrlj3YNFS2kOHm1yNmU2c6_aTzLhrySrSTwM_3clH/exec");

  if (!url) return false;

  try {
    await fetch(url, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...log,
        logAction: log.action,
        action: "logActivity",
      }),
    });
    return true;
  } catch (err) {
    console.error("Gagal mengirim activity log ke server:", err);
    return false;
  }
}
