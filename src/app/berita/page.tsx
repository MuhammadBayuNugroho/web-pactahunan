"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, Newspaper, User, Eye, ThumbsUp } from "lucide-react";
import { useApp } from "@/lib/context/AppContext";

export default function BeritaPage() {
  const { appData, dataLoading } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categories = [
    { key: "all", label: "Semua" },
    { key: "kegiatan", label: "Kegiatan" },
    { key: "info", label: "Informasi" },
    { key: "pengumuman", label: "Pengumuman" },
    { key: "opini", label: "Opini" },
  ];

  const filteredNews = appData.berita.filter((item) => {
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.excerpt && item.excerpt.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (item.tags && item.tags.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="py-6 sm:py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-2 border-b border-slate-200/80">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            Berita &amp; Publikasi
          </h1>
          <p className="text-sm text-slate-500">
            Kabar kegiatan, pengumuman resmi, dan opini kader PAC IPNU IPPNU Tahunan.
          </p>
        </div>
      </div>

      {/* Filter & Search Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5 bg-slate-100 p-1 rounded-lg border border-slate-200/70 self-start">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setSelectedCategory(cat.key)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition ${
                selectedCategory === cat.key
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Cari berita atau topik..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-lg py-2 pl-8 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-brand-purple transition"
          />
        </div>
      </div>

      {/* News Grid */}
      {dataLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="bg-white border border-slate-200/80 rounded-xl overflow-hidden animate-pulse"
            >
              <div className="w-full aspect-video bg-slate-100"></div>
              <div className="p-5 space-y-3">
                <div className="h-3 w-20 bg-slate-100 rounded"></div>
                <div className="h-4 w-full bg-slate-200 rounded"></div>
                <div className="h-4 w-3/4 bg-slate-200 rounded"></div>
                <div className="h-3 w-full bg-slate-100 rounded"></div>
              </div>
            </div>
          ))}
        </div>
      ) : filteredNews.length === 0 ? (
        <div className="py-12 text-center space-y-3 bg-white border border-slate-200/80 rounded-xl">
          <div className="w-11 h-11 rounded-lg bg-slate-100 flex items-center justify-center text-slate-400 mx-auto">
            <Newspaper className="w-5 h-5" />
          </div>
          <div>
            <p className="font-semibold text-slate-800 text-sm">Berita Tidak Ditemukan</p>
            <p className="text-xs text-slate-500 mt-1">
              Coba sesuaikan kata kunci pencarian atau kategori filter Anda.
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredNews.map((item) => (
            <Link
              href={`/berita/${item.id}`}
              key={item.id}
              className="group flex flex-col bg-white border border-slate-200/80 hover:border-slate-300 rounded-xl overflow-hidden transition-colors"
            >
              <div className="w-full aspect-video bg-slate-100 relative overflow-hidden">
                <Image
                  src={item.coverImage}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-block text-[11px] font-semibold text-brand-purple bg-violet-50 px-2 py-0.5 rounded-md capitalize">
                      {item.category}
                    </span>
                    <span className="text-[11px] text-slate-400 font-medium truncate max-w-[140px] inline-flex items-center gap-1">
                      <User className="w-3 h-3" />
                      {item.author || "Redaksi PAC"}
                    </span>
                  </div>
                  <h3 className="font-semibold text-sm text-slate-900 leading-snug group-hover:text-brand-purple transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed">
                    {item.excerpt || item.content}
                  </p>
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-400 font-medium pt-3 border-t border-slate-100">
                  <span>
                    {new Date(item.timestamp).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                  <div className="flex items-center gap-3 tabular-nums">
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
          ))}
        </div>
      )}
    </div>
  );
}
