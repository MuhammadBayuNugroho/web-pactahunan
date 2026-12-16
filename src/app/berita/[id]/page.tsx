import type { Metadata } from "next";
import BeritaDetailClient from "@/components/BeritaDetailClient";
import { BeritaItem, mockBeritaData } from "@/lib/api/client";

const DEFAULT_GAS_URL =
  "https://script.google.com/macros/s/AKfycbwkcijUZyu64TO2Z_aIf3qxr3bnrlj3YNFS2kOHm1yNmU2c6_aTzLhrySrSTwM_3clH/exec";

async function fetchBeritaById(id: string): Promise<BeritaItem | undefined> {
  try {
    const baseUrl = process.env.GAS_WEBAPP_URL || DEFAULT_GAS_URL;
    const res = await fetch(`${baseUrl}?action=getSpData`, {
      next: { revalidate: 60 },
      redirect: "follow",
    });
    if (res.ok) {
      const data = await res.json();
      const list = (data.berita || []) as BeritaItem[];
      const match = list.find((b) => String(b.id) === id);
      if (match) return match;
    }
  } catch {
    // Fallback ke mockBeritaData jika GAS tidak dapat dijangkau saat SSR
  }
  return mockBeritaData.find((b) => b.id === id);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const article = await fetchBeritaById(id);

  if (!article) {
    return {
      title: "Berita | PAC IPNU IPPNU Tahunan",
      description: "Portal Berita & Informasi Resmi PAC IPNU IPPNU Kecamatan Tahunan.",
    };
  }

  const description = article.excerpt || article.content.slice(0, 160);
  const imageUrl = article.coverImage || "/assets/images/cover-modul.png";

  return {
    title: `${article.title} | PAC IPNU IPPNU Tahunan`,
    description,
    openGraph: {
      title: article.title,
      description,
      type: "article",
      publishedTime: article.timestamp,
      images: [{ url: imageUrl, alt: article.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description,
      images: [imageUrl],
    },
  };
}

export default async function BeritaDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <BeritaDetailClient newsId={id} />;
}
