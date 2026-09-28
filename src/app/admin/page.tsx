"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp, Role } from "@/lib/context/AppContext";

export default function AdminLoginPage() {
  const router = useRouter();
  const { user, login, periods, units, activePeriod } = useApp();

  const [selectedRole, setSelectedRole] = useState<Role>("admin_ranting");
  const [selectedUnitId, setSelectedUnitId] = useState<string>("");
  const [selectedPeriodId, setSelectedPeriodId] = useState<string>(activePeriod?.id || "prd_2025_2027");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const rantingUnits = units.filter((u) => u.type === "RANTING");
  const komisariatUnits = units.filter((u) => u.type === "KOMISARIAT");

  // Auto set unit when role changes
  useEffect(() => {
    if (selectedRole === "admin_ranting" && rantingUnits.length > 0) {
      setSelectedUnitId(rantingUnits[0].id);
    } else if (selectedRole === "admin_komisariat" && komisariatUnits.length > 0) {
      setSelectedUnitId(komisariatUnits[0].id);
    } else {
      setSelectedUnitId("pac_tahunan");
    }
  }, [selectedRole, units]);

  // Sync default period
  useEffect(() => {
    if (activePeriod) {
      setSelectedPeriodId(activePeriod.id);
    }
  }, [activePeriod]);

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      if (user.role === "admin_ranting" || user.role === "admin_komisariat") {
        router.push("/dashboard/ranting");
      } else {
        router.push("/dashboard/pac");
      }
    }
  }, [user, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password) {
      setErrorMsg("Password otorisasi wajib diisi.");
      return;
    }

    setSubmitting(true);
    setErrorMsg("");

    const success = await login(password, selectedUnitId, selectedRole, selectedPeriodId);
    setSubmitting(false);

    if (success) {
      if (selectedRole === "admin_ranting" || selectedRole === "admin_komisariat") {
        router.push("/dashboard/ranting");
      } else {
        router.push("/dashboard/pac");
      }
    } else {
      setErrorMsg("Password / PIN otorisasi salah. Akses ditolak.");
    }
  };

  const activeUnitsList =
    selectedRole === "admin_ranting"
      ? rantingUnits
      : selectedRole === "admin_komisariat"
      ? komisariatUnits
      : [units.find((u) => u.type === "PAC") || { id: "pac_tahunan", name: "PAC IPNU IPPNU Tahunan" }];

  return (
    <div className="flex items-center justify-center min-h-[85vh] px-4 py-8 bg-slate-50/50">
      <div className="w-full max-w-md space-y-4">
        {/* Back Link & Header Badge */}
        <div className="flex items-center justify-between px-2">
          <Link
            href="/"
            className="text-xs font-bold text-slate-500 hover:text-brand-purple flex items-center gap-1.5 transition"
          >
            <i className="fas fa-arrow-left text-[10px]"></i> Kembali ke Beranda
          </Link>
          <span className="text-[11px] font-bold text-violet-600 bg-violet-50 px-3 py-1 rounded-full border border-violet-100">
            PESANTUN Console v2.0
          </span>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white border border-slate-150 rounded-3xl p-7 sm:p-9 shadow-xl shadow-slate-900/5 space-y-6 relative overflow-hidden"
        >
          {/* Overlay watermark */}
          <div className="absolute -right-8 -bottom-8 w-40 h-40 opacity-[0.03] pointer-events-none">
            <Image src="/assets/images/logo-bersama.png" alt="Logo watermark" fill className="object-contain" />
          </div>

          <div className="text-center space-y-1.5 relative z-10">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-700 text-white flex items-center justify-center mx-auto text-lg shadow-md shadow-violet-200">
              <i className="fas fa-shield-alt"></i>
            </div>
            <h2 className="text-xl font-black tracking-tight text-slate-900">Login Administrator</h2>
            <p className="text-xs text-slate-500 font-medium">Konsol Autentikasi Pengurus IPNU IPPNU Tahunan</p>
          </div>

          <div className="space-y-4 relative z-10">
            {/* 1. Role Select */}
            <div className="space-y-1">
              <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                1. Peran / Level Otoritas (Role)
              </label>
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value as Role)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-900 font-bold focus:outline-none focus:border-violet-600 focus:bg-white transition"
              >
                <option value="admin_ranting">Admin Pimpinan Ranting (Desa)</option>
                <option value="admin_komisariat">Admin Pimpinan Komisariat (Sekolah)</option>
                <option value="admin_pac">Admin PAC Tahunan</option>
                <option value="super_admin">Super Admin / IT Coordinator</option>
              </select>
            </div>

            {/* 2. Unit Select */}
            <div className="space-y-1">
              <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                2. Unit Pimpinan (Unit)
              </label>
              <select
                value={selectedUnitId}
                onChange={(e) => setSelectedUnitId(e.target.value)}
                disabled={selectedRole === "admin_pac" || selectedRole === "super_admin"}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-900 font-bold focus:outline-none focus:border-violet-600 focus:bg-white transition disabled:opacity-75 disabled:bg-slate-100"
              >
                {activeUnitsList.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name}
                  </option>
                ))}
              </select>
            </div>

            {/* 3. Period Select */}
            <div className="space-y-1">
              <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                3. Periode Kepengurusan (Period Context)
              </label>
              <select
                value={selectedPeriodId}
                onChange={(e) => setSelectedPeriodId(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-900 font-bold focus:outline-none focus:border-violet-600 focus:bg-white transition"
              >
                {periods.map((p) => (
                  <option key={p.id} value={p.id}>
                    Periode Khidmat {p.name} {p.status === "ACTIVE" ? "(Aktif Portal)" : "(Arsip)"}
                  </option>
                ))}
              </select>
            </div>

            {/* 4. Password Input */}
            <div className="space-y-1">
              <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                4. Password Otorisasi
              </label>
              <div className="relative">
                <i className="fas fa-lock absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xs"></i>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3.5 pl-10 pr-4 text-sm text-slate-900 tracking-widest font-mono font-bold focus:outline-none focus:border-violet-600 focus:bg-white transition placeholder-slate-300"
                />
              </div>
              {errorMsg && (
                <p className="text-[11px] font-bold text-red-500 flex items-center gap-1.5 pt-1">
                  <i className="fas fa-exclamation-circle"></i> {errorMsg}
                </p>
              )}
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white font-black text-xs uppercase tracking-wider transition duration-300 shadow-lg shadow-violet-200 flex items-center justify-center gap-2 relative z-10"
          >
            {submitting ? (
              <>
                <i className="fas fa-spinner fa-spin"></i> Memverifikasi Context...
              </>
            ) : (
              <>
                <i className="fas fa-sign-in-alt"></i> MASUK CONSOLE
              </>
            )}
          </button>

          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-[10px] text-slate-400 leading-normal text-center">
            <span className="font-bold text-slate-500">Info Akses:</span> Gunakan password/PIN yang terdaftar untuk unit & periode yang dipilih (Default PIN Ranting: <code className="font-mono bg-slate-200 px-1 py-0.5 rounded text-slate-700">ranting123</code>, PAC: <code className="font-mono bg-slate-200 px-1 py-0.5 rounded text-slate-700">pac123</code>).
          </div>
        </form>
      </div>
    </div>
  );
}
