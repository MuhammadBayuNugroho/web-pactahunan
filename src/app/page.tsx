"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  Search,
  Users,
  Building2,
  GraduationCap,
  CheckCircle2,
  Send,
  Calendar,
  MapPin,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Eye,
  ThumbsUp,
  FileText,
  BookOpen,
  Newspaper,
} from "lucide-react";
import { useApp } from "@/lib/context/AppContext";
import { analyzeSpLegality } from "@/lib/api/client";
import { SpStatusChart, ActivityChart } from "@/components/DashboardCharts";

interface HeroSlide {
  id: string;
  title: string;
  category: string;
  image: string;
  href: string;
}

const FALLBACK_SLIDES: HeroSlide[] = [
  {
    id: "sample-1",
    title: "Latihan Kader Muda (LAKMUD) & Konsolidasi Pelajar Tahunan",
    category: "Kaderisasi",
    image: "/assets/images/news-sample-1.png",
    href: "/kaderisasi",
  },
  {
    id: "sample-2",
    title: "Sinergi Pengurus PAC bersama MWC NU & Pimpinan Ranting",
    category: "Kegiatan",
    image: "/assets/images/news-sample-2.png",
    href: "/berita",
  },
];

export default function Home() {
  const { stats, setStats, appData, dataLoading, activePeriod } = useApp();
  const [selectedBanom, setSelectedBanom] = useState<"ipnu" | "ippnu">("ipnu");
  const [spFilter, setSpFilter] = useState<"attention" | "all">("all");
  const [spSearchQuery, setSpSearchQuery] = useState("");
  const [showAllSp, setShowAllSp] = useState(false);
  const [chartTab, setChartTab] = useState<"sp" | "makesta">("sp");
  const [slideIdx, setSlideIdx] = useState(0);

  // Build hero slides from latest news + fallback sample photos
  const heroSlides = useMemo<HeroSlide[]>(() => {
    const newsSlides: HeroSlide[] = (appData.berita || [])
      .filter((b) => b.coverImage)
      .slice(0, 4)
      .map((b) => ({
        id: b.id,
        title: b.title,
        category: b.category,
        image: b.coverImage,
        href: `/berita/${b.id}`,
      }));

    return newsSlides.length >= 2 ? newsSlides : [...newsSlides, ...FALLBACK_SLIDES].slice(0, 4);
  }, [appData.berita]);

  // Auto-advance hero slideshow every 5 seconds
  useEffect(() => {
    if (heroSlides.length <= 1) return;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const activeSlide = heroSlides[slideIdx % heroSlides.length] || FALLBACK_SLIDES[0];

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

  const spSummary = useMemo(() => {
    let aman = 0;
    let kritis = 0;
    let habis = 0;
    activeSpList.forEach((item) => {
      const { cluster } = analyzeSpLegality(item.expiryDate);
      if (cluster === "aman") aman += 1;
      else if (cluster === "kritis") kritis += 1;
      else habis += 1;
    });
    const total = activeSpList.length || 1;
    return {
      aman,
      kritis,
      habis,
      rate: Math.round((aman / total) * 100),
    };
  }, [activeSpList]);

  const filteredSpList = useMemo(() => {
    return activeSpList
      .map((item) => ({ ...item, analysis: analyzeSpLegality(item.expiryDate) }))
      .filter((item) => {
        if (spFilter === "attention" && item.analysis.cluster === "aman") return false;
        return (
          item.name.toLowerCase().includes(spSearchQuery.toLowerCase()) ||
          item.spNumber.toLowerCase().includes(spSearchQuery.toLowerCase())
        );
      })
      .sort((a, b) => a.analysis.diffInDays - b.analysis.diffInDays);
  }, [activeSpList, spSearchQuery, spFilter]);

  const displayedSpList = showAllSp ? filteredSpList : filteredSpList.slice(0, 6);
  const latestBerita = useMemo(() => (appData.berita || []).slice(0, 3), [appData.berita]);

  return (
    <div className="py-6 sm:py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      {/* ─── 1. SPLIT HERO + VISUAL SLIDESHOW ─────────────────────────────────── */}
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
      >
        {/* Left: Brand Identity & Primary Actions */}
        <div className="lg:col-span-5 space-y-4">
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1, duration: 0.35 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-medium"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>Portal Satu Pintu • {activePeriod?.name || "2025–2027"}</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.4 }}
            className="space-y-2"
          >
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 leading-tight">
              Pusat Data &amp; Layanan{" "}
              <span className="text-brand-purple">PAC IPNU IPPNU</span> Tahunan
            </h1>
            <p className="text-sm text-slate-500 leading-relaxed">
              Pantau legalitas SP 32 pimpinan, rekap kaderisasi MAKESTA, kabar kegiatan, dan pengajuan surat secara terpadu.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.26, duration: 0.4 }}
            className="flex flex-wrap items-center gap-2.5 pt-1"
          >
            <motion.div whileHover={{ scale: 1.03, y: -1 }} whileTap={{ scale: 0.96 }}>
              <Link
                href="/administrasi"
                className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-brand-purple hover:bg-brand-purpleDark text-white text-xs font-semibold shadow-sm hover:shadow-md hover:shadow-brand-purple/20 transition-all"
              >
                <Send className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                <span>Ajukan Surat / SP</span>
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.03, y: -1 }} whileTap={{ scale: 0.96 }}>
              <Link
                href="/kalender"
                className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-100 hover:bg-slate-200/80 text-slate-800 text-xs font-semibold transition-all"
              >
                <Calendar className="w-3.5 h-3.5 text-slate-600 transition-transform duration-200 group-hover:scale-110" />
                <span>Kalender Agenda</span>
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Right: Visual Photo Slideshow */}
        <div className="lg:col-span-7 relative rounded-xl overflow-hidden border border-slate-200/80 bg-slate-900 aspect-[16/9] sm:aspect-[16/8.5]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="w-full h-full"
            >
              <Link href={activeSlide.href} className="block w-full h-full relative group">
                <Image
                  src={activeSlide.image}
                  alt={activeSlide.title}
                  fill
                  priority
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent" />
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12, duration: 0.35 }}
                  className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 text-white space-y-1.5"
                >
                  <span className="inline-block px-2.5 py-0.5 rounded-md bg-white/15 backdrop-blur-sm text-[11px] font-semibold capitalize">
                    {activeSlide.category}
                  </span>
                  <h2 className="text-sm sm:text-base font-semibold leading-snug line-clamp-2 pr-16">
                    {activeSlide.title}
                  </h2>
                </motion.div>
              </Link>
            </motion.div>
          </AnimatePresence>

          {/* Slide Controls */}
          {heroSlides.length > 1 && (
            <>
              <div className="absolute bottom-4 right-4 flex items-center gap-1.5 z-10">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  type="button"
                  onClick={() =>
                    setSlideIdx((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
                  }
                  aria-label="Slide sebelumnya"
                  className="w-7 h-7 rounded-lg bg-black/40 hover:bg-black/60 text-white flex items-center justify-center backdrop-blur-sm transition"
                >
                  <ChevronLeft className="w-4 h-4" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  type="button"
                  onClick={() => setSlideIdx((prev) => (prev + 1) % heroSlides.length)}
                  aria-label="Slide berikutnya"
                  className="w-7 h-7 rounded-lg bg-black/40 hover:bg-black/60 text-white flex items-center justify-center backdrop-blur-sm transition"
                >
                  <ChevronRight className="w-4 h-4" />
                </motion.button>
              </div>
              <div className="absolute top-3.5 right-3.5 flex items-center gap-1.5 z-10">
                {heroSlides.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSlideIdx(idx)}
                    aria-label={`Pilih slide ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx === slideIdx % heroSlides.length
                        ? "w-5 bg-white"
                        : "w-1.5 bg-white/50 hover:bg-white/80"
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </motion.section>

      {/* ─── 2. 4 RINGKASAN KPI ────────────────────────────────────────────────── */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: "Total Kader",
            value: stats.totalKader.toLocaleString("id-ID"),
            suffix: "",
            icon: Users,
            iconClass: "bg-slate-100 text-slate-700",
          },
          {
            label: "Pimpinan",
            value: "32",
            suffix: "PR & PK",
            icon: Building2,
            iconClass: "bg-slate-100 text-slate-700",
          },
          {
            label: "MAKESTA",
            value: String(stats.totalMakesta),
            suffix: "Kegiatan",
            icon: GraduationCap,
            iconClass: "bg-slate-100 text-slate-700",
          },
          {
            label: `SP Aman (${selectedBanom.toUpperCase()})`,
            value: `${spSummary.rate}%`,
            suffix: "",
            icon: CheckCircle2,
            iconClass: "bg-emerald-50 text-emerald-600",
          },
        ].map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <motion.div
              key={kpi.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + idx * 0.06, duration: 0.35 }}
              whileHover={{ y: -3 }}
              className="group p-4 bg-white rounded-xl border border-slate-200/80 hover:border-slate-300 flex items-center gap-3.5 transition-colors cursor-default"
            >
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-110 group-hover:rotate-3 ${kpi.iconClass}`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">{kpi.label}</p>
                <p className="text-xl font-bold text-slate-900 tabular-nums">
                  {kpi.value}{" "}
                  {kpi.suffix && (
                    <span className="text-xs font-medium text-slate-400">{kpi.suffix}</span>
                  )}
                </p>
              </div>
            </motion.div>
          );
        })}
      </section>

      {/* ─── 3. SPLIT BERITA TERBARU & AGENDA ──────────────────────────────────── */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45 }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
      >
        {/* Left: Berita Terbaru */}
        <div className="lg:col-span-8 bg-white border border-slate-200/80 rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Newspaper className="w-4 h-4 text-brand-purple" />
              <h2 className="text-sm font-bold text-slate-900">Berita &amp; Dokumentasi Terbaru</h2>
            </div>
            <Link
              href="/berita"
              className="group text-xs font-semibold text-brand-purple hover:underline inline-flex items-center gap-1"
            >
              <span>Semua Berita</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>

          {dataLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 animate-pulse">
              {[0, 1, 2].map((i) => (
                <div key={i} className="space-y-2.5">
                  <div className="aspect-video bg-slate-100 rounded-lg" />
                  <div className="h-3.5 w-3/4 bg-slate-200 rounded" />
                  <div className="h-3 w-1/2 bg-slate-100 rounded" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {latestBerita.map((item) => (
                <motion.div
                  key={item.id}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="h-full"
                >
                  <Link
                    href={`/berita/${item.id}`}
                    className="group h-full flex flex-col border border-slate-200/70 hover:border-brand-purple/40 rounded-lg overflow-hidden transition-colors"
                  >
                    <div className="aspect-video relative bg-slate-100 overflow-hidden">
                      <Image
                        src={item.coverImage}
                        alt={item.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-3.5 flex-grow flex flex-col justify-between space-y-2.5">
                      <div className="space-y-1.5">
                        <span className="inline-block text-[11px] font-semibold text-brand-purple bg-violet-50 px-2 py-0.5 rounded capitalize">
                          {item.category}
                        </span>
                        <h3 className="text-xs font-semibold text-slate-900 leading-snug line-clamp-2 group-hover:text-brand-purple transition-colors">
                          {item.title}
                        </h3>
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-100 tabular-nums">
                        <span>
                          {new Date(item.timestamp).toLocaleDateString("id-ID", {
                            day: "numeric",
                            month: "short",
                          })}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="inline-flex items-center gap-1">
                            <Eye className="w-3 h-3" /> {item.views}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <ThumbsUp className="w-3 h-3" /> {item.likes}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Right: Agenda Terdekat & Pintasan */}
        <div className="lg:col-span-4 bg-white border border-slate-200/80 rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-brand-purple" />
              <h2 className="text-sm font-bold text-slate-900">Agenda Terdekat</h2>
            </div>
            <Link
              href="/kalender"
              className="group text-xs font-semibold text-brand-purple hover:underline inline-flex items-center gap-1"
            >
              <span>Kalender</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="space-y-2.5">
            {upcomingAgendas.map((agenda, index) => (
              <div
                key={index}
                className="p-3 rounded-lg bg-slate-50/80 hover:bg-slate-100/70 border border-slate-200/60 space-y-1 transition-all duration-200 hover:translate-x-1"
              >
                <p className="text-xs font-semibold text-slate-900 line-clamp-1">
                  {agenda.title}
                </p>
                <p className="text-[11px] text-slate-500">
                  {agenda.date} • {agenda.time}
                </p>
                <p className="text-[11px] text-slate-400 inline-flex items-center gap-1">
                  <MapPin className="w-3 h-3 flex-shrink-0" />
                  <span className="truncate">{agenda.location}</span>
                </p>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-100 grid grid-cols-2 gap-2">
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/administrasi"
                className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-50 hover:bg-violet-50 border border-slate-200/70 hover:border-brand-purple/30 text-xs font-semibold text-slate-700 hover:text-brand-purple transition"
              >
                <FileText className="w-3.5 h-3.5 text-brand-purple flex-shrink-0" />
                <span>Lacak Surat</span>
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/repository"
                className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-50 hover:bg-violet-50 border border-slate-200/70 hover:border-brand-purple/30 text-xs font-semibold text-slate-700 hover:text-brand-purple transition"
              >
                <BookOpen className="w-3.5 h-3.5 text-brand-purple flex-shrink-0" />
                <span>Repository</span>
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* ─── 4. SPLIT DATA SP & KADERISASI ─────────────────────────────────────── */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45 }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
      >
        {/* Left: Monitoring Legalitas SP */}
        <div className="lg:col-span-7 bg-white border border-slate-200/80 rounded-xl p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <ShieldCheck
                className={`w-4 h-4 ${
                  selectedBanom === "ipnu" ? "text-brand-purple" : "text-emerald-600"
                }`}
              />
              <h2 className="text-sm font-bold text-slate-900">Monitoring Legalitas SP</h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="bg-slate-100 p-0.5 rounded-lg inline-flex border border-slate-200/60">
                <button
                  onClick={() => setSelectedBanom("ipnu")}
                  className={`px-3 py-1 rounded-md text-xs font-semibold transition ${
                    selectedBanom === "ipnu"
                      ? "bg-brand-purple text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  IPNU
                </button>
                <button
                  onClick={() => setSelectedBanom("ippnu")}
                  className={`px-3 py-1 rounded-md text-xs font-semibold transition ${
                    selectedBanom === "ippnu"
                      ? "bg-emerald-600 text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  IPPNU
                </button>
              </div>

              <div className="bg-slate-100 p-0.5 rounded-lg inline-flex border border-slate-200/60">
                <button
                  onClick={() => setSpFilter("all")}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition ${
                    spFilter === "all" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"
                  }`}
                >
                  Semua
                </button>
                <button
                  onClick={() => setSpFilter("attention")}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition ${
                    spFilter === "attention"
                      ? "bg-white text-amber-700 shadow-sm"
                      : "text-slate-500"
                  }`}
                >
                  Kritis/Habis ({spSummary.kritis + spSummary.habis})
                </button>
              </div>
            </div>
          </div>

          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Cari pimpinan atau nomor SP..."
              value={spSearchQuery}
              onChange={(e) => setSpSearchQuery(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg py-1.5 pl-8 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-brand-purple focus:bg-white transition"
            />
          </div>

          <div className="overflow-x-auto rounded-lg border border-slate-200/80">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200/80">
                  <th className="py-2.5 pl-3.5 pr-2">Pimpinan</th>
                  <th className="py-2.5 px-2">Batas Akhir</th>
                  <th className="py-2.5 px-2 text-right">Sisa</th>
                  <th className="py-2.5 pl-2 pr-3.5 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {dataLoading ? (
                  Array.from({ length: 5 }).map((_, idx) => (
                    <tr key={idx} className="animate-pulse">
                      <td className="py-3 pl-3.5 pr-2">
                        <div className="h-3.5 w-32 bg-slate-200 rounded" />
                      </td>
                      <td className="py-3 px-2">
                        <div className="h-3 w-20 bg-slate-100 rounded" />
                      </td>
                      <td className="py-3 px-2">
                        <div className="h-3 w-12 bg-slate-100 rounded ml-auto" />
                      </td>
                      <td className="py-3 pl-2 pr-3.5">
                        <div className="h-5 w-20 bg-slate-100 rounded-full ml-auto" />
                      </td>
                    </tr>
                  ))
                ) : displayedSpList.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="p-6 text-center text-xs text-slate-500">
                      Data pimpinan tidak ditemukan.
                    </td>
                  </tr>
                ) : (
                  displayedSpList.map((item, index) => {
                    const analysis = item.analysis;
                    const formattedDate = new Date(item.expiryDate).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    });

                    return (
                      <tr key={index} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-2.5 pl-3.5 pr-2">
                          <span className="font-semibold text-slate-900 block">{item.name}</span>
                          <span className="text-[11px] font-mono text-slate-400">
                            {item.spNumber}
                          </span>
                        </td>
                        <td className="py-2.5 px-2 text-slate-600">{formattedDate}</td>
                        <td className="py-2.5 px-2 text-right tabular-nums">
                          {analysis.diffInDays < 0 ? (
                            <span className="text-red-600 font-semibold">
                              -{Math.abs(analysis.diffInDays)}h
                            </span>
                          ) : (
                            <span
                              className={
                                analysis.cluster === "kritis"
                                  ? "text-amber-600 font-semibold"
                                  : "text-slate-700"
                              }
                            >
                              {analysis.diffInDays}h
                            </span>
                          )}
                        </td>
                        <td className="py-2.5 pl-2 pr-3.5 text-right">
                          <span
                            className={`inline-block px-2 py-0.5 rounded-full text-[11px] font-semibold ${analysis.badgeClass}`}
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

          <div className="flex items-center justify-between text-xs pt-1">
            {filteredSpList.length > 6 ? (
              <button
                type="button"
                onClick={() => setShowAllSp((prev) => !prev)}
                className="font-semibold text-slate-600 hover:text-slate-900"
              >
                {showAllSp
                  ? "Tampilkan Lebih Sedikit"
                  : `Lihat Semua (${filteredSpList.length} Pimpinan)`}
              </button>
            ) : (
              <span className="text-slate-400">{filteredSpList.length} Pimpinan</span>
            )}
            <Link
              href="/administrasi"
              className="text-brand-purple font-semibold hover:underline inline-flex items-center gap-1"
            >
              <span>Ajukan SP</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Right: Data Kaderisasi & Grafik Ringkas */}
        <div className="lg:col-span-5 bg-white border border-slate-200/80 rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-brand-purple" />
              <h2 className="text-sm font-bold text-slate-900">Data Kaderisasi &amp; Statistik</h2>
            </div>

            <div className="bg-slate-100 p-0.5 rounded-lg inline-flex border border-slate-200/60">
              <button
                onClick={() => setChartTab("sp")}
                className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition ${
                  chartTab === "sp" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"
                }`}
              >
                Grafik SP
              </button>
              <button
                onClick={() => setChartTab("makesta")}
                className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition ${
                  chartTab === "makesta" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"
                }`}
              >
                MAKESTA
              </button>
            </div>
          </div>

          {chartTab === "sp" ? (
            <SpStatusChart spList={activeSpList} />
          ) : (
            <ActivityChart makestaList={appData.makesta} />
          )}

          {/* Recent Makesta List */}
          <div className="pt-3 border-t border-slate-100 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-700">
                Pelaksanaan MAKESTA Terbaru
              </span>
              <Link
                href="/kaderisasi"
                className="text-xs font-semibold text-brand-purple hover:underline inline-flex items-center gap-1"
              >
                <span>Detail</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="space-y-2">
              {(appData.makesta || []).slice(0, 3).map((m, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50/80 border border-slate-200/60 text-xs"
                >
                  <div className="min-w-0 pr-2">
                    <p className="font-semibold text-slate-900 truncate">{m.penyelenggara}</p>
                    <p className="text-[11px] text-slate-500 truncate">
                      {m.tanggal} • {m.tempat}
                    </p>
                  </div>
                  <span className="px-2 py-0.5 rounded-md bg-violet-50 text-brand-purple font-semibold text-[11px] tabular-nums flex-shrink-0">
                    {m.peserta} kader
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
