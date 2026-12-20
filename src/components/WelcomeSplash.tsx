"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";

const SESSION_KEY = "pesantun_welcome_seen";

export default function WelcomeSplash() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const seen = sessionStorage.getItem(SESSION_KEY);
      if (!seen) {
        setVisible(true);
        const timer = setTimeout(() => {
          handleDismiss();
        }, 2400);
        return () => clearTimeout(timer);
      }
    } catch {
      // Abaikan jika sessionStorage tidak tersedia
    }
  }, []);

  const handleDismiss = () => {
    setVisible(false);
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // ignore
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="welcome-splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] bg-slate-950 text-white flex flex-col items-center justify-center px-6 overflow-hidden"
          role="dialog"
          aria-label="Animasi Selamat Datang"
        >
          {/* Ambient subtle radial glow */}
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_40%,rgba(109,40,217,0.28),transparent_60%)]" />

          <div className="relative z-10 flex flex-col items-center text-center max-w-md space-y-6">
            {/* Animated Logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-24 h-24 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md flex items-center justify-center p-3 shadow-2xl shadow-violet-950/50"
            >
              <Image
                src="/assets/images/logo-bersama.png"
                alt="Logo PAC IPNU IPPNU Tahunan"
                width={76}
                height={76}
                priority
                className="object-contain"
              />
            </motion.div>

            {/* Welcome Text */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-2"
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-violet-300">
                Selamat Datang di Portal Satu Pintu
              </p>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                PAC IPNU IPPNU Kecamatan Tahunan
              </h1>
              <p className="text-xs sm:text-sm text-slate-400">
                Satu Data. Satu Organisasi. Satu Perjalanan.
              </p>
            </motion.div>

            {/* Progress Bar */}
            <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 2.2, ease: "easeInOut" }}
                className="h-full bg-gradient-to-r from-violet-400 to-emerald-400 rounded-full"
              />
            </div>

            {/* Skip / Enter Button */}
            <motion.button
              type="button"
              onClick={handleDismiss}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35, duration: 0.3 }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-medium text-slate-200 transition"
            >
              <span>Masuk ke Beranda</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
