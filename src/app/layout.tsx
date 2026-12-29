import type { Metadata, Viewport } from "next";
import {
  Playfair_Display,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Siswanto — Validation & Qualification Specialist",
  description:
    "Portofolio profesional Siswanto, Validation & Qualification Specialist dengan 12+ tahun pengalaman manufaktur farmasi CPOB/GMP (IQ/OQ/PQ, Sterilisasi, Media Fill, HVAC Cleanroom, Kalibrasi, CSV) serta pengolahan data SQL, Python, dan Microsoft Excel. Berdomisili di Cisarua, Kabupaten Bandung Barat.",
  keywords: [
    "Siswanto",
    "Validation Specialist",
    "Qualification Specialist",
    "GMP",
    "CPOB",
    "IQ OQ PQ",
    "HVAC Cleanroom",
    "Sterilization Validation",
    "Media Fill",
    "CSV",
    "GAMP 5",
    "21 CFR Part 11",
    "SQL",
    "Python",
    "Bandung Barat",
  ],
  authors: [{ name: "Siswanto" }],
  openGraph: {
    title: "Siswanto — Validation & Qualification Specialist",
    description:
      "12+ tahun pengalaman validasi & kualifikasi farmasi GMP/CPOB, dipadukan dengan rekayasa sistem dan pengolahan data SQL, Python, dan Excel.",
    type: "website",
    locale: "id_ID",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F5F3EF",
};

import { LanguageProvider } from "@/context/LanguageContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${playfairDisplay.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#F5F3EF] text-[#181D24] font-sans antialiased selection:bg-[#E9ECFA] selection:text-[#181D24]">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
