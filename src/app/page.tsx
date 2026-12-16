"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  BarChart3,
  CalendarClock,
  Search,
  Users,
  Building2,
  GraduationCap,
  CheckCircle2,
  Send,
  Calendar,
  MapPin,
  ArrowRight,
  FileUp,
  CalendarPlus,
  CheckCircle,
} from "lucide-react";
import { useApp } from "@/lib/context/AppContext";
import { analyzeSpLegality } from "@/lib/api/client";
import {
  MemberGrowthChart,
  SpStatusChart,
  ActivityChart,
} from "@/components/DashboardCharts";

export default function Home() {
  const { stats, setStats, appData, dataLoading, activePeriod } = useApp();
  const [activeTab, setActiveTab] = useState<"legalitas" | "analisis" | "agenda">("legalitas");
  const [selectedBanom, setSelectedBanom] = useState<"ipnu" | "ippnu">("ipnu");
  const [spSearchQuery, setSpSearchQuery] = useState("");

  const timelineItems = [
    {
      time: "Hari ini",
      text: "PR Semat mengunggah berkas kegiatan MAKESTA",
      icon: FileUp,
      color: "text-emerald-600 bg-emerald-50",
    },
    {
      time: "Kemarin",
      text: "PAC IPNU IPPNU Tahunan merilis jadwal LAKMUD I",
      icon: CalendarPlus,
      color: "text-brand-purple bg-violet-50",
    },
    {
      time: "3 hari lalu",
      text: "PK SMK NU Tahunan rampung menyelenggarakan MAKESTA",
      icon: GraduationCap,
      color: "text-slate-700 bg-slate-100",
    },
    {
      time: "1 minggu lalu",
      text: "Rekomendasi SP Kepengurusan PR Mantingan diterbitkan",
      icon: CheckCircle,
      color: "text-emerald-600 bg-emerald-50",
    },
  ];

  const fallbackAgendas = [
    {
      title: "Rapat Koordinasi PAC & Ranting",
      date: "05 Agustus 2026",
      time: "19:30 WIB",
      location: "Gedung MWC NU Tahunan",
      pic: "Rekan Wafa",
    },
    {
      title: "LAKMUD I (Latihan Kader Muda)",
      date: "14-16 Agustus 2026",
      time: "08:00 WIB",
      location: "Madrasah Hasyim Asy'ari",
      pic: "Rekanita Sofia",
    },
    {
      title: "LAKMAD PAC IPNU IPPNU Tahunan",
      date: "20 November 2026",
      time: "08:00 WIB",
      location: "Madrasah Hasyim Asy'ari",
      pic: "Dept. Kaderisasi",
    },
  ];

  const upcomingAgendas = useMemo(() => {
    const live = (appData.agenda || [])
      .filter((a) => a.status !== "Selesai")
      .slice(0, 3)
      .map((a) => ({
        title: a.title,
        date: a.date,
        time: a.time,
        location: a.location,
        pic: a.pic,
      }));
    return live.length > 0 ? live : fallbackAgendas;
  }, [appData.agenda]);

  useEffect(() => {
    if (!dataLoading && appData.makesta.length > 0) {
      let totalPeserta = 0;
      appData.makesta.forEach((m) => {
        totalPeserta += m.peserta || 0;
      });
      setStats({
        totalKader: totalPeserta > 0 ? totalPeserta : 1250,
        totalRanting: 17,
        totalKomisariat: 15,
        totalMakesta: appData.makesta.length || 4,
        kaderIpnu: Math.round((totalPeserta > 0 ? totalPeserta : 1250) * 0.46),
        kaderIppnu:
          (totalPeserta > 0 ? totalPeserta : 1250) -
          Math.round((totalPeserta > 0 ? totalPeserta : 1250) * 0.46),
      });
    }
  }, [appData, dataLoading, setStats]);

  const activeSpList = selectedBanom === "ipnu" ? appData.ipnu : appData.ippnu;

  const filteredSpList = useMemo(() => {
    return activeSpList
      .map((item) => ({ ...item, analysis: analyzeSpLegality(item.expiryDate) }))
      .filter(
        (item) =>
          item.name.toLowerCase().includes(spSearchQuery.toLowerCase()) ||
          item.spNumber.toLowerCase().includes(spSearchQuery.toLowerCase())
      )
      .sort((a, b) => a.analysis.diffInDays - b.analysis.diffInDays);
  }, [activeSpList, spSearchQuery]);

  const legalityRate = useMemo(() => {
    if (!activeSpList || activeSpList.length === 0) return 85;
    const activeSafe = activeSpList.filter(
      (item) => analyzeSpLegality(item.expiryDate).cluster === "aman"
    ).length;
    return Math.round((activeSafe / activeSpList.length) * 100);
  }, [activeSpList]);

  return (
    <div className="py-6 sm:py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
      {/* ─── Compact Workspace Header ──────────────────────────────────────────── */}
      <header className="bg-white border border-slate-200/80 rounded-xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-medium">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/70">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              Portal Satu Pintu
            </span>
            <span>•</span>
            <span>Masa Khidmat {activePeriod?.name || "2025–2027"}</span>
          </div>

          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            Pusat Data &amp; Administrasi PAC IPNU IPPNU Tahunan
          </h1>
          <p className="text-sm text-slate-500 max-w-2xl">
            Pantau legalitas Surat Pengesahan (SP), rekap kaderisasi MAKESTA, serta ajukan layanan surat secara terpadu.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 flex-shrink-0">
          <Link
            href="/kalender"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold border border-slate-200 transition"
          >
            <Calendar className="w-3.5 h-3.5 text-slate-500" />
            <span>Kalender Agenda</span>
          </Link>
          <Link
            href="/administrasi"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-brand-purple hover:bg-brand-purpleDark text-white text-xs font-semibold transition"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Ajukan Surat / SP</span>
          </Link>
        </div>
      </header>

      {/* ─── 4 Key Metrics ─────────────────────────────────────────────────────── */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 sm:p-5 bg-white rounded-xl border border-slate-200/80">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-slate-500">Total Kader Aktif</span>
            <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 tabular-nums">
            {stats.totalKader.toLocaleString("id-ID")}
          </p>
          <p className="text-xs text-slate-500 mt-1">
            {stats.kaderIpnu} IPNU • {stats.kaderIppnu} IPPNU
          </p>
        </div>

        <div className="p-4 sm:p-5 bg-white rounded-xl border border-slate-200/80">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-slate-500">Unit Pimpinan</span>
            <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center">
              <Building2 className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 tabular-nums">
            32 <span className="text-sm font-medium text-slate-400">Unit</span>
          </p>
          <p className="text-xs text-slate-500 mt-1">17 Ranting • 15 Komisariat</p>
        </div>

        <div className="p-4 sm:p-5 bg-white rounded-xl border border-slate-200/80">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-slate-500">MAKESTA Terlaksana</span>
            <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center">
              <GraduationCap className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 tabular-nums">
            {stats.totalMakesta} <span className="text-sm font-medium text-slate-400">Kegiatan</span>
          </p>
          <p className="text-xs text-slate-500 mt-1">
            Periode {activePeriod?.name || "2025–2027"}
          </p>
        </div>

        <div className="p-4 sm:p-5 bg-white rounded-xl border border-slate-200/80">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-slate-500">Legalitas SP Aman</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 tabular-nums">{legalityRate}%</p>
          <p className="text-xs text-emerald-600 font-medium mt-1">
            Pimpinan {selectedBanom.toUpperCase()} aktif
          </p>
        </div>
      </section>

      {/* ─── Segmented Workspace Tabs ──────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="inline-flex items-center gap-1 bg-slate-100 p-1 rounded-lg border border-slate-200/70 self-start">
            <button
              onClick={() => setActiveTab("legalitas")}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition inline-flex items-center gap-1.5 ${
                activeTab === "legalitas"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Legalitas SP</span>
            </button>
            <button
              onClick={() => setActiveTab("analisis")}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition inline-flex items-center gap-1.5 ${
                activeTab === "analisis"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>Grafik &amp; Analisis</span>
            </button>
            <button
              onClick={() => setActiveTab("agenda")}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition inline-flex items-center gap-1.5 ${
                activeTab === "agenda"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              <CalendarClock className="w-3.5 h-3.5" />
              <span>Aktivitas &amp; Agenda</span>
            </button>
          </div>

          <p className="text-xs text-slate-500">
            Menampilkan data terkini se-Kecamatan Tahunan
          </p>
        </div>

        {/* ── TAB 1: Legalitas SP Ranting & PK ─────────────────────────────────── */}
        {activeTab === "legalitas" && (
          <div className="bg-white border border-slate-200/80 rounded-xl p-4 sm:p-6 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="bg-slate-100 p-1 rounded-lg inline-flex border border-slate-200/60">
                  <button
                    onClick={() => setSelectedBanom("ipnu")}
                    className={`px-3.5 py-1 rounded-md text-xs font-semibold transition ${
                      selectedBanom === "ipnu"
                        ? "bg-brand-purple text-white shadow-sm"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    IPNU
                  </button>
                  <button
                    onClick={() => setSelectedBanom("ippnu")}
                    className={`px-3.5 py-1 rounded-md text-xs font-semibold transition ${
                      selectedBanom === "ippnu"
                        ? "bg-emerald-600 text-white shadow-sm"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    IPPNU
                  </button>
                </div>
                <span className="text-xs text-slate-500 hidden sm:inline">
                  {activeSpList.length} Pimpinan terdaftar
                </span>
              </div>

              <div className="relative w-full md:w-72">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Cari pimpinan atau nomor SP..."
                  value={spSearchQuery}
                  onChange={(e) => setSpSearchQuery(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg py-1.5 pl-8 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-brand-purple focus:bg-white transition"
                />
              </div>
            </div>

            <div className="overflow-x-auto rounded-lg border border-slate-200/80">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200/80">
                    <th className="py-3 pl-4 pr-3">Pimpinan</th>
                    <th className="py-3 px-3">Nomor SP</th>
                    <th className="py-3 px-3">Batas Akhir</th>
                    <th className="py-3 px-3 text-right">Sisa Masa Aktif</th>
                    <th className="py-3 pl-3 pr-4 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {dataLoading ? (
                    Array.from({ length: 5 }).map((_, idx) => (
                      <tr key={idx} className="animate-pulse">
                        <td className="py-3.5 pl-4 pr-3">
                          <div className="h-3.5 w-36 bg-slate-200 rounded mb-1.5"></div>
                          <div className="h-2.5 w-16 bg-slate-100 rounded"></div>
                        </td>
                        <td className="py-3.5 px-3">
                          <div className="h-3 w-32 bg-slate-100 rounded"></div>
                        </td>
                        <td className="py-3.5 px-3">
                          <div className="h-3 w-20 bg-slate-100 rounded"></div>
                        </td>
                        <td className="py-3.5 px-3">
                          <div className="h-3 w-16 bg-slate-100 rounded ml-auto"></div>
                        </td>
                        <td className="py-3.5 pl-3 pr-4">
                          <div className="h-5 w-24 bg-slate-100 rounded-full ml-auto"></div>
                        </td>
                      </tr>
                    ))
                  ) : filteredSpList.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="p-8 text-center text-xs text-slate-500">
                        Pimpinan tidak ditemukan. Coba ubah kata kunci pencarian.
                      </td>
                    </tr>
                  ) : (
                    filteredSpList.map((item, index) => {
                      const analysis = item.analysis;
                      const formattedDate = new Date(item.expiryDate).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      });

                      return (
                        <tr key={index} className="hover:bg-slate-50/80 transition-colors">
                          <td className="py-3 pl-4 pr-3">
                            <span className="font-semibold text-slate-900 block">{item.name}</span>
                            <span className="text-[11px] text-slate-400 capitalize">{item.type}</span>
                          </td>
                          <td className="py-3 px-3 font-mono text-slate-500 text-[11px]">
                            {item.spNumber}
                          </td>
                          <td className="py-3 px-3 text-slate-600 font-medium">{formattedDate}</td>
                          <td className="py-3 px-3 text-right tabular-nums">
                            {analysis.diffInDays < 0 ? (
                              <span className="text-red-600 font-semibold">
                                Habis {Math.abs(analysis.diffInDays)} hari lalu
                              </span>
                            ) : (
                              <span
                                className={
                                  analysis.cluster === "kritis"
                                    ? "text-amber-600 font-semibold"
                                    : "text-slate-700"
                                }
                              >
                                {analysis.diffInDays} hari lagi
                              </span>
                            )}
                          </td>
                          <td className="py-3 pl-3 pr-4 text-right">
                            <span
                              className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${analysis.badgeClass}`}
                            >
                              {analysis.statusLabel}
                            </span>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500 pt-1">
              <span>SP yang mendekati masa berakhir (&lt; 3 bulan) wajib mengajukan Konferensi.</span>
              <Link
                href="/administrasi"
                className="text-brand-purple font-semibold hover:underline inline-flex items-center gap-1"
              >
                <span>Ajukan Rekomendasi SP Baru</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}

        {/* ── TAB 2: Grafik & Analisis ─────────────────────────────────────────── */}
        {activeTab === "analisis" && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="bg-white border border-slate-200/80 rounded-xl p-5 space-y-3">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div>
                    <h4 className="font-semibold text-sm text-slate-900">
                      Pertumbuhan Kader Tahunan
                    </h4>
                    <p className="text-xs text-slate-500">
                      Tren akumulasi kaderisasi formal (2022–2026)
                    </p>
                  </div>
                  <span className="text-xs font-medium text-brand-purple bg-violet-50 px-2.5 py-0.5 rounded-md">
                    Live Stats
                  </span>
                </div>
                <MemberGrowthChart totalKader={stats.totalKader} />
              </div>

              <div className="bg-white border border-slate-200/80 rounded-xl p-5 space-y-3">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div>
                    <h4 className="font-semibold text-sm text-slate-900">
                      Komposisi Legalitas SP ({selectedBanom.toUpperCase()})
                    </h4>
                    <p className="text-xs text-slate-500">
                      Proporsi pimpinan aktif, kritis, dan habis masa berlaku
                    </p>
                  </div>
                  <span className="text-xs font-medium text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-md">
                    {activeSpList.length} Unit
                  </span>
                </div>
                <SpStatusChart spList={activeSpList} />
              </div>
            </div>

            <div className="bg-white border border-slate-200/80 rounded-xl p-5 space-y-3">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div>
                  <h4 className="font-semibold text-sm text-slate-900">
                    Partisipasi Kaderisasi MAKESTA per Pimpinan
                  </h4>
                  <p className="text-xs text-slate-500">
                    Jumlah peserta MAKESTA yang tercatat di database PAC
                  </p>
                </div>
                <span className="text-xs font-medium text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-md">
                  {appData.makesta.length} Kegiatan
                </span>
              </div>
              <ActivityChart makestaList={appData.makesta} />
            </div>
          </div>
        )}

        {/* ── TAB 3: Aktivitas & Agenda ────────────────────────────────────────── */}
        {activeTab === "agenda" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
            <div className="bg-white border border-slate-200/80 rounded-xl p-5 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h4 className="font-semibold text-sm text-slate-900">Aktivitas Organisasi</h4>
                <span className="text-xs text-slate-400">Terbaru</span>
              </div>
              <div className="relative border-l border-slate-200 pl-6 ml-3 space-y-5 py-1">
                {timelineItems.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div key={index} className="relative">
                      <span
                        className={`absolute -left-9 top-0.5 w-6 h-6 rounded-full flex items-center justify-center border border-white ${item.color}`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                      </span>
                      <div className="space-y-0.5">
                        <span className="text-[11px] font-medium text-slate-400 block">
                          {item.time}
                        </span>
                        <p className="text-xs text-slate-700 font-medium">{item.text}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-white border border-slate-200/80 rounded-xl p-5 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h4 className="font-semibold text-sm text-slate-900">Agenda Kegiatan Terdekat</h4>
                <Link
                  href="/kalender"
                  className="text-xs font-semibold text-brand-purple hover:underline inline-flex items-center gap-1"
                >
                  <span>Kalender Penuh</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="space-y-2.5">
                {upcomingAgendas.map((agenda, index) => (
                  <div
                    key={index}
                    className="p-3.5 rounded-lg bg-slate-50/70 border border-slate-200/70 flex items-start gap-3"
                  >
                    <div className="w-9 h-9 rounded-lg bg-violet-50 text-brand-purple flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-4 h-4" />
                    </div>
                    <div className="space-y-0.5 min-w-0">
                      <span className="font-semibold text-xs text-slate-900 block">
                        {agenda.title}
                      </span>
                      <p className="text-xs text-slate-500">
                        {agenda.date} • {agenda.time}
                      </p>
                      <p className="text-xs text-slate-400 inline-flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        <span>
                          {agenda.location} (PIC: {agenda.pic})
                        </span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
