import { LetterSubmission, LetterStatus, LetterType } from "../types";

export function generateTicketNumber(prefix: string = "REQ"): string {
  const year = new Date().getFullYear();
  const randomNum = Math.floor(10000 + Math.random() * 90000);
  return `${prefix}-${year}-${randomNum}`;
}

export const INITIAL_MOCK_LETTERS: LetterSubmission[] = [
  {
    id: "let_01",
    ticketNumber: "REQ-2026-0891",
    type: "REKOMENDASI_SP",
    banom: "ipnu",
    unitName: "PR IPNU Mantingan",
    unitId: "pr_mantingan",
    periodId: "prd_2025_2027",
    noSurat: "012/PR/IPNU/VII/2026",
    tglSurat: "2026-07-28",
    senderName: "Rekan Ahmad Syarif",
    senderPhone: "6282242147243",
    perihal: "Permohonan Rekomendasi Surat Pengesahan (SP) PR IPNU Mantingan Period 2026-2028",
    fileBerkasUrl: "https://drive.google.com/sample_berkas.pdf",
    filePengurusUrl: "https://drive.google.com/sample_pengurus.pdf",
    status: "DIVERIFIKASI",
    catatan: "Berkas fisik permohonan sedang diverifikasi keabsahannya oleh Sekretaris PAC.",
    history: [
      {
        id: "hist_1",
        status: "DIAJUKAN",
        note: "Pengajuan surat berhasil dikirim oleh pengurus ranting.",
        actorName: "Rekan Ahmad Syarif",
        actorRole: "ADMIN_RANTING",
        createdAt: "2026-07-28T10:00:00.000Z",
      },
      {
        id: "hist_2",
        status: "DIVERIFIKASI",
        note: "Berkas fisik permohonan sedang diverifikasi keabsahannya oleh Sekretaris PAC.",
        actorName: "Pimpinan Harian PAC Tahunan",
        actorRole: "ADMIN_PAC",
        createdAt: "2026-07-28T14:30:00.000Z",
      },
    ],
    createdAt: "2026-07-28T10:00:00.000Z",
    updatedAt: "2026-07-28T14:30:00.000Z",
  },
  {
    id: "let_02",
    ticketNumber: "TKT-2026-4819",
    type: "UNDANGAN",
    banom: "bersama",
    unitName: "PK IPNU IPPNU MA Mada Nusantara",
    unitId: "pk_mada_nusantara",
    periodId: "prd_2025_2027",
    noSurat: "005/PK/IPNU-IPPNU/VIII/2026",
    tglSurat: "2026-08-01",
    senderName: "Rekanita Sofia",
    senderPhone: "6282242147243",
    perihal: "Undangan Pelantikan & Makesta PK Mada Nusantara",
    agenda: "Pelantikan & Makesta",
    tempat: "Aula Madrasah Mada Nusantara",
    waktu: "Ahad, 10 Agustus 2026 / 08:00 WIB",
    fileBerkasUrl: "https://drive.google.com/sample_undangan.pdf",
    status: "DISETUJUI",
    catatan: "Surat disposisi diterima & perwakilan PAC dijadwalkan hadir.",
    history: [
      {
        id: "hist_3",
        status: "DIAJUKAN",
        note: "Surat undangan dikirim online.",
        actorName: "Rekanita Sofia",
        actorRole: "ADMIN_KOMISARIAT",
        createdAt: "2026-08-01T09:00:00.000Z",
      },
      {
        id: "hist_4",
        status: "DISETUJUI",
        note: "Surat disposisi diterima & perwakilan PAC dijadwalkan hadir.",
        actorName: "Sekretaris PAC Tahunan",
        actorRole: "ADMIN_PAC",
        createdAt: "2026-08-01T11:20:00.000Z",
      },
    ],
    createdAt: "2026-08-01T09:00:00.000Z",
    updatedAt: "2026-08-01T11:20:00.000Z",
  },
];
