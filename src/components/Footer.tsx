import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Instagram, ExternalLink, Mail } from "lucide-react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-200/80 py-10 text-xs text-slate-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <Image
            src="/assets/images/logo-bersama.png"
            alt="PAC IPNU IPPNU Tahunan"
            width={34}
            height={34}
            className="object-contain"
          />
          <div>
            <p className="font-semibold text-slate-900 text-sm">
              PAC IPNU IPPNU Kecamatan Tahunan
            </p>
            <p className="text-xs text-slate-500">
              Portal Data &amp; Administrasi Terpadu • Jepara, Jawa Tengah
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-slate-600">
          <Link href="/kontak" className="hover:text-brand-purple transition flex items-center gap-1.5">
            <Mail className="w-3.5 h-3.5" />
            <span>Kontak &amp; Sekretariat</span>
          </Link>
          <a
            href="https://www.instagram.com/pac_ipnuippnutahunan/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-brand-purple transition flex items-center gap-1.5"
          >
            <Instagram className="w-3.5 h-3.5" />
            <span>Instagram</span>
          </a>
          <a
            href="https://linktr.ee/pacipnuippnutahunan"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-brand-purple transition flex items-center gap-1.5"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Linktree PAC</span>
          </a>
        </div>

        <p className="text-xs text-slate-400">
          © {new Date().getFullYear()} PAC IPNU IPPNU Tahunan
        </p>
      </div>
    </footer>
  );
};

export default Footer;
