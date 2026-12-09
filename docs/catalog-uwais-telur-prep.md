# Persiapan Katalog — Uwais Telur (Client Case Study #1)

Dokumen persiapan untuk menambahkan dua proyek klien nyata **Uwais Telur** ke dalam katalog **Fyuraa Personal Branding** (`fyuraa_personal_branding_web_ai_agents_catalog.html`), selaras dengan aturan kejujuran di `prd-fyuraa-landing-page-catalog.md` dan `fyuraa_design_system_personal_branding_specification.md`.

---

## 1. Proyek 1: Uwais Telur — Bilingual Landing Page & Product Catalog

- **Sumber Lokal:** `C:\dev\apps\client\uwais-telur\uwais-telur-website`
- **Live URL:** `https://uwais-telur-website.pages.dev/`
- **GitHub Repo:** `[REAL DATA — isi jika repo publik, atau kosongkan / tandai private]`
- **Kategori Katalog:** `landing-page` (`Landing Page`)
- **Status:** `Live` (`statusTone: "live"`)
- **Stack:** `HTML`, `CSS`, `Vanilla JS`, `Cloudflare Pages`
- **Ringkasan (EN, sesuai bahasa utama PRD):**
  Bilingual (ID/EN) UMKM landing page and egg catalog for Uwais Telur in South Tambun, Bekasi, with WhatsApp inquiry and Google Maps integration.
- **Highlights:**
  - Bilingual pages (`/`, `/en/`) with custom `404.html`, `hreflang`, JSON-LD, and `sitemap.xml`.
  - Interactive horizontal product showcase supporting touch, trackpad, mouse drag, and arrow controls.
  - Light/dark theme, reduced-motion support, and Cloudflare Pages static security headers (`_headers`).

---

## 2. Proyek 2: Uwais Telur — Desktop POS & UMKM ERP

- **Sumber Lokal:** `C:\dev\apps\client\uwais-telur\uwais-telur-pos`
- **Installation / Release Landing Page:** `https://naufallariff.github.io/uwais-telur-releases/`
- **GitHub / Screenshot Reference:**
  - Arsip publik & screenshots: `https://github.com/naufallariff/uwais-telur-old-pos/tree/main/docs/screenshots`
  - Repo aktif (sesuai `.agents/context.md`): `https://github.com/naufallariff/uwais-telur`
- **Kategori Katalog:** `web-app` (`Desktop App / ERP` — catatan: cek apakah filter UI katalog perlu label `Apps & Systems` atau tetap `Web Apps` / tambah `Case Study`)
- **Status:** `Live` atau `Case Study` (karena aplikasi desktop offline-first tanpa web demo langsung, tautan utama diarahkan ke **Release / Installer Page**: `https://naufallariff.github.io/uwais-telur-releases/`)
- **Stack:** `Tauri v2`, `Rust`, `SQLite (WAL)`, `React 19`, `TypeScript`, `Tailwind CSS v4`
- **Ringkasan (EN, sesuai bahasa utama PRD):**
  Offline-first Windows desktop POS and UMKM ERP for egg wholesale and retail operations with raw ESC/P dot-matrix & thermal printing.
- **Highlights:**
  - Embedded SQLite (WAL mode) with automated `VACUUM INTO` daily backups and atomic sales/purchase transactions.
  - Multi-UOM inventory conversion (pieces, kg, crate, tray), AR/AP aging tracking, and role-based access control (`bcrypt`).
  - Raw ESC/P (`winspool.drv`) printing for EPSON LX-310 dot-matrix and 58mm/80mm thermal receipts, plus a visual receipt designer.

---

## 3. Catatan Implementasi Saat Masuk ke HTML Katalog

1. **Aset Screenshot Website (Desktop 1249×975, Sudah Diunduh):** Tersimpan di `docs/assets/uwais-telur-website/` (diambil dari `https://uwais-telur-website.pages.dev/`):
   - `01-hero.png`
   - `02-section-2.png`
   - `03-section-3.png`
   - `04-section-4.png`
   - `05-footer.png`
2. **Aset Screenshot POS (Sudah Diunduh untuk Review):** Tersimpan di `docs/assets/uwais-telur-pos/` (sumber: `https://github.com/naufallariff/uwais-telur-old-pos/tree/main/docs/screenshots`):
   - `01-login.png`
   - `02-sales-index.png`
   - `03-sales-detail.png`
   - `04-sales-receipt-pdf.png`
   - `05-purchases-index.png`
   - `06-purchases-detail.png`
   - `07-items-index.png`
   - `08-customers-index.png`
   - `09-suppliers-index.png`
   - `10-admins-index.png`
2. **Label Link di Modal/Kartu (`catalogItems`):**
   - Untuk `uwais-telur-website`: tombol utama `Live Site` -> `https://uwais-telur-website.pages.dev/`.
   - Untuk `uwais-telur-pos`: karena tidak ada live web app, tombol utama sebaiknya berlabel `Release Page` / `Installer Page` -> `https://naufallariff.github.io/uwais-telur-releases/` (agar tetap jujur sesuai aturan PRD Section 5.1).
3. **Zero Em-Dash di UI:** Saat memindahkan teks ke UI HTML, hindari karakter em-dash (`—`) pada judul/label sesuai checklist PRD Section 6 dan DESIGN.md Section 3.3.
