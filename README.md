# Alindra Setya Ardana — Personal Website

Website personal Alindra Setya Ardana, Presales Engineer & Technology Builder.
Live di [www.alindra.my.id](https://www.alindra.my.id).

Rebuild dari versi static HTML lama (masih tersimpan di branch
[`backup-main-static`](../../tree/backup-main-static), juga dipakai sebagai
fallback GitHub Pages kalau server production sedang down) menjadi Next.js App
Router dengan animasi Framer Motion dan konten bilingual (Indonesia/English).

## Stack

- **Next.js** (App Router) + TypeScript
- **Tailwind CSS v4**
- **Framer Motion** — scroll reveal, staggered hero, pinned slideshow di
  section Proyek
- **next/image** + `sharp` — optimasi gambar
- Deploy sebagai **Docker image** (self-hosted di VPS, di belakang Cloudflare)

## Struktur konten

Semua teks (Indonesia + English) dipusatkan di [`content/data.ts`](content/data.ts)
sebagai objek typed, supaya section components tinggal `.map()`. Bahasa bisa
di-switch lewat tombol ID/EN di navbar (client-side, tersimpan di
`localStorage`, tanpa routing terpisah).

Halaman:
- `/` — homepage (hero, tentang, peran presales, area pengalaman, 5 studi
  kasus proyek terbaik, CTA catatan & buku)
- `/proyek` — semua proyek & eksperimen
- `/buku` dan `/buku/[slug]` — daftar buku dan halaman detail per buku
- `/kontak` — halaman kontak (juga ada sebagai section scroll di homepage)

## Development

Dev server jalan di dalam Docker (WSL di Windows), bukan `npm run dev`
langsung di host:

```bash
docker compose -f docker-compose.dev.yml up -d
```

Buka [http://localhost:8080](http://localhost:8080). Ada bind mount + hot
reload aktif.

Kalau butuh jalankan tanpa Docker:

```bash
npm install
npm run dev
```

## Production build

```bash
docker build -t alindra-site .
```

Multi-stage build (`deps` → `builder` → `runner`), runtime pakai
`node:20-alpine`, non-root user, `output: 'standalone'` biar image ringkas.

Deploy ke VPS pakai `docker save`/`docker load` (bukan clone + build di
server):

```bash
docker save alindra-site:latest | gzip > dist/alindra-site.tar.gz
# scp dist/alindra-site.tar.gz ke VPS, lalu di VPS:
docker load -i alindra-site.tar.gz
docker compose -f docker-compose.prod.yml up -d
```

SSL/TLS dihandle penuh oleh Cloudflare (Tunnel) — tidak ada cert apapun yang
perlu di-setup di container atau VPS.

## Yang sengaja tidak ada

- CMS — konten statis di `content/data.ts`, cukup untuk satu orang
- Auth/login, database
- Test suite (Jest/Playwright) — situs konten, bukan aplikasi dengan business
  logic
