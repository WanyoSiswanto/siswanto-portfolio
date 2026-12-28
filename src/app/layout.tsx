import type { Metadata } from "next";
import { Bricolage_Grotesque, Source_Serif_4 } from "next/font/google";
import "./globals.css";

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  variable: "--font-bricolage",
  display: "swap",
});

const sourceSerif4 = Source_Serif_4({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-source-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Siswanto, Validation & Qualification Specialist",
  description:
    "Dua belas tahun pengalaman validasi farmasi GMP, kualifikasi peralatan, sterilisasi, HVAC, CSV, dan pengolahan data SQL di Bandung Barat.",
  authors: [{ name: "Siswanto" }],
  openGraph: {
    title: "Siswanto, Validation & Qualification Specialist",
    description:
      "Portofolio profesional Siswanto di bidang validasi farmasi GMP, kualifikasi peralatan, sterilisasi, CSV, dan pengolahan data SQL.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${bricolageGrotesque.variable} ${sourceSerif4.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[var(--color-paper)] text-[var(--color-ink-2)]">
        {children}
      </body>
    </html>
  );
}
