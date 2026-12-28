# Portofolio Personal Branding — Siswanto (Validation & Qualification Specialist)

Website portofolio eksekutif single-page yang dibangun menggunakan **Next.js (App Router)**, **Tailwind CSS**, **Framer Motion**, dan **Lucide Icons**, dikonfigurasi dengan static export (`output: "export"`) sehingga siap di-deploy gratis ke **Vercel** maupun **Cloudflare Pages**.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000` pada browser.

## Aset & Pembaruan Konten

- **Foto Portrait Hero**: [`public/images/siswanto-hero.png`](public/images/siswanto-hero.png) (PNG transparan).
- **CV PDF**: [`public/cv-siswanto.pdf`](public/cv-siswanto.pdf) (langsung terhubung ke tombol **Download CV** di Navbar & Footer).
- **Data Profil, Keahlian, Pengalaman & Karya**: terpusat di [`src/data/portfolio.ts`](src/data/portfolio.ts).

## Build Produksi (Static Export)

```bash
npm run build
```

Hasil build statis tersimpan di folder `out/`.

## Deploy Gratis

- **Vercel**: Impor repositori GitHub `WanyoSiswanto/siswanto-portfolio` di [vercel.com/new](https://vercel.com/new) dan klik **Deploy**.
- **Cloudflare Pages**: Hubungkan repositori GitHub dengan build command `npm run build` dan build output directory `out`.
