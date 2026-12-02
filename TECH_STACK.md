# Tech Stack — StackMatch Native

Dokumen ini menjelaskan teknologi, library, dan layanan eksternal yang digunakan pada proyek **StackMatch Native** serta kapan masing-masing teknologi tersebut dipakai.

---

## 1. Arsitektur Umum

StackMatch Native dibangun sebagai **Static Multi-Page Application (MPA)** tanpa build tool, bundler, maupun framework SPA (seperti React/Vite). Seluruh kode berjalan langsung di browser menggunakan HTML, CSS, dan Vanilla JavaScript dengan pola namespace global `window.StackMatch`.

---

## 2. Frontend Core

| Teknologi | Peran | Kapan Dipakai |
| :--- | :--- | :--- |
| **HTML5** | Struktur halaman statis multi-page | Dipakai di seluruh halaman utama: `index.html`, `login.html`, `analyze-skills.html`, `analyze-result.html`, `roadmap.html`, `profile.html`, `riwayat.html`, dan `riwayat-detail.html`. |
| **Tailwind CSS v4 (Browser CDN)** | Utility-first CSS framework (`@tailwindcss/browser@4`) | Dimuat di `<head>` setiap halaman HTML untuk styling layout, tipografi, warna, responsivitas, dan konfigurasi `@theme` (`--font-sans`, `--font-display`). |
| **Vanilla CSS Modular** | Custom styling di luar utility class | Dimuat melalui `css/main.css` yang mengimpor `css/base/tokens.css`, `css/base/global.css`, `css/components/toast.css`, dan `css/sections/hero-marquee.css` untuk design tokens, gaya global, notifikasi toast, serta animasi marquee hero. |
| **Vanilla JavaScript (ES6+)** | Logika aplikasi, validasi, perhitungan skor, dan DOM manipulation | Dimuat dengan `<script defer>` dan diinisialisasi pada event `DOMContentLoaded` di `js/main.js`. Mengatur seluruh interaksi UI, validasi ekstraksi (`core/validate.js`), kalkulasi skor kecocokan (`core/scoring.js`), serta manajemen state halaman. |

---

## 3. Tipografi & Aset Visual

| Teknologi | Peran | Kapan Dipakai |
| :--- | :--- | :--- |
| **Google Fonts (`Bricolage Grotesque` & `DM Sans`)** | Font utama aplikasi | Dimuat di `<head>` semua halaman HTML. `Bricolage Grotesque` dipakai untuk heading/display (`--font-display`), sedangkan `DM Sans` dipakai untuk teks isi (`--font-sans`). |
| **Inline SVG** | Ikon UI dan logo StackMatch | Dipakai langsung di dalam HTML/JS (misalnya logo navbar, ikon tombol, dan indikator status) agar tidak bergantung pada library ikon eksternal dan mudah diatur warnanya via `currentColor`. |

---

## 4. Backend-as-a-Service (BaaS) & Database

| Teknologi | Peran | Kapan Dipakai |
| :--- | :--- | :--- |
| **Supabase (`@supabase/supabase-js@2` via CDN)** | Autentikasi & database PostgreSQL | Dimuat di semua halaman melalui `js/services/supabase.js` dan dikonfigurasi di `js/core/config.js`. |

**Penggunaan tabel Supabase di aplikasi:**
- **Auth (`sb.auth`)**: Dipakai saat pengguna masuk/daftar di `login.html` dan pengecekan sesi login di navbar maupun halaman terproteksi.
- **`profiles`**: Dipakai di `navbar.js` dan `profile.js` untuk membaca dan memperbarui `display_name` pengguna.
- **`user_skills`**: Dipakai di `analyze-skills.js` dan `profile.js` untuk menyimpan, memperbarui, dan mengambil daftar skill beserta level milik pengguna.
- **`analyses` & `analysis_skills`**: Dipakai di `analyze-result.js`, `riwayat.js`, dan `riwayat-detail.js` untuk menyimpan riwayat analisis lowongan kerja beserta detail kecocokan per skill.
- **`roadmap_progress`**: Dipakai di `roadmap.js` dan `profile.js` untuk menyimpan progres checklist belajar pengguna pada setiap roadmap skill.

---

## 5. Artificial Intelligence (LLM)

| Teknologi | Peran | Kapan Dipakai |
| :--- | :--- | :--- |
| **Groq API (`openai/gpt-oss-20b`)** | Ekstraksi data terstruktur & ringkasan analisis | Dikelola oleh `js/services/ai.js` (mendukung pemanggilan langsung ke `https://api.groq.com/openai/v1/chat/completions` atau melalui proxy `AI_API_BASE_URL` jika dikonfigurasi). |

**Kapan AI dipanggil:**
1. **Ekstraksi Skill Lowongan (`extractSkills`)**: Dipakai saat pengguna mengirimkan teks lowongan kerja di halaman utama untuk memetakan posisi dan daftar skill ke daftar skill kanonik (`js/core/canonical-skills.js`), lengkap dengan kategori, `importance`, dan `minLevel`.
2. **Ekstraksi Skill CV (`extractCv`)**: Dipakai di `analyze-skills.html` saat pengguna mengunggah atau menempel teks CV untuk mengekstrak daftar skill dan estimasi levelnya.
3. **Penjelasan Hasil (`explainResult`)**: Dipakai di `analyze-result.html` untuk menghasilkan ringkasan penjelasan (3–5 kalimat) mengenai kecocokan skor dan gap skill kandidat tanpa mengubah angka skor hasil perhitungan lokal.

---

## 6. Parsing Dokumen & OCR (Client-Side, Lazy-Loaded)

Library parsing di `js/services/file-parser.js` dimuat secara **on-demand (`loadScriptOnce`)** dari CDN hanya ketika pengguna mengunggah file, sehingga tidak membebani waktu muat awal halaman:

| Teknologi | Versi / Sumber | Kapan Dipakai |
| :--- | :--- | :--- |
| **PDF.js** | `3.11.174` (cdnjs) | Dipakai saat pengguna mengunggah file **`.pdf`** (CV atau dokumen lowongan) untuk membaca dan menggabungkan teks dari setiap halaman PDF di browser. |
| **Mammoth.js** | `1.8.0` (jsDelivr) | Dipakai saat pengguna mengunggah file **`.docx`** untuk mengekstrak teks mentah dokumen Word di browser. |
| **Tesseract.js** | `v5` (jsDelivr) | Dipakai saat pengguna mengunggah file **gambar** (screenshot lowongan atau CV) untuk melakukan OCR client-side dengan bahasa `ind+eng`. |

---

## 7. Browser Storage

| Teknologi | Peran | Kapan Dipakai |
| :--- | :--- | :--- |
| **`window.sessionStorage`** | Penyimpanan sesi analisis sementara | Dikelola di `js/core/session.js` dengan key `StackMatch_analyze_session_v1`. Dipakai untuk meneruskan hasil ekstraksi lowongan, skill kandidat, dan `runId` antar-halaman selama alur analisis (`index.html` → `analyze-skills.html` → `analyze-result.html`). |
