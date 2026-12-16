"use client";

import React from "react";

interface SettingsTabProps {
  secName: string;
  setSecName: (val: string) => void;
  secWa: string;
  setSecWa: (val: string) => void;
  pdfIpnuUrl: string;
  setPdfIpnuUrl: (val: string) => void;
  pdfIppnuUrl: string;
  setPdfIppnuUrl: (val: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export default function SettingsTab({
  secName,
  setSecName,
  secWa,
  setSecWa,
  pdfIpnuUrl,
  setPdfIpnuUrl,
  pdfIppnuUrl,
  setPdfIppnuUrl,
  onSubmit,
}: SettingsTabProps) {
  return (
    <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
      <div className="space-y-1 border-b border-slate-50 pb-3">
        <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider">
          Konfigurasi Ekosistem Portal
        </h3>
        <p className="text-[11px] text-slate-400">
          Pengaturan identitas kesekretariatan dan tautan arsip resmi
        </p>
      </div>

      <form onSubmit={onSubmit} className="space-y-4 max-w-2xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="block text-[9px] font-extrabold text-slate-400 uppercase">
              Sekretaris Umum PAC
            </label>
            <input
              type="text"
              required
              value={secName}
              onChange={(e) => setSecName(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-brand-purple transition"
            />
          </div>

          <div className="space-y-1">
            <label className="block text-[9px] font-extrabold text-slate-400 uppercase">
              Nomor WA Sekretaris Umum
            </label>
            <input
              type="text"
              required
              value={secWa}
              onChange={(e) => setSecWa(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-brand-purple transition"
            />
          </div>

          <div className="space-y-1 sm:col-span-2">
            <label className="block text-[9px] font-extrabold text-slate-400 uppercase">
              Tautan PDF Susunan Pengurus IPNU (Drive)
            </label>
            <input
              type="url"
              value={pdfIpnuUrl}
              onChange={(e) => setPdfIpnuUrl(e.target.value)}
              placeholder="https://drive.google.com/file/d/..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-brand-purple transition"
            />
          </div>

          <div className="space-y-1 sm:col-span-2">
            <label className="block text-[9px] font-extrabold text-slate-400 uppercase">
              Tautan PDF Susunan Pengurus IPPNU (Drive)
            </label>
            <input
              type="url"
              value={pdfIppnuUrl}
              onChange={(e) => setPdfIppnuUrl(e.target.value)}
              placeholder="https://drive.google.com/file/d/..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-brand-purple transition"
            />
          </div>
        </div>

        <button
          type="submit"
          className="px-6 py-2.5 rounded-xl bg-brand-purple hover:bg-brand-purpleDark text-white font-black text-xs uppercase tracking-wider transition shadow-sm"
        >
          Simpan Konfigurasi
        </button>
      </form>
    </div>
  );
}
