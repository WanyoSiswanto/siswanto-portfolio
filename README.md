# Portofolio Profesional — Siswanto (Validation & Qualification Specialist)

Website portofolio profesional single-page yang dibangun menggunakan **Next.js (App Router)**, **Tailwind CSS**, dan **Lucide Icons**, dikonfigurasi dengan static export (`output: "export"`) sehingga siap di-deploy gratis ke **Vercel** maupun **Cloudflare Pages**.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000` pada browser.

## Memperbarui Konten & CV

1. **Data Profil, Pengalaman, Pengujian, & Tautan LinkedIn**: seluruh data terpusat di [`src/data/portfolio.ts`](src/data/portfolio.ts). Anda dapat memperbarui tautan artikel/carousel LinkedIn pada variabel `LINKEDIN_POST_SLOTS`.
2. **File CV PDF**: ganti file [`public/cv-siswanto.pdf`](public/cv-siswanto.pdf) dengan file CV final Anda menggunakan nama file yang sama (`cv-siswanto.pdf`).

## Build Produksi (Static Export)

```bash
npm run build
```

Hasil build statis akan tersimpan di folder `out/`.

## Deploy Gratis

### Opsi 1: Vercel
1. Push repositori ini ke GitHub.
2. Masuk ke [vercel.com](https://vercel.com), pilih **Add New Project**, lalu impor repositori.
3. Framework Preset otomatis terdeteksi sebagai **Next.js** — langsung klik **Deploy**.

### Opsi 2: Cloudflare Pages
1. Push repositori ini ke GitHub.
2. Masuk ke dashboard Cloudflare → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Gunakan pengaturan build berikut:
   - **Build command**: `npm run build`
   - **Build output directory**: `out`
4. Klik **Save and Deploy**.
