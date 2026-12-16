export interface SpItem {
  name: string;
  type: "ranting" | "komisariat";
  spNumber: string;
  expiryDate: string;
  phone?: string;
  email?: string;
}

export interface MakestaDetail {
  penyelenggara: string;
  tanggal: string;
  tempat: string;
  peserta: number;
}

export interface MakestaItem {
  penyelenggara: string;
  tanggal: string;
  tempat: string;
  peserta: number;
  praMakesta: MakestaDetail;
  makesta: MakestaDetail;
  rtl: [MakestaDetail, MakestaDetail, MakestaDetail];
}

export interface BeritaItem {
  id: string;
  timestamp: string;
  title: string;
  content: string;
  category: "kegiatan" | "info" | "pengumuman" | "opini";
  coverImage: string;
  likes: number;
  views: number;
  author?: string;
  excerpt?: string;
  caption?: string;
  tags?: string;
  status?: "published" | "draft";
}

export interface KomentarItem {
  newsId: string;
  timestamp: string;
  name: string;
  comment: string;
}

export interface RepoItem {
  id: string;
  title: string;
  description: string;
  category: "buku" | "modul" | "surat";
  driveId: string;
  coverImage: string;
}

export interface AdministrasiItem {
  timestamp: string;
  ticketNumber: string;
  pimpinan: string;
  jenis: string;
  noSurat: string;
  tanggal: string;
  status: string;
  catatan?: string;
}

export interface AgendaItem {
  id: string;
  title: string;
  organizer: string;
  organizerType: "PAC" | "PR" | "PK";
  date: string;
  time: string;
  location: string;
  pic: string;
  status: "Selesai" | "Mendatang";
}

export interface SettingsObj {
  pdfIpnuUrl?: string;
  pdfIppnuUrl?: string;
  secName?: string;
  secWa?: string;
}

export interface SpLegalityAnalysis {
  diffInDays: number;
  cluster: "aman" | "kritis" | "habis";
  statusLabel: string;
  badgeClass: string;
}

// Full Units: 17 Ranting + 15 Komisariat = 32 Pimpinan
const ALL_RANTINGS = [
  "Kecapi I", "Kecapi II", "Kecapi III", "Tahunan", "Mantingan", 
  "Langon", "Sukodono", "Tegalsambi", "Petekeyan", "Mangunan", 
  "Semat", "Teluk Awur", "Senenan", "Krapyak", "Platar", "Ngabul", "Demangan"
];

const ALL_KOMISARIATS = [
  "MTs Al Hidayah", "MTs Mada Nusantara", "MA Mada Nusantara",
  "MTs NU Nahdlatul Fata", "MA NU Nahdlatul Fata", "MA Masalikil Huda",
  "MA Al Anwar", "MTs Al Anwar", "MTs Al Ikhlas", "MTs Zumratul Wildan",
  "SMK Al Hidayah", "MA Zumratul Wildan", "MTs Masalikil Huda",
  "MA Mafatihul Akhlaq", "MTs Mafatihul Akhlaq"
];

// Fallback Mock Data with full 32 Units
export const mockSpData: { ipnu: SpItem[]; ippnu: SpItem[] } = {
  ipnu: [
    ...ALL_RANTINGS.map((r, idx) => ({
      name: `PR IPNU ${r}`,
      type: "ranting" as const,
      spNumber: `${String(idx + 10).padStart(3, "0")}/IPNU/SP/A/${["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII"][idx % 12]}/2025`,
      expiryDate: idx % 4 === 0 ? "2026-04-15" : idx % 3 === 0 ? "2026-08-20" : "2027-02-10",
      phone: "6282242147243",
      email: `pr.ipnu.${r.toLowerCase().replace(/\s+/g, "")}@gmail.com`
    })),
    ...ALL_KOMISARIATS.map((k, idx) => ({
      name: `PK IPNU ${k}`,
      type: "komisariat" as const,
      spNumber: `${String(idx + 50).padStart(3, "0")}/IPNU/SP/B/${["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII"][idx % 12]}/2025`,
      expiryDate: idx % 3 === 0 ? "2026-05-10" : "2027-03-15",
      phone: "6282242147243",
      email: `pk.ipnu.${k.toLowerCase().replace(/[^a-z0-9]/g, "")}@gmail.com`
    }))
  ],
  ippnu: [
    ...ALL_RANTINGS.map((r, idx) => ({
      name: `PR IPPNU ${r}`,
      type: "ranting" as const,
      spNumber: `${String(idx + 10).padStart(3, "0")}/IPPNU/SP/A/${["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII"][idx % 12]}/2025`,
      expiryDate: idx % 4 === 0 ? "2026-04-15" : idx % 3 === 0 ? "2026-08-20" : "2027-02-10",
      phone: "6282242147243",
      email: `pr.ippnu.${r.toLowerCase().replace(/\s+/g, "")}@gmail.com`
    })),
    ...ALL_KOMISARIATS.map((k, idx) => ({
      name: `PK IPPNU ${k}`,
      type: "komisariat" as const,
      spNumber: `${String(idx + 50).padStart(3, "0")}/IPPNU/SP/B/${["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII"][idx % 12]}/2025`,
      expiryDate: idx % 3 === 0 ? "2026-05-10" : "2027-03-15",
      phone: "6282242147243",
      email: `pk.ippnu.${k.toLowerCase().replace(/[^a-z0-9]/g, "")}@gmail.com`
    }))
  ]
};

export const mockMakestaData: MakestaItem[] = [
  {
    penyelenggara: "PR Desa Mantingan",
    tanggal: "14-15/03/2026",
    tempat: "SDN 2 Mantingan",
    peserta: 35,
    praMakesta: { penyelenggara: "PR IPNU IPPNU Mantingan", tanggal: "07/03/2026", tempat: "Madin Mantingan", peserta: 35 },
    makesta: { penyelenggara: "PR IPNU IPPNU Mantingan", tanggal: "14-15/03/2026", tempat: "SDN 2 Mantingan", peserta: 35 },
    rtl: [
      { penyelenggara: "PR IPNU IPPNU Mantingan", tanggal: "28/03/2026", tempat: "Serambi Masjid Mantingan", peserta: 32 },
      { penyelenggara: "PR IPNU IPPNU Mantingan", tanggal: "11/04/2026", tempat: "Rumah Rekan Ketua", peserta: 30 },
      { penyelenggara: "PR IPNU IPPNU Mantingan", tanggal: "25/04/2026", tempat: "Balai Desa Mantingan", peserta: 28 }
    ]
  },
  {
    penyelenggara: "PK MA Hasyim Asy'ari",
    tanggal: "18/04/2026",
    tempat: "Aula Madrasah",
    peserta: 48,
    praMakesta: { penyelenggara: "PK IPNU IPPNU MA Hasyim Asy'ari", tanggal: "11/04/2026", tempat: "Kelas X MA", peserta: 48 },
    makesta: { penyelenggara: "PK IPNU IPPNU MA Hasyim Asy'ari", tanggal: "18/04/2026", tempat: "Aula Madrasah", peserta: 48 },
    rtl: [
      { penyelenggara: "PK IPNU IPPNU MA Hasyim Asy'ari", tanggal: "25/04/2026", tempat: "Perpustakaan Madrasah", peserta: 46 },
      { penyelenggara: "PK IPNU IPPNU MA Hasyim Asy'ari", tanggal: "02/05/2026", tempat: "Laboratorium Komputer", peserta: 45 },
      { penyelenggara: "PK IPNU IPPNU MA Hasyim Asy'ari", tanggal: "09/05/2026", tempat: "Aula Madrasah", peserta: 45 }
    ]
  },
  {
    penyelenggara: "PR Desa Senenan",
    tanggal: "09-10/05/2026",
    tempat: "Madin Senenan",
    peserta: 30,
    praMakesta: { penyelenggara: "PR IPNU IPPNU Senenan", tanggal: "02/05/2026", tempat: "Serambi Masjid Senenan", peserta: 30 },
    makesta: { penyelenggara: "PR IPNU IPPNU Senenan", tanggal: "09-10/05/2026", tempat: "Madin Senenan", peserta: 30 },
    rtl: [
      { penyelenggara: "PR IPNU IPPNU Senenan", tanggal: "23/05/2026", tempat: "Madin Senenan", peserta: 28 },
      { penyelenggara: "PR IPNU IPPNU Senenan", tanggal: "06/06/2026", tempat: "Rumah Rekan Ketua", peserta: 27 },
      { penyelenggara: "PR IPNU IPPNU Senenan", tanggal: "20/06/2026", tempat: "Balai Desa Senenan", peserta: 25 }
    ]
  },
  {
    penyelenggara: "PR Desa Tegalsambi",
    tanggal: "06-07/06/2026",
    tempat: "MTS Tegalsambi",
    peserta: 42,
    praMakesta: { penyelenggara: "PR IPNU IPPNU Tegalsambi", tanggal: "30/05/2026", tempat: "Serambi Masjid Tegalsambi", peserta: 42 },
    makesta: { penyelenggara: "PR IPNU IPPNU Tegalsambi", tanggal: "06-07/06/2026", tempat: "MTS Tegalsambi", peserta: 42 },
    rtl: [
      { penyelenggara: "PR IPNU IPPNU Tegalsambi", tanggal: "20/06/2026", tempat: "MTS Tegalsambi", peserta: 40 },
      { penyelenggara: "PR IPNU IPPNU Tegalsambi", tanggal: "04/07/2026", tempat: "Rumah Rekan Ketua", peserta: 38 },
      { penyelenggara: "PR IPNU IPPNU Tegalsambi", tanggal: "18/07/2026", tempat: "Balai Desa Tegalsambi", peserta: 38 }
    ]
  }
];

export const mockBeritaData: BeritaItem[] = [
  {
    id: "1",
    timestamp: "2026-06-15T10:00:00.000Z",
    title: "Sukses Gelar LAKMUD I, PAC Tahunan Siap Cetak Organisatoris Handal",
    author: "Tim Media PAC",
    excerpt: "Latihan Kader Muda perdana PAC Tahunan sukses mencetak puluhan kader militan dan siap memimpin organisasi.",
    content: "Latihan Kader Muda (LAKMUD) perdana yang diselenggarakan oleh PAC Tahunan sukses menjaring puluhan peserta terbaik se-Tahunan. Acara ini berlangsung dengan khidmat dan diisi oleh pemateri-pemateri handal.",
    category: "kegiatan",
    coverImage: "/assets/images/cover-modul.png",
    caption: "Suasana pembukaan forum LAKMUD I PAC Tahunan bersama jajaran MWC NU.",
    tags: "Kaderisasi, Lakmud, PAC Tahunan",
    status: "published",
    likes: 12,
    views: 145
  },
  {
    id: "2",
    timestamp: "2026-06-10T14:30:00.000Z",
    title: "Silaturahmi Bersama MWC NU Tahunan: Menjaga Sanad Amaliyah",
    author: "Lembaga Pers PAC",
    excerpt: "Mempererat ukhuwah nahdliyyah, jajaran pengurus PAC sowan ke jajaran Syuriah dan Tanfidziyah MWC NU Tahunan.",
    content: "Dalam rangka mempererat ukhuwah nahdliyyah, pengurus PAC berkunjung ke jajaran Syuriah dan Tanfidziyah MWC NU Kecamatan Tahunan. Pertemuan ini menghasilkan beberapa program sinergis bersama.",
    category: "info",
    coverImage: "/assets/images/logo-bersama.png",
    caption: "Pertemuan hangat antara pengurus harian PAC dan MWC NU Tahunan.",
    tags: "Silaturahmi, MWC NU, Ukhuwah",
    status: "published",
    likes: 5,
    views: 85
  }
];

export const mockRepoData: RepoItem[] = [
  {
    id: "pedoman-1",
    title: "Buku Pedoman Kaderisasi IPNU IPPNU",
    description: "Buku panduan kurikulum kaderisasi formal resmi hasil Kongres.",
    category: "buku",
    driveId: "1AQ00D1srOr53Jjf5w377NkFgLD5V-8e2",
    coverImage: "/assets/images/cover-modul.png"
  },
  {
    id: "art-1",
    title: "AD / ART Hasil Kongres Terbaru",
    description: "Landasan konstitusional organisasi tingkat nasional.",
    category: "buku",
    driveId: "1B0ci-oiR9-izbp-sn0Zhy_sQJ8hRuoqC",
    coverImage: "/assets/images/logo-bersama.png"
  },
  {
    id: "template-1",
    title: "Template Surat Permohonan SP Rekomendasi",
    description: "Format resmi pengajuan rekomendasi Surat Pengesahan (SP).",
    category: "surat",
    driveId: "1JHAH_eeS2504wE6GClRElK_XsaQiDwll",
    coverImage: "/assets/images/logo-ipnu.png"
  }
];

// Legality Analyzer Utility
export function analyzeSpLegality(dateString: string): SpLegalityAnalysis {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const expDate = new Date(dateString);
  expDate.setHours(0, 0, 0, 0);
  const diffInTime = expDate.getTime() - today.getTime();
  const diffInDays = Math.ceil(diffInTime / (1000 * 60 * 60 * 24));

  let cluster: SpLegalityAnalysis["cluster"] = "aman";
  let statusLabel = "SP Aktif (Aman)";
  let badgeClass = "bg-emerald-50 text-emerald-600 border border-emerald-100";

  if (diffInDays < 0) {
    cluster = "habis";
    statusLabel = "Masa Berlaku Habis";
    badgeClass = "bg-red-50 text-red-650 border border-red-100";
  } else if (diffInDays <= 90) {
    cluster = "kritis";
    statusLabel = `Kritis (< 3 Bulan)`;
    badgeClass = "bg-amber-50 text-amber-600 border border-amber-100";
  }

  return { diffInDays, cluster, statusLabel, badgeClass };
}

// Validasi file unggahan sebelum konversi Base64
export const MAX_UPLOAD_SIZE_BYTES = 4 * 1024 * 1024; // 4 MB
export const ALLOWED_DOC_TYPES = [
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

export function validateUploadFile(
  file: File,
  allowedTypes: string[] = ALLOWED_DOC_TYPES,
  maxBytes: number = MAX_UPLOAD_SIZE_BYTES
): string | null {
  if (file.size > maxBytes) {
    const maxMb = (maxBytes / (1024 * 1024)).toFixed(0);
    return `Ukuran berkas "${file.name}" melebihi batas maksimal ${maxMb} MB.`;
  }
  if (allowedTypes.length > 0 && file.type && !allowedTypes.includes(file.type)) {
    return `Format berkas "${file.name}" tidak didukung. Gunakan PDF, JPG, PNG, atau DOCX.`;
  }
  return null;
}

// Fetch all database records via Next.js server proxy
export async function getSpData() {
  try {
    const res = await fetch("/api/gas?action=getSpData", { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP error: ${res.status}`);
    const data = await res.json();
    if (data.status === "error") throw new Error(data.message || "Gagal memuat data");
    const rawIpnu = (data.ipnu || []) as SpItem[];
    const rawIppnu = (data.ippnu || []) as SpItem[];

    // Reconcile with 32 units: live sheet edits take precedence; missing units fall back to standard list
    const reconciledIpnu: SpItem[] = mockSpData.ipnu.map((mockItem) => {
      const match = rawIpnu.find((item) => 
        item.name.toLowerCase().trim() === mockItem.name.toLowerCase().trim()
      );
      return match || mockItem;
    });
    rawIpnu.forEach((item) => {
      if (!reconciledIpnu.some((r) => r.name.toLowerCase().trim() === item.name.toLowerCase().trim())) {
        reconciledIpnu.push(item);
      }
    });

    const reconciledIppnu: SpItem[] = mockSpData.ippnu.map((mockItem) => {
      const match = rawIppnu.find((item) => 
        item.name.toLowerCase().trim() === mockItem.name.toLowerCase().trim()
      );
      return match || mockItem;
    });
    rawIppnu.forEach((item) => {
      if (!reconciledIppnu.some((r) => r.name.toLowerCase().trim() === item.name.toLowerCase().trim())) {
        reconciledIppnu.push(item);
      }
    });

    return {
      ipnu:         reconciledIpnu,
      ippnu:        reconciledIppnu,
      makesta:      (data.makesta && data.makesta.length > 0 ? data.makesta : mockMakestaData) as MakestaItem[],
      berita:       (data.berita && data.berita.length > 0 ? data.berita : mockBeritaData) as BeritaItem[],
      komentar:     (data.komentar || []) as KomentarItem[],
      settings:     (data.settings || {}) as SettingsObj,
      repository:   (data.repository && data.repository.length > 0 ? data.repository : mockRepoData) as RepoItem[],
      administrasi: (data.administrasi || []) as AdministrasiItem[],
      agenda:       (data.agenda || []) as AgendaItem[],
    };
  } catch (err) {
    console.warn("Gagal memuat data dari Google Sheets. Menggunakan data fallback lokal.", err);
    return {
      ipnu:         mockSpData.ipnu,
      ippnu:        mockSpData.ippnu,
      makesta:      mockMakestaData,
      berita:       mockBeritaData,
      komentar:     [],
      settings:     {},
      repository:   mockRepoData,
      administrasi: [] as AdministrasiItem[],
      agenda:       [] as AgendaItem[],
    };
  }
}

// Post form submit helper via Next.js server proxy (tanpa no-cors)
async function postToBackend(payload: Record<string, unknown>) {
  const res = await fetch("/api/gas", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({ status: "error", message: "Respons server tidak valid." }));
  if (!res.ok || data.status === "error") {
    throw new Error(data.message || `HTTP error: ${res.status}`);
  }
  return data;
}

// Submit SP Form
export async function submitSpForm(data: {
  ticketNumber?: string;
  banom: "ipnu" | "ippnu";
  unitName: string;
  spNumber: string;
  spDate: string;
  senderName: string;
  senderPhone: string;
  fileBerkasName: string;
  fileBerkasData: string;
  fileBerkasType: string;
  filePengurusName: string;
  filePengurusData: string;
  filePengurusType: string;
}) {
  return postToBackend({
    action: "submitSp",
    timestamp: new Date().toISOString(),
    ...data,
  });
}

// Submit Undangan Form
export async function submitUndanganForm(data: {
  ticketNumber?: string;
  pimpinan: string;
  nomorSurat: string;
  pengirim: string;
  nohp: string;
  agenda: string;
  tempat: string;
  waktu: string;
  fileName: string;
  fileData: string;
  fileType: string;
}) {
  return postToBackend({
    action: "submitUndangan",
    timestamp: new Date().toISOString(),
    ...data,
  });
}

// Submit Kaderisasi Form
export async function submitKaderisasiForm(data: {
  asal: string;
  perihal: string;
  pengirim: string;
  nohp: string;
  tanggal: string;
  keterangan: string;
  fileName: string;
  fileData: string;
  fileType: string;
}) {
  return postToBackend({
    action: "submitKaderisasi",
    timestamp: new Date().toISOString(),
    ...data,
  });
}

// Admin Action helper (PIN disuntikkan otomatis oleh server proxy /api/gas)
async function postAdminAction(action: string, payload: Record<string, unknown>) {
  return postToBackend({
    action,
    ...payload,
  });
}

export async function adminAddSp(banom: "ipnu" | "ippnu", item: SpItem, _pin?: string) {
  return postAdminAction("adminAddSp", { banom, ...item });
}

export async function adminUpdateSp(banom: "ipnu" | "ippnu", index: number, item: SpItem, _pin?: string) {
  return postAdminAction("adminUpdateSp", { banom, index, ...item });
}

export async function adminDeleteSp(banom: "ipnu" | "ippnu", index: number, _pin?: string) {
  return postAdminAction("adminDeleteSp", { banom, index });
}

export async function adminAddMakesta(item: MakestaItem, _pin?: string) {
  return postAdminAction("adminAddMakesta", item as unknown as Record<string, unknown>);
}

export async function adminUpdateMakesta(index: number, item: MakestaItem, _pin?: string) {
  return postAdminAction("adminUpdateMakesta", { index, ...item });
}

export async function adminDeleteMakesta(index: number, _pin?: string) {
  return postAdminAction("adminDeleteMakesta", { index });
}

export async function adminAddRepo(item: RepoItem, _pin?: string) {
  return postAdminAction("adminAddRepo", item as unknown as Record<string, unknown>);
}

export async function adminUpdateRepo(index: number, item: RepoItem, _pin?: string) {
  return postAdminAction("adminUpdateRepo", { index, ...item });
}

export async function adminDeleteRepo(index: number, _pin?: string) {
  return postAdminAction("adminDeleteRepo", { index });
}

export async function adminAddBerita(item: Partial<BeritaItem> & Record<string, unknown>, _pin?: string) {
  return postAdminAction("adminAddBerita", item);
}

export async function adminUpdateBerita(index: number, item: Partial<BeritaItem> & Record<string, unknown>, _pin?: string) {
  return postAdminAction("adminUpdateBerita", { index, ...item });
}

export async function adminDeleteBerita(indexOrId: number | string, _pin?: string) {
  if (typeof indexOrId === "string") {
    return postAdminAction("adminDeleteBerita", { id: indexOrId });
  }
  return postAdminAction("adminDeleteBerita", { index: indexOrId });
}

export async function adminUpdateSettings(settings: SettingsObj, _pin?: string) {
  return postAdminAction("adminUpdateSettings", settings as unknown as Record<string, unknown>);
}

export async function adminUpdateLetterStatus(ticketNumber: string, status: string, catatan: string) {
  return postAdminAction("adminUpdateLetterStatus", { ticketNumber, status, catatan });
}

export async function submitLike(newsId: string) {
  return postToBackend({ action: "submitLike", newsId });
}

export async function submitView(newsId: string) {
  return postToBackend({ action: "submitView", newsId });
}

export async function submitKomentar(newsId: string, name: string, comment: string) {
  return postToBackend({
    action: "submitKomentar",
    newsId,
    timestamp: new Date().toISOString(),
    name,
    comment,
  });
}
