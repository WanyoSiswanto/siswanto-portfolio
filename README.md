# Portofolio — Siswanto (Validation & Qualification Specialist)

Website portofolio single-page yang dibangun menggunakan **Next.js (App Router)** dan **Tailwind CSS** mengikuti prinsip desain anti-slop **Hallmark Editorial** (kertas putih-hangat tak berlapis, tinta pekat, `Bricolage Grotesque` terkondensasi dipadukan `Source Serif 4`, garis tebal 4px dan hairline 1px, sudut siku 0px, serta satu aksen hijau cetak), siap di-deploy gratis ke **Vercel** atau **Cloudflare Pages** melalui static export (`output: "export"`).

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

## Aset & Pembaruan Konten

- **Foto Portrait**: [`public/images/siswanto-hero.png`](public/images/siswanto-hero.png)
- **File CV**: [`public/cv-siswanto.pdf`](public/cv-siswanto.pdf) (timpa file ini setelah Anda memperbarui CV final Anda)
- **Data Profil, Keahlian & Karier**: [`src/data/portfolio.ts`](src/data/portfolio.ts)

## Build & Deploy Gratis

```bash
npm run build
```

- **Vercel**: Impor repositori `WanyoSiswanto/siswanto-portfolio` di [vercel.com/new](https://vercel.com/new) dan klik **Deploy**.
- **Cloudflare Pages**: Gunakan build command `npm run build` dan build output directory `out`.
