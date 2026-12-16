"use client";

import React, { useState } from "react";
import { AdministrasiItem, adminUpdateLetterStatus } from "@/lib/api/client";

interface AdministrasiTabProps {
  letters: AdministrasiItem[];
  onRefresh: () => Promise<void>;
  showToast: (title: string, message: string, type?: "success" | "error" | "info") => void;
}

const STATUS_OPTIONS = ["Diajukan", "Diverifikasi", "Perlu Revisi", "Disetujui", "Selesai"];

export default function AdministrasiTab({ letters, onRefresh, showToast }: AdministrasiTabProps) {
  const [search, setSearch] = useState("");
  const [editingTicket, setEditingTicket] = useState<string | null>(null);
  const [statusDraft, setStatusDraft] = useState("Diverifikasi");
  const [catatanDraft, setCatatanDraft] = useState("");
  const [saving, setSaving] = useState(false);

  const filtered = letters.filter(
    (l) =>
      l.ticketNumber.toLowerCase().includes(search.toLowerCase()) ||
      l.pimpinan.toLowerCase().includes(search.toLowerCase()) ||
      l.noSurat.toLowerCase().includes(search.toLowerCase())
  );

  const startEdit = (item: AdministrasiItem) => {
    setEditingTicket(item.ticketNumber);
    setStatusDraft(item.status || "Diajukan");
    setCatatanDraft(item.catatan || "");
  };

  const handleSave = async (ticketNumber: string) => {
    try {
      setSaving(true);
      await adminUpdateLetterStatus(ticketNumber, statusDraft, catatanDraft);
      showToast("Status Diperbarui", `Tiket ${ticketNumber} diubah menjadi ${statusDraft}.`, "success");
      setEditingTicket(null);
      await onRefresh();
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Gagal memperbarui status surat.";
      showToast("Gagal Menyimpan", msg, "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="bg-white border border-slate-100 rounded-3xl p-5 sm:p-7 shadow-sm space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider">
            Verifikasi & Tracking Administrasi Surat
          </h3>
          <p className="text-[11px] text-slate-400">
            Kelola status pengajuan Rekomendasi SP dan Undangan dari Ranting / Komisariat
          </p>
        </div>
        <div className="relative w-full sm:w-64">
          <i className="fas fa-search absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs"></i>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari tiket / pimpinan..."
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-900 focus:outline-none focus:border-brand-purple transition"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-12 text-xs text-slate-400">
          Belum ada data pengajuan surat yang cocok dengan pencarian.
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((item) => {
            const isEditing = editingTicket === item.ticketNumber;
            return (
              <div
                key={item.ticketNumber}
                className="border border-slate-150 rounded-2xl p-4 bg-slate-50/50 space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-[11px] font-black text-brand-purple bg-violet-50 px-2.5 py-0.5 rounded-lg border border-violet-100">
                        {item.ticketNumber}
                      </span>
                      <span className="text-xs font-extrabold text-slate-900">{item.pimpinan}</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-200/70 text-slate-700">
                        {item.status}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 font-semibold">
                      {item.jenis} • No: {item.noSurat} ({item.tanggal})
                    </p>
                  </div>

                  {!isEditing && (
                    <button
                      onClick={() => startEdit(item)}
                      className="self-start sm:self-center px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:border-brand-purple text-xs font-bold text-slate-700 hover:text-brand-purple transition"
                    >
                      <i className="fas fa-edit mr-1.5 text-[10px]"></i>
                      Update Status
                    </button>
                  )}
                </div>

                {item.catatan && !isEditing && (
                  <p className="text-[11px] text-slate-500 bg-white border border-slate-100 rounded-xl px-3 py-2">
                    <span className="font-bold text-slate-700">Catatan:</span> {item.catatan}
                  </p>
                )}

                {isEditing && (
                  <div className="bg-white border border-violet-100 rounded-2xl p-4 space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="space-y-1">
                        <label className="block text-[9px] font-extrabold text-slate-400 uppercase">Status</label>
                        <select
                          value={statusDraft}
                          onChange={(e) => setStatusDraft(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-900 focus:outline-none focus:border-brand-purple"
                        >
                          {STATUS_OPTIONS.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="space-y-1 sm:col-span-2">
                        <label className="block text-[9px] font-extrabold text-slate-400 uppercase">
                          Catatan Sekretaris PAC
                        </label>
                        <input
                          type="text"
                          value={catatanDraft}
                          onChange={(e) => setCatatanDraft(e.target.value)}
                          placeholder="Tambahkan catatan verifikasi / disposisi..."
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-brand-purple"
                        />
                      </div>
                    </div>
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingTicket(null)}
                        className="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-600 text-xs font-bold"
                      >
                        Batal
                      </button>
                      <button
                        type="button"
                        disabled={saving}
                        onClick={() => handleSave(item.ticketNumber)}
                        className="px-4 py-1.5 rounded-xl bg-brand-purple hover:bg-brand-purpleDark text-white text-xs font-bold disabled:opacity-60"
                      >
                        {saving ? "Menyimpan..." : "Simpan Status"}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
