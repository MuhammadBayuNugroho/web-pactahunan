"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import {
  getSpData,
  SpItem,
  MakestaItem,
  BeritaItem,
  KomentarItem,
  RepoItem,
  SettingsObj,
  AdministrasiItem,
  AgendaItem,
  mockSpData,
  mockMakestaData,
  mockBeritaData,
  mockRepoData,
} from "@/lib/api/client";
import { ActiveContext, ActivityLog, Period, RoleId, Unit } from "@/lib/types";
import { DEFAULT_PERIODS, DEFAULT_UNITS } from "@/lib/constants/organization";
import { createLogEntry, sendActivityLog } from "@/lib/server/activityLogger";

export type Role = "guest" | "anggota" | "admin_komisariat" | "admin_ranting" | "admin_pac" | "super_admin" | RoleId;

export interface User {
  name: string;
  role: Role;
  pimpinan?: string; // e.g. "Mantingan", "SMK NU Tahunan", or "PAC"
  activeContext?: ActiveContext;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: "info" | "warning" | "success" | "danger";
  timestamp: Date;
  read: boolean;
}

export interface AppData {
  ipnu: SpItem[];
  ippnu: SpItem[];
  makesta: MakestaItem[];
  berita: BeritaItem[];
  komentar: KomentarItem[];
  settings: SettingsObj;
  repository: RepoItem[];
  administrasi: AdministrasiItem[];
  agenda: AgendaItem[];
}

const DEFAULT_APP_DATA: AppData = {
  ipnu: mockSpData.ipnu,
  ippnu: mockSpData.ippnu,
  makesta: mockMakestaData,
  berita: mockBeritaData,
  komentar: [],
  settings: {},
  repository: mockRepoData,
  administrasi: [],
  agenda: [],
};

interface AppContextType {
  user: User | null;
  activeContext: ActiveContext | null;
  periods: Period[];
  activePeriod: Period;
  units: Unit[];
  activityLogs: ActivityLog[];
  appsScriptUrl: string;
  setAppsScriptUrl: (url: string) => void;
  login: (
    passwordOrPin: string,
    pimpinanOrUnitId?: string,
    roleOrRoleType?: Role,
    periodId?: string
  ) => Promise<boolean>;
  logout: () => void;
  setActivePeriod: (periodId: string) => void;
  notifications: AppNotification[];
  addNotification: (title: string, message: string, type: AppNotification["type"]) => void;
  markAllNotificationsAsRead: () => void;
  stats: {
    totalKader: number;
    totalRanting: number;
    totalKomisariat: number;
    totalMakesta: number;
    kaderIpnu: number;
    kaderIppnu: number;
  };
  setStats: React.Dispatch<React.SetStateAction<AppContextType["stats"]>>;
  toast: { title: string; message: string; show: boolean; type: "success" | "error" | "info" } | null;
  showToast: (title: string, message: string, type?: "success" | "error" | "info") => void;
  hideToast: () => void;
  // Global data cache — fetched once on app mount
  appData: AppData;
  dataLoading: boolean;
  dataLoaded: boolean;
  refreshData: () => Promise<void>;
  logActivity: (
    action: ActivityLog["action"],
    module: string,
    description: string,
    oldValue?: string,
    newValue?: string
  ) => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [activeContext, setActiveContext] = useState<ActiveContext | null>(null);
  const [periods, setPeriods] = useState<Period[]>(DEFAULT_PERIODS);
  const [activePeriod, setActivePeriodState] = useState<Period>(
    DEFAULT_PERIODS.find((p) => p.status === "ACTIVE") || DEFAULT_PERIODS[1]
  );
  const [units] = useState<Unit[]>(DEFAULT_UNITS);
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([]);

  const [appsScriptUrl, setAppsScriptUrlState] = useState<string>("");
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [toast, setToast] = useState<AppContextType["toast"]>(null);
  const [stats, setStats] = useState<AppContextType["stats"]>({
    totalKader: 1250,
    totalRanting: 17,
    totalKomisariat: 15,
    totalMakesta: 4,
    kaderIpnu: 580,
    kaderIppnu: 670,
  });

  // Global data cache
  const [appData, setAppData] = useState<AppData>(DEFAULT_APP_DATA);
  const [dataLoading, setDataLoading] = useState(true);
  const [dataLoaded, setDataLoaded] = useState(false);

  // Hydrate authenticated session from server HTTP-only cookie
  useEffect(() => {
    const hydrateSession = async () => {
      try {
        const res = await fetch("/api/auth/session", { cache: "no-store" });
        if (!res.ok) return;
        const data = await res.json();
        if (data.authenticated && data.activeContext) {
          const ctx: ActiveContext = data.activeContext;
          setActiveContext(ctx);
          setUser({
            name: ctx.userName,
            role: ctx.role.toLowerCase() as Role,
            pimpinan: ctx.unitName,
            activeContext: ctx,
          });
        }
      } catch (e) {
        console.error("Gagal memverifikasi sesi server:", e);
      }
    };
    hydrateSession();
  }, []);

  // Fetch global data once on mount — shared across all pages
  useEffect(() => {
    if (!dataLoaded) {
      fetchGlobalData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchGlobalData = async () => {
    setDataLoading(true);
    try {
      const data = await getSpData();
      setAppData(data);

      let totalPeserta = 0;
      data.makesta.forEach((m) => {
        totalPeserta += m.peserta || 0;
      });

      setStats({
        totalKader: totalPeserta > 0 ? totalPeserta : 1250,
        totalRanting: 17,
        totalKomisariat: 15,
        totalMakesta: data.makesta.length || 4,
        kaderIpnu: Math.round((totalPeserta > 0 ? totalPeserta : 1250) * 0.46),
        kaderIppnu:
          (totalPeserta > 0 ? totalPeserta : 1250) - Math.round((totalPeserta > 0 ? totalPeserta : 1250) * 0.46),
      });
    } catch (err) {
      console.warn("Gagal memuat data global. Menggunakan data lokal.", err);
    } finally {
      setDataLoading(false);
      setDataLoaded(true);
    }
  };

  const refreshData = async () => {
    setDataLoaded(false);
    await fetchGlobalData();
    setDataLoaded(true);
  };

  const setAppsScriptUrl = (url: string) => {
    setAppsScriptUrlState(url);
    localStorage.setItem("appsScriptUrl", url);
  };

  const setActivePeriod = (periodId: string) => {
    const found = periods.find((p) => p.id === periodId);
    if (found) {
      setActivePeriodState(found);
      if (activeContext) {
        const updatedCtx = { ...activeContext, periodId: found.id, periodName: found.name };
        setActiveContext(updatedCtx);
        if (user) {
          const updatedUser = { ...user, activeContext: updatedCtx };
          setUser(updatedUser);
          localStorage.setItem("session_user", JSON.stringify(updatedUser));
        }
      }
      showToast("Periode Berubah", `Periode sistem aktif diubah ke ${found.name}`, "info");
    }
  };

  /**
   * Overloaded Login Method supporting both Section F (Role, Unit, Period, Password)
   * and legacy (pin, pimpinan, role)
   */
  const login = async (
    passwordOrPin: string,
    pimpinanOrUnitId?: string,
    roleOrRoleType?: Role,
    periodId?: string
  ): Promise<boolean> => {
    // Map role type to RoleId format
    let targetRole: RoleId = "ADMIN_RANTING";
    const rawRole = String(roleOrRoleType || "admin_ranting").toUpperCase();
    if (rawRole.includes("SUPER")) targetRole = "SUPER_ADMIN";
    else if (rawRole.includes("PAC")) targetRole = "ADMIN_PAC";
    else if (rawRole.includes("KOMISARIAT")) targetRole = "ADMIN_KOMISARIAT";

    const targetUnitId = pimpinanOrUnitId || "Mantingan";
    const targetPeriodId = periodId || activePeriod.id;

    // Call server-side authentication API (sets HTTP-only session cookie)
    let authResult: { success: boolean; message?: string; activeContext?: ActiveContext } = {
      success: false,
      message: "Gagal menghubungi server autentikasi.",
    };
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          role: targetRole,
          unitId: targetUnitId,
          periodId: targetPeriodId,
          password: passwordOrPin,
        }),
      });
      authResult = await res.json();
    } catch (err) {
      console.error("Login request error:", err);
    }

    if (authResult.success && authResult.activeContext) {
      const ctx = authResult.activeContext;
      const newUser: User = {
        name: ctx.userName,
        role: targetRole.toLowerCase() as Role,
        pimpinan: ctx.unitName,
        activeContext: ctx,
      };

      setUser(newUser);
      setActiveContext(ctx);

      // Record Activity Log for LOGIN
      const logEntry = createLogEntry({
        userId: ctx.userId,
        roleId: ctx.role,
        unitId: ctx.unitId,
        periodId: ctx.periodId,
        action: "LOGIN",
        module: "AUTH",
        description: `Pengguna ${ctx.userName} (${ctx.role}) berhasil masuk sistem. Periode Context: ${ctx.periodName}`,
      });
      setActivityLogs((prev) => [logEntry, ...prev]);
      sendActivityLog(logEntry);

      showToast(
        "Login Berhasil",
        `Selamat datang ${ctx.userName}. Context: ${ctx.unitName} (${ctx.periodName})`,
        "success"
      );
      return true;
    }

    showToast("Login Gagal", authResult.message || "Autentikasi gagal.", "error");
    return false;
  };

  const logout = async () => {
    if (activeContext) {
      const logEntry = createLogEntry({
        userId: activeContext.userId,
        roleId: activeContext.role,
        unitId: activeContext.unitId,
        periodId: activeContext.periodId,
        action: "LOGOUT",
        module: "AUTH",
        description: `Pengguna ${activeContext.userName} keluar dari sistem.`,
      });
      setActivityLogs((prev) => [logEntry, ...prev]);
      sendActivityLog(logEntry);
    }

    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {
      // ignore network error on logout
    }

    setUser(null);
    setActiveContext(null);
    localStorage.removeItem("session_user");
    showToast("Keluar Akun", "Anda telah keluar dari panel administrator.", "info");
  };

  const logActivity = async (
    action: ActivityLog["action"],
    module: string,
    description: string,
    oldValue?: string,
    newValue?: string
  ) => {
    const ctx = activeContext;
    const logEntry = createLogEntry({
      userId: ctx ? ctx.userId : "guest_user",
      roleId: ctx ? ctx.role : "ADMIN_RANTING",
      unitId: ctx ? ctx.unitId : "pac_tahunan",
      periodId: ctx ? ctx.periodId : activePeriod.id,
      action,
      module,
      description,
      oldValue,
      newValue,
    });

    setActivityLogs((prev) => [logEntry, ...prev]);
    await sendActivityLog(logEntry);
  };

  const addNotification = (title: string, message: string, type: AppNotification["type"]) => {
    const newNotif: AppNotification = {
      id: Math.random().toString(36).substring(7),
      title,
      message,
      type,
      timestamp: new Date(),
      read: false,
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  const markAllNotificationsAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const showToast = (title: string, message: string, type: "success" | "error" | "info" = "info") => {
    setToast({ title, message, show: true, type });
    setTimeout(() => {
      hideToast();
    }, 4000);
  };

  const hideToast = () => {
    setToast(null);
  };

  return (
    <AppContext.Provider
      value={{
        user,
        activeContext,
        periods,
        activePeriod,
        units,
        activityLogs,
        appsScriptUrl,
        setAppsScriptUrl,
        login,
        logout,
        setActivePeriod,
        notifications,
        addNotification,
        markAllNotificationsAsRead,
        stats,
        setStats,
        toast,
        showToast,
        hideToast,
        appData,
        dataLoading,
        dataLoaded,
        refreshData,
        logActivity,
      }}
    >
      {children}
      {toast && toast.show && (
        <div className="fixed bottom-5 right-5 z-50 transform transition-all duration-300 ease-in-out bg-white text-slate-900 px-5 py-4 rounded-2xl shadow-xl border border-violet-100 flex items-center gap-3 max-w-sm">
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${toast.type === "success"
              ? "bg-emerald-50 text-emerald-600"
              : toast.type === "error"
                ? "bg-red-50 text-red-650"
                : "bg-blue-50 text-blue-600"
              }`}
          >
            <i
              className={`fas ${toast.type === "success"
                ? "fa-check-circle"
                : toast.type === "error"
                  ? "fa-exclamation-circle"
                  : "fa-info-circle"
                } text-lg`}
            ></i>
          </div>
          <div>
            <h5 className="font-extrabold text-xs uppercase tracking-wider text-slate-800">{toast.title}</h5>
            <p className="text-[10px] text-slate-500 mt-0.5 leading-relaxed">{toast.message}</p>
          </div>
        </div>
      )}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
