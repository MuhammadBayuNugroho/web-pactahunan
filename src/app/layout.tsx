import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "@/lib/context/AppContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WelcomeSplash from "@/components/WelcomeSplash";

export const metadata: Metadata = {
  title: "PAC IPNU IPPNU Tahunan - Portal Data Terpadu",
  description: "Portal Data Terpadu, Digital Office, Knowledge Center, dan Dashboard Monitoring PAC IPNU IPPNU Kecamatan Tahunan, Jepara.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        />
      </head>
      <body className="min-h-screen flex flex-col justify-between antialiased bg-slate-50 text-slate-900 selection:bg-brand-purple selection:text-white">
        <AppProvider>
          <WelcomeSplash />
          <Navbar />
          <main className="flex-grow w-full">
            {children}
          </main>
          <Footer />
        </AppProvider>
      </body>
    </html>
  );
}
