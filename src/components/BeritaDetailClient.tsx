"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  User,
  Eye,
  ThumbsUp,
  Camera,
  Tag,
  MessageSquare,
  Send,
  Loader2,
} from "lucide-react";
import { useApp } from "@/lib/context/AppContext";
import {
  BeritaItem,
  KomentarItem,
  submitLike,
  submitView,
  submitKomentar,
} from "@/lib/api/client";

interface BeritaDetailClientProps {
  newsId: string;
}

export default function BeritaDetailClient({ newsId }: BeritaDetailClientProps) {
  const router = useRouter();
  const { appData, dataLoading, showToast } = useApp();
  const [news, setNews] = useState<BeritaItem | null>(null);
  const [comments, setComments] = useState<KomentarItem[]>([]);

  const [hasLiked, setHasLiked] = useState(false);
  const [commentName, setCommentName] = useState("");
  const [commentText, setCommentText] = useState("");
  const [submittingComment, setSubmittingComment] = useState(false);

  useEffect(() => {
    if (dataLoading) return;

    const foundNews = (appData.berita || []).find((b) => b.id === newsId);

    if (foundNews) {
      setNews(foundNews);
      const filteredComments = (appData.komentar || []).filter((c) => c.newsId === newsId);
      setComments(filteredComments);
      submitView(newsId).catch(() => {});
    } else {
      showToast("Berita Tidak Ditemukan", "Kembali ke halaman utama.", "error");
      router.push("/berita");
    }
  }, [newsId, appData.berita, appData.komentar, dataLoading, router, showToast]);

  const handleLike = async () => {
    if (hasLiked || !news) return;
    try {
      setHasLiked(true);
      setNews({ ...news, likes: news.likes + 1 });
      await submitLike(newsId);
      showToast("Berita Disukai", "Terima kasih atas partisipasi Anda!", "success");
    } catch (err) {
      console.error(err);
    }
  };

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentName.trim() || !commentText.trim() || submittingComment) return;

    try {
      setSubmittingComment(true);
      await submitKomentar(newsId, commentName, commentText);

      const newComment: KomentarItem = {
        newsId,
        timestamp: new Date().toISOString(),
        name: commentName,
        comment: commentText,
      };

      setComments([newComment, ...comments]);
      setCommentText("");
      setCommentName("");
      showToast("Komentar Dikirim", "Komentar Anda berhasil diterbitkan.", "success");
    } catch {
      showToast("Kirim Gagal", "Terjadi kesalahan saat memposting komentar.", "error");
    } finally {
      setSubmittingComment(false);
    }
  };

  if (dataLoading) {
    return (
      <div className="py-8 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 animate-pulse">
        <div className="h-9 w-36 bg-slate-200 rounded-lg"></div>
        <div className="bg-white border border-slate-200/80 rounded-xl p-6 sm:p-8 space-y-5">
          <div className="h-4 w-32 bg-slate-100 rounded"></div>
          <div className="h-8 w-3/4 bg-slate-200 rounded"></div>
          <div className="w-full h-72 bg-slate-100 rounded-lg"></div>
          <div className="space-y-2">
            <div className="h-3.5 w-full bg-slate-100 rounded"></div>
            <div className="h-3.5 w-5/6 bg-slate-100 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!news) return null;

  return (
    <div className="py-6 sm:py-8 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
      <Link
        href="/berita"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 transition bg-white hover:bg-slate-50 px-3.5 py-2 rounded-lg border border-slate-200"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Kembali ke Berita</span>
      </Link>

      {/* Article Container */}
      <article className="bg-white border border-slate-200/80 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="space-y-3">
          <div className="flex items-center gap-2.5 text-xs">
            <span className="px-2.5 py-0.5 rounded-md bg-violet-50 text-brand-purple font-semibold capitalize">
              {news.category}
            </span>
            <span className="text-slate-300">•</span>
            <span className="text-slate-500 font-medium inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              {new Date(news.timestamp).toLocaleDateString("id-ID", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>
          </div>
          <h1 className="text-xl sm:text-3xl font-bold text-slate-900 leading-tight tracking-tight">
            {news.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 pt-1 text-slate-500 text-xs font-medium">
            <span className="inline-flex items-center gap-1.5 text-slate-700 font-semibold">
              <User className="w-3.5 h-3.5 text-brand-purple" />
              {news.author || "Redaksi PAC IPNU IPPNU Tahunan"}
            </span>
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <Eye className="w-3.5 h-3.5 text-slate-400" /> {news.views} Kali Dilihat
            </span>
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <ThumbsUp className="w-3.5 h-3.5 text-slate-400" /> {news.likes} Menyukai
            </span>
          </div>
        </div>

        {/* Cover Image & Caption */}
        <div>
          <div className="w-full h-[240px] sm:h-[400px] bg-slate-100 rounded-lg overflow-hidden border border-slate-200/70 relative">
            <Image src={news.coverImage} alt={news.title} fill className="object-cover" />
          </div>
          {news.caption && (
            <p className="text-xs text-slate-400 italic text-center mt-2 inline-flex items-center justify-center gap-1.5 w-full">
              <Camera className="w-3.5 h-3.5" /> {news.caption}
            </p>
          )}
        </div>

        {/* Lead / Excerpt Highlight */}
        {news.excerpt && (
          <div className="p-4 rounded-lg bg-slate-50 border-l-2 border-brand-purple text-slate-700 text-sm sm:text-base font-medium leading-relaxed">
            &ldquo;{news.excerpt}&rdquo;
          </div>
        )}

        {/* Content */}
        <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4 whitespace-pre-line">
          {news.content}
        </div>

        {/* Tags */}
        {news.tags && (
          <div className="pt-4 flex flex-wrap items-center gap-2 border-t border-slate-100">
            <span className="text-xs font-medium text-slate-400 mr-1 inline-flex items-center gap-1">
              <Tag className="w-3.5 h-3.5" /> Tag:
            </span>
            {news.tags.split(",").map((t, idx) => {
              const trimmed = t.trim();
              if (!trimmed) return null;
              return (
                <span
                  key={idx}
                  className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-600 text-xs font-medium"
                >
                  #{trimmed}
                </span>
              );
            })}
          </div>
        )}

        {/* Like Action */}
        <div className="pt-5 border-t border-slate-100 flex justify-center">
          <button
            onClick={handleLike}
            disabled={hasLiked}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border text-xs font-semibold transition ${
              hasLiked
                ? "bg-emerald-50 text-emerald-700 border-emerald-200 cursor-default"
                : "bg-white text-slate-700 border-slate-200 hover:border-brand-purple hover:text-brand-purple"
            }`}
          >
            <ThumbsUp className="w-3.5 h-3.5" />
            <span>{hasLiked ? "Berita Telah Disukai" : "Sukai Berita Ini"}</span>
          </button>
        </div>
      </article>

      {/* Comments Section */}
      <section className="bg-white border border-slate-200/80 rounded-xl p-6 sm:p-8 space-y-6">
        <h3 className="font-semibold text-sm text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
          <MessageSquare className="w-4 h-4 text-brand-purple" />
          <span>Komentar ({comments.length})</span>
        </h3>

        <div className="space-y-4 divide-y divide-slate-100">
          {comments.length === 0 ? (
            <p className="text-xs text-slate-400 py-4 text-center">
              Belum ada komentar. Jadilah yang pertama!
            </p>
          ) : (
            comments.map((comment, index) => (
              <div key={index} className={`pt-4 ${index === 0 ? "pt-0" : ""}`}>
                <div className="flex justify-between items-start">
                  <span className="font-semibold text-xs text-slate-900">{comment.name}</span>
                  <span className="text-[11px] text-slate-400">
                    {new Date(comment.timestamp).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "short",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">{comment.comment}</p>
              </div>
            ))
          )}
        </div>

        <form onSubmit={handleCommentSubmit} className="pt-5 border-t border-slate-100 space-y-4">
          <h4 className="font-semibold text-xs text-slate-900">Tulis Komentar Anda</h4>
          <div className="grid grid-cols-1 gap-3">
            <div className="space-y-1">
              <label className="block text-xs font-medium text-slate-600">Nama Anda</label>
              <input
                type="text"
                required
                value={commentName}
                onChange={(e) => setCommentName(e.target.value)}
                placeholder="Masukkan nama lengkap..."
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2 text-xs text-slate-900 focus:outline-none focus:border-brand-purple focus:bg-white transition"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-medium text-slate-600">Isi Komentar</label>
              <textarea
                required
                rows={3}
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Tulis komentar atau apresiasi Anda di sini..."
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2 text-xs text-slate-900 focus:outline-none focus:border-brand-purple focus:bg-white transition"
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={submittingComment}
            className="px-4 py-2 rounded-lg bg-brand-purple hover:bg-brand-purpleDark text-white font-semibold text-xs transition inline-flex items-center gap-2 disabled:opacity-60"
          >
            {submittingComment ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Mengirim...</span>
              </>
            ) : (
              <>
                <Send className="w-3.5 h-3.5" />
                <span>Kirim Komentar</span>
              </>
            )}
          </button>
        </form>
      </section>
    </div>
  );
}
