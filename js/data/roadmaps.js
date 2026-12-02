window.StackMatch = window.StackMatch || {};
window.StackMatch.core = window.StackMatch.core || {};

(() => {
  const ROADMAPS = {
  "HTML": {
    "title": "Roadmap HTML",
    "summary": "Fondasi struktur halaman web yang semantik dan aksesibel.",
    "steps": [
      { "id": "html-1", "title": "Pahami struktur dokumen & tag dasar", "description": "Pelajari head, body, heading, paragraf, list, link, dan gambar.", "resources": [{ "label": "MDN HTML Basics", "url": "https://developer.mozilla.org/en-US/docs/Learn/HTML/Introduction_to_HTML" }] },
      { "id": "html-2", "title": "Gunakan HTML semantik", "description": "Pakai header, nav, main, article, section, dan footer agar halaman mudah dibaca mesin dan screen reader.", "resources": [{ "label": "MDN Semantics", "url": "https://developer.mozilla.org/en-US/docs/Glossary/Semantics" }] },
      { "id": "html-3", "title": "Bangun form dan validasi bawaan", "description": "Kuasai input types, label, required, pattern, dan atribut aksesibilitas form.", "resources": [{ "label": "web.dev Learn Forms", "url": "https://web.dev/learn/forms" }] },
      { "id": "html-4", "title": "Terapkan SEO & metadata dasar", "description": "Atur meta description, Open Graph, dan struktur heading yang berurutan.", "resources": [{ "label": "MDN Metadata", "url": "https://developer.mozilla.org/en-US/docs/Learn/HTML/Introduction_to_HTML/The_head_metadata_in_HTML" }] }
    ]
  },
  "CSS": {
    "title": "Roadmap CSS",
    "summary": "Mengatur tata letak, tipografi, dan tampilan responsif di web.",
    "steps": [
      { "id": "css-1", "title": "Kuasai Box Model & Selector", "description": "Pahami margin, padding, border, box-sizing, dan spesifisitas selector.", "resources": [{ "label": "web.dev Learn CSS", "url": "https://web.dev/learn/css" }] },
      { "id": "css-2", "title": "Bangun layout dengan Flexbox", "description": "Latih alignment 1 dimensi untuk navbar, card row, dan centering.", "resources": [{ "label": "CSS-Tricks Flexbox", "url": "https://css-tricks.com/snippets/css/a-guide-to-flexbox/" }] },
      { "id": "css-3", "title": "Bangun layout dengan CSS Grid", "description": "Susun layout 2 dimensi untuk halaman dashboard dan galeri responsif.", "resources": [{ "label": "CSS-Tricks Grid", "url": "https://css-tricks.com/snippets/css/complete-guide-grid/" }] },
      { "id": "css-4", "title": "Responsive design & CSS variables", "description": "Gunakan media query, unit relatif (rem, clamp), dan custom properties.", "resources": [{ "label": "MDN Responsive Design", "url": "https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Responsive_Design" }] }
    ]
  },
  "JavaScript": {
    "title": "Roadmap JavaScript",
    "summary": "Bahasa pemrograman inti untuk interaktivitas web modern.",
    "steps": [
      { "id": "js-1", "title": "Sintaks modern (ES6+) & tipe data", "description": "Kuasai let/const, arrow function, destructuring, spread, dan array methods (map, filter, reduce).", "resources": [{ "label": "javascript.info", "url": "https://javascript.info/" }] },
      { "id": "js-2", "title": "Manipulasi DOM & Event", "description": "Tangkap event user, ubah DOM secara aman, dan pahami event delegation.", "resources": [{ "label": "MDN DOM", "url": "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model" }] },
      { "id": "js-3", "title": "Asynchronous JS & Fetch API", "description": "Pahami Promise, async/await, try/catch, dan konsumsi REST API.", "resources": [{ "label": "MDN Async JS", "url": "https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Asynchronous" }] },
      { "id": "js-4", "title": "Modularitas & error handling", "description": "Pisahkan kode dengan ES Modules dan tangani edge case input serta jaringan.", "resources": [{ "label": "MDN Modules", "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules" }] }
    ]
  },
  "TypeScript": {
    "title": "Roadmap TypeScript",
    "summary": "Menambahkan keamanan tipe statis di atas JavaScript untuk proyek skalabel.",
    "steps": [
      { "id": "ts-1", "title": "Tipe dasar, interface, dan type alias", "description": "Definisikan kontrak objek, union types, dan optional properties.", "resources": [{ "label": "TypeScript Handbook", "url": "https://www.typescriptlang.org/docs/handbook/intro.html" }] },
      { "id": "ts-2", "title": "Type narrowing & strict mode", "description": "Aktifkan strict: true dan gunakan type guard untuk menghilangkan error runtime.", "resources": [{ "label": "TS Narrowing", "url": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html" }] },
      { "id": "ts-3", "title": "Generics & Utility Types", "description": "Gunakan Pick, Omit, Partial, Record, dan fungsi generik yang reusable.", "resources": [{ "label": "TS Utility Types", "url": "https://www.typescriptlang.org/docs/handbook/utility-types.html" }] },
      { "id": "ts-4", "title": "Integrasi TypeScript di React/API", "description": "Ketik props komponen, event handler, dan skema respons API.", "resources": [{ "label": "React TypeScript Cheatsheet", "url": "https://react-typescript-cheatsheet.netlify.app/" }] }
    ]
  },
  "React": {
    "title": "Roadmap React",
    "summary": "Library UI berbasis komponen untuk membangun aplikasi web interaktif.",
    "steps": [
      { "id": "react-1", "title": "Komponen, JSX, dan Props", "description": "Pecah UI menjadi komponen kecil yang menerima props dengan jelas.", "resources": [{ "label": "React Docs: Describing the UI", "url": "https://react.dev/learn/describing-the-ui" }] },
      { "id": "react-2", "title": "State & Interaktivitas (useState)", "description": "Kelola state form, daftar item, dan conditional rendering tanpa mutasi langsung.", "resources": [{ "label": "React Docs: Managing State", "url": "https://react.dev/learn/managing-state" }] },
      { "id": "react-3", "title": "Side Effects & Data Fetching (useEffect)", "description": "Sinkronkan komponen dengan API eksternal, loading state, dan cleanup.", "resources": [{ "label": "React Docs: Escape Hatches", "url": "https://react.dev/learn/escape-hatches" }] },
      { "id": "react-4", "title": "Custom Hooks & Arsitektur Komponen", "description": "Ekstrak logika berulang ke custom hook dan hindari prop drilling berlebihan.", "resources": [{ "label": "React Docs: Reusing Logic", "url": "https://react.dev/learn/reusing-logic-with-custom-hooks" }] }
    ]
  },
  "Next.js": {
    "title": "Roadmap Next.js",
    "summary": "Framework full-stack React dengan App Router, SSR, dan API routes.",
    "steps": [
      { "id": "next-1", "title": "App Router, Layout, dan Navigasi", "description": "Pahami struktur folder app/, page.tsx, layout.tsx, dan Link.", "resources": [{ "label": "Next.js App Router Docs", "url": "https://nextjs.org/docs/app" }] },
      { "id": "next-2", "title": "Server vs Client Components", "description": "Pisahkan bagian interaktif ('use client') dan fetching/auth di server.", "resources": [{ "label": "Server & Client Components", "url": "https://nextjs.org/docs/app/getting-started/server-and-client-components" }] },
      { "id": "next-3", "title": "Route Handlers (/api/*)", "description": "Buat endpoint backend yang aman untuk menyembunyikan API key dan validasi request.", "resources": [{ "label": "Route Handlers", "url": "https://nextjs.org/docs/app/building-your-application/routing/route-handlers" }] },
      { "id": "next-4", "title": "Optimasi & Deployment", "description": "Gunakan next/image, metadata SEO, dan deploy ke Vercel atau server Node.", "resources": [{ "label": "Next.js Deploying", "url": "https://nextjs.org/docs/app/getting-started/deploying" }] }
    ]
  },
  "Vue.js": {
    "title": "Roadmap Vue.js",
    "summary": "Framework UI progresif dengan template yang mudah dipelajari.",
    "steps": [
      { "id": "vue-1", "title": "Template syntax & Directives", "description": "Pelajari v-bind, v-model, v-if, dan v-for.", "resources": [{ "label": "Vue Guide", "url": "https://vuejs.org/guide/introduction.html" }] },
      { "id": "vue-2", "title": "Composition API (ref & reactive)", "description": "Kelola state reaktif dengan script setup, computed, dan watch.", "resources": [{ "label": "Vue Reactivity", "url": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html" }] },
      { "id": "vue-3", "title": "Komponen, Props, dan Emits", "description": "Bangun komunikasi parent-child yang rapi.", "resources": [{ "label": "Vue Components", "url": "https://vuejs.org/guide/essentials/component-basics.html" }] },
      { "id": "vue-4", "title": "Vue Router & Pinia", "description": "Atur routing SPA dan state management global.", "resources": [{ "label": "Pinia Docs", "url": "https://pinia.vuejs.org/" }] }
    ]
  },
  "Tailwind CSS": {
    "title": "Roadmap Tailwind CSS",
    "summary": "Utility-first CSS framework untuk membangun UI cepat dan konsisten.",
    "steps": [
      { "id": "tw-1", "title": "Utility classes & spacing scale", "description": "Biasakan menggunakan kelas padding, margin, warna, dan tipografi.", "resources": [{ "label": "Tailwind Docs", "url": "https://tailwindcss.com/docs" }] },
      { "id": "tw-2", "title": "Responsive prefixes (sm, md, lg)", "description": "Bangun desain mobile-first yang rapi di desktop dan ponsel.", "resources": [{ "label": "Tailwind Responsive", "url": "https://tailwindcss.com/docs/responsive-design" }] },
      { "id": "tw-3", "title": "State variants (hover, focus, disabled)", "description": "Berikan feedback visual pada tombol, input, dan kartu interaktif.", "resources": [{ "label": "Tailwind Hover & Focus", "url": "https://tailwindcss.com/docs/hover-focus-and-other-states" }] },
      { "id": "tw-4", "title": "Design tokens & tema kustom", "description": "Konfigurasi palet warna dan font di CSS @theme agar desain konsisten.", "resources": [{ "label": "Tailwind Theme", "url": "https://tailwindcss.com/docs/theme" }] }
    ]
  },
  "Responsive Design": {
    "title": "Roadmap Responsive Design",
    "summary": "Memastikan tampilan web nyaman di layar mobile, tablet, hingga desktop.",
    "steps": [
      { "id": "resp-1", "title": "Pendekatan Mobile-First", "description": "Rancang layout untuk layar sempit dulu, lalu perluas untuk layar lebar.", "resources": [{ "label": "web.dev Responsive", "url": "https://web.dev/learn/design" }] },
      { "id": "resp-2", "title": "Fluid Grid & Flexible Media", "description": "Gunakan max-width: 100%, aspect-ratio, dan Grid auto-fit.", "resources": [{ "label": "MDN Responsive", "url": "https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Responsive_Design" }] },
      { "id": "resp-3", "title": "Navigasi & Tabel di Mobile", "description": "Buat menu drawer/hamburger dan overflow-x yang nyaman di sentuh.", "resources": [{ "label": "web.dev Navigation", "url": "https://web.dev/learn/design/navigation" }] },
      { "id": "resp-4", "title": "Uji di berbagai viewport", "description": "Gunakan Chrome DevTools Device Toolbar untuk mengecek overflow dan keterbacaan.", "resources": [{ "label": "Chrome DevTools Device Mode", "url": "https://developer.chrome.com/docs/devtools/device-mode" }] }
    ]
  },
  "Node.js": {
    "title": "Roadmap Node.js",
    "summary": "Runtime JavaScript di sisi server untuk membangun API dan layanan backend.",
    "steps": [
      { "id": "node-1", "title": "Dasar runtime, npm, dan modul", "description": "Pahami package.json, script npm, environment variables, dan fs/path.", "resources": [{ "label": "Node.js Learn", "url": "https://nodejs.org/en/learn/getting-started/introduction-to-nodejs" }] },
      { "id": "node-2", "title": "HTTP Server & Event Loop", "description": "Pahami cara kerja non-blocking I/O dan lifecycle request-response.", "resources": [{ "label": "Node Event Loop", "url": "https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick" }] },
      { "id": "node-3", "title": "Membangun REST API", "description": "Tangani routing, validasi body, status code, dan error middleware.", "resources": [{ "label": "Express.js Guide", "url": "https://expressjs.com/en/guide/routing.html" }] },
      { "id": "node-4", "title": "Koneksi database & keamanan", "description": "Hubungkan ke Postgres/Supabase, validasi input, dan amankan secret.", "resources": [{ "label": "OWASP Node Security", "url": "https://cheatsheetseries.owasp.org/cheatsheets/Nodejs_Security_Cheat_Sheet.html" }] }
    ]
  },
  "Express.js": {
    "title": "Roadmap Express.js",
    "summary": "Framework web minimalis dan populer untuk Node.js.",
    "steps": [
      { "id": "exp-1", "title": "Routing & HTTP Methods", "description": "Buat endpoint GET, POST, PUT, DELETE dengan parameter dan query.", "resources": [{ "label": "Express Routing", "url": "https://expressjs.com/en/guide/routing.html" }] },
      { "id": "exp-2", "title": "Middleware & Error Handling", "description": "Gunakan middleware untuk logging, CORS, parsing JSON, dan penangan error terpusat.", "resources": [{ "label": "Express Middleware", "url": "https://expressjs.com/en/guide/using-middleware.html" }] },
      { "id": "exp-3", "title": "Validasi Input & Struktur Folder", "description": "Pisahkan routes, controllers, dan services agar kode mudah dirawat.", "resources": [{ "label": "Zod Docs", "url": "https://zod.dev/" }] },
      { "id": "exp-4", "title": "Autentikasi JWT & Database", "description": "Lindungi route privat dengan token dan hubungkan ke database.", "resources": [{ "label": "Express Best Practices", "url": "https://expressjs.com/en/advanced/best-practice-security.html" }] }
    ]
  },
  "Python": {
    "title": "Roadmap Python",
    "summary": "Bahasa serbaguna untuk backend, otomasi, dan analisis data.",
    "steps": [
      { "id": "py-1", "title": "Sintaks dasar & struktur data", "description": "Kuasai list, dict, set, tuple, comprehension, dan fungsi.", "resources": [{ "label": "Python Tutorial", "url": "https://docs.python.org/3/tutorial/" }] },
      { "id": "py-2", "title": "Virtual environment & pip", "description": "Kelola dependensi proyek dengan venv dan requirements.txt.", "resources": [{ "label": "Python Packaging", "url": "https://packaging.python.org/en/latest/guides/installing-using-pip-and-virtual-environments/" }] },
      { "id": "py-3", "title": "OOP, Modul, dan File I/O", "description": "Tulis class yang bersih, baca/tulis JSON/CSV, dan tangani exception.", "resources": [{ "label": "Real Python", "url": "https://realpython.com/" }] },
      { "id": "py-4", "title": "Framework Web atau Data", "description": "Pilih jalur FastAPI/Django untuk backend atau Pandas untuk analisis data.", "resources": [{ "label": "FastAPI Tutorial", "url": "https://fastapi.tiangolo.com/tutorial/" }] }
    ]
  },
  "Laravel": {
    "title": "Roadmap Laravel",
    "summary": "Framework PHP modern dengan ekosistem lengkap untuk web backend & full-stack.",
    "steps": [
      { "id": "lar-1", "title": "Routing, Controller, dan Blade", "description": "Pahami alur request MVC di Laravel dan templating Blade.", "resources": [{ "label": "Laravel Docs", "url": "https://laravel.com/docs" }] },
      { "id": "lar-2", "title": "Migration & Eloquent ORM", "description": "Rancang skema database dengan migration dan relasi model Eloquent.", "resources": [{ "label": "Laravel Eloquent", "url": "https://laravel.com/docs/eloquent" }] },
      { "id": "lar-3", "title": "Validasi Form & Autentikasi", "description": "Gunakan Form Request validation dan middleware auth.", "resources": [{ "label": "Laravel Validation", "url": "https://laravel.com/docs/validation" }] },
      { "id": "lar-4", "title": "REST API & Testing", "description": "Bangun API Resource dan tulis feature test dengan PHPUnit/Pest.", "resources": [{ "label": "Laravel Testing", "url": "https://laravel.com/docs/testing" }] }
    ]
  },
  "Go": {
    "title": "Roadmap Go",
    "summary": "Bahasa backend cepat, statis, dan efisien untuk layanan berskala tinggi.",
    "steps": [
      { "id": "go-1", "title": "Dasar Go, Struct, dan Interface", "description": "Pelajari sintaks Go, pointer, slice, map, dan error handling eksplisit.", "resources": [{ "label": "A Tour of Go", "url": "https://go.dev/tour/" }] },
      { "id": "go-2", "title": "Concurrency (Goroutine & Channel)", "description": "Pahami goroutine, channel, dan sync package untuk tugas paralel.", "resources": [{ "label": "Go Concurrency", "url": "https://go.dev/doc/effective_go#concurrency" }] },
      { "id": "go-3", "title": "HTTP Server & JSON API", "description": "Bangun REST API menggunakan net/http atau Gin/Echo.", "resources": [{ "label": "Go Web Examples", "url": "https://go.dev/doc/tutorial/web-service-gin" }] },
      { "id": "go-4", "title": "Database & Unit Testing", "description": "Koneksi PostgreSQL dengan pgx/sqlc dan tulis table-driven tests.", "resources": [{ "label": "Go Testing", "url": "https://go.dev/doc/tutorial/add-a-test" }] }
    ]
  },
  "REST API": {
    "title": "Roadmap REST API",
    "summary": "Standar komunikasi client-server berbasis HTTP dan JSON.",
    "steps": [
      { "id": "api-1", "title": "HTTP Methods & Status Codes", "description": "Gunakan GET, POST, PUT/PATCH, DELETE serta kode 200, 201, 400, 401, 404, 500 secara tepat.", "resources": [{ "label": "MDN HTTP Status", "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Status" }] },
      { "id": "api-2", "title": "Desain Endpoint & Konsistensi JSON", "description": "Rancang penamaan resource yang konsisten dan format error yang seragam.", "resources": [{ "label": "RESTful API Guidelines", "url": "https://restfulapi.net/" }] },
      { "id": "api-3", "title": "Validasi, Pagination, dan Rate Limit", "description": "Lindungi API dari payload berlebih dan tangani daftar data besar.", "resources": [{ "label": "OWASP API Security", "url": "https://owasp.org/www-project-api-security/" }] },
      { "id": "api-4", "title": "Dokumentasi & Pengujian API", "description": "Uji endpoint dengan Postman/Insomnia/curl dan tulis spesifikasi OpenAPI.", "resources": [{ "label": "Swagger OpenAPI", "url": "https://swagger.io/specification/" }] }
    ]
  },
  "Authentication & Security": {
    "title": "Roadmap Authentication & Security",
    "summary": "Melindungi akun pengguna, sesi, dan data sensitif aplikasi web.",
    "steps": [
      { "id": "sec-1", "title": "Session, Cookie, dan JWT", "description": "Pahami perbedaan cookie HttpOnly vs token di header dan cara refresh sesi.", "resources": [{ "label": "MDN HTTP Cookies", "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Cookies" }] },
      { "id": "sec-2", "title": "Hashing Password & OAuth", "description": "Jangan pernah simpan password plaintext; pahami bcrypt/argon2 dan alur OAuth.", "resources": [{ "label": "OWASP Auth Cheat Sheet", "url": "https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html" }] },
      { "id": "sec-3", "title": "Otorisasi & Row Level Security", "description": "Pastikan user hanya bisa mengakses data miliknya sendiri di server/database.", "resources": [{ "label": "Supabase RLS", "url": "https://supabase.com/docs/guides/database/postgres/row-level-security" }] },
      { "id": "sec-4", "title": "Pencegahan XSS, CSRF, dan Bocornya Secret", "description": "Sanitasi input, pisahkan env server-only, dan pahami OWASP Top 10.", "resources": [{ "label": "OWASP Top 10", "url": "https://owasp.org/www-project-top-ten/" }] }
    ]
  },
  "SQL": {
    "title": "Roadmap SQL",
    "summary": "Bahasa query standar untuk mengolah dan menganalisis data relasional.",
    "steps": [
      { "id": "sql-1", "title": "SELECT, WHERE, ORDER BY, LIMIT", "description": "Ambil dan saring data dari satu tabel dengan efisien.", "resources": [{ "label": "SQLBolt", "url": "https://sqlbolt.com/" }] },
      { "id": "sql-2", "title": "JOIN & Relasi Tabel", "description": "Gabungkan beberapa tabel dengan INNER JOIN, LEFT JOIN, dan foreign key.", "resources": [{ "label": "PostgreSQL Joins", "url": "https://www.postgresql.org/docs/current/tutorial-join.html" }] },
      { "id": "sql-3", "title": "Agregasi (GROUP BY & HAVING)", "description": "Hitung COUNT, SUM, AVG untuk ringkasan data dan laporan.", "resources": [{ "label": "Mode SQL Tutorial", "url": "https://mode.com/sql-tutorial/" }] },
      { "id": "sql-4", "title": "Indexing & Normalisasi", "description": "Rancang tabel tanpa duplikasi berlebih dan percepat query dengan index.", "resources": [{ "label": "Use The Index, Luke", "url": "https://use-the-index-luke.com/" }] }
    ]
  },
  "PostgreSQL": {
    "title": "Roadmap PostgreSQL",
    "summary": "Database relasional open-source yang tangguh untuk aplikasi produksi.",
    "steps": [
      { "id": "pg-1", "title": "Tipe data, Constraint, dan UUID", "description": "Gunakan primary key, foreign key, check constraint, dan timestamptz.", "resources": [{ "label": "PostgreSQL Docs", "url": "https://www.postgresql.org/docs/current/tutorial.html" }] },
      { "id": "pg-2", "title": "Relasi & Query Kompleks (CTE)", "description": "Gunakan WITH (CTE) dan subquery untuk query yang mudah dibaca.", "resources": [{ "label": "Postgres CTE", "url": "https://www.postgresql.org/docs/current/queries-with.html" }] },
      { "id": "pg-3", "title": "Row Level Security (RLS) & Policy", "description": "Amankan akses per baris langsung di level database.", "resources": [{ "label": "Postgres RLS", "url": "https://www.postgresql.org/docs/current/ddl-rowsecurity.html" }] },
      { "id": "pg-4", "title": "EXPLAIN ANALYZE & Optimasi", "description": "Cek query plan untuk menemukan sequential scan yang lambat.", "resources": [{ "label": "Postgres EXPLAIN", "url": "https://www.postgresql.org/docs/current/using-explain.html" }] }
    ]
  },
  "MySQL": {
    "title": "Roadmap MySQL",
    "summary": "Database relasional populer untuk aplikasi web klasik maupun modern.",
    "steps": [
      { "id": "mysql-1", "title": "Skema Tabel & CRUD Dasar", "description": "Buat tabel, relasi foreign key, dan operasi INSERT/SELECT/UPDATE/DELETE.", "resources": [{ "label": "MySQL Tutorial", "url": "https://dev.mysql.com/doc/refman/8.0/en/tutorial.html" }] },
      { "id": "mysql-2", "title": "JOIN, Subquery, dan Transaksi", "description": "Gunakan BEGIN/COMMIT/ROLLBACK untuk menjaga konsistensi data.", "resources": [{ "label": "MySQL Transactions", "url": "https://dev.mysql.com/doc/refman/8.0/en/commit.html" }] },
      { "id": "mysql-3", "title": "Indexing & Engine InnoDB", "description": "Pahami B-Tree index dan cara menghindari N+1 query.", "resources": [{ "label": "MySQL Optimization", "url": "https://dev.mysql.com/doc/refman/8.0/en/optimization-indexes.html" }] },
      { "id": "mysql-4", "title": "Backup & Migrasi Skema", "description": "Lakukan dump/restore dan kelola perubahan tabel secara aman.", "resources": [{ "label": "mysqldump Docs", "url": "https://dev.mysql.com/doc/refman/8.0/en/mysqldump.html" }] }
    ]
  },
  "Supabase": {
    "title": "Roadmap Supabase",
    "summary": "Backend-as-a-Service berbasis PostgreSQL dengan Auth, Storage, dan RLS.",
    "steps": [
      { "id": "supa-1", "title": "Setup Project & Skema Postgres", "description": "Buat tabel, relasi ke auth.users, dan pahami anon key vs service role.", "resources": [{ "label": "Supabase Quickstart", "url": "https://supabase.com/docs/guides/database/overview" }] },
      { "id": "supa-2", "title": "Supabase Auth di Next.js (@supabase/ssr)", "description": "Kelola login, daftar, dan sesi cookie di server dan client component.", "resources": [{ "label": "Supabase SSR Auth", "url": "https://supabase.com/docs/guides/auth/server-side/nextjs" }] },
      { "id": "supa-3", "title": "Row Level Security (RLS)", "description": "Tulis policy SELECT/INSERT/DELETE berbasis auth.uid() di setiap tabel.", "resources": [{ "label": "Supabase RLS Guide", "url": "https://supabase.com/docs/guides/database/postgres/row-level-security" }] },
      { "id": "supa-4", "title": "Query Data & Error Handling", "description": "Gunakan supabase-js dari client/server dan tangani error jaringan/izin.", "resources": [{ "label": "Supabase JS Reference", "url": "https://supabase.com/docs/reference/javascript/introduction" }] }
    ]
  },
  "Data Analysis": {
    "title": "Roadmap Data Analysis",
    "summary": "Mengolah data mentah menjadi insight yang bisa ditindaklanjuti.",
    "steps": [
      { "id": "da-1", "title": "Data Cleaning & Eksplorasi", "description": "Tangani missing value, duplikat, dan tipe data dengan Pandas atau SQL.", "resources": [{ "label": "Kaggle Learn Pandas", "url": "https://www.kaggle.com/learn/pandas" }] },
      { "id": "da-2", "title": "Statistik Deskriptif", "description": "Pahami mean, median, persentil, korelasi, dan distribusi data.", "resources": [{ "label": "Khan Academy Statistics", "url": "https://www.khanacademy.org/math/statistics-probability" }] },
      { "id": "da-3", "title": "Visualisasi Data", "description": "Pilih grafik yang tepat (bar, line, scatter) untuk menjawab pertanyaan bisnis.", "resources": [{ "label": "Data Viz Catalogue", "url": "https://datavizcatalogue.com/" }] },
      { "id": "da-4", "title": "Storytelling & Rekomendasi", "description": "Sajikan temuan secara ringkas ke pemangku kepentingan non-teknis.", "resources": [{ "label": "Kaggle Data Visualization", "url": "https://www.kaggle.com/learn/data-visualization" }] }
    ]
  },
  "Machine Learning": {
    "title": "Roadmap Machine Learning",
    "summary": "Membangun model prediktif dari data historis.",
    "steps": [
      { "id": "ml-1", "title": "Python, NumPy, dan Pandas", "description": "Kuasai manipulasi matriks dan dataframe sebelum masuk ke model.", "resources": [{ "label": "Kaggle Intro to ML", "url": "https://www.kaggle.com/learn/intro-to-machine-learning" }] },
      { "id": "ml-2", "title": "Supervised Learning (Scikit-Learn)", "description": "Latih model regresi dan klasifikasi serta pahami train/test split.", "resources": [{ "label": "Scikit-Learn User Guide", "url": "https://scikit-learn.org/stable/user_guide.html" }] },
      { "id": "ml-3", "title": "Evaluasi Model & Overfitting", "description": "Ukur akurasi, precision/recall, F1, dan lakukan cross-validation.", "resources": [{ "label": "Google ML Crash Course", "url": "https://developers.google.com/machine-learning/crash-course" }] },
      { "id": "ml-4", "title": "Feature Engineering & Deployment", "description": "Tingkatkan kualitas fitur dan sajikan model lewat API sederhana.", "resources": [{ "label": "FastAPI ML Serving", "url": "https://fastapi.tiangolo.com/" }] }
    ]
  },
  "Flutter": {
    "title": "Roadmap Flutter",
    "summary": "Framework lintas platform dari Google untuk aplikasi mobile, web, dan desktop.",
    "steps": [
      { "id": "fl-1", "title": "Bahasa Dart & Widget Dasar", "description": "Pahami StatelessWidget, StatefulWidget, Row, Column, dan Scaffold.", "resources": [{ "label": "Flutter Learn", "url": "https://docs.flutter.dev/get-started/learn-more" }] },
      { "id": "fl-2", "title": "Navigasi & Layout Responsif", "description": "Atur perpindahan halaman, ListView, dan tema Material 3.", "resources": [{ "label": "Flutter Navigation", "url": "https://docs.flutter.dev/ui/navigation" }] },
      { "id": "fl-3", "title": "State Management (Provider/Riverpod)", "description": "Pisahkan state bisnis dari UI agar mudah diuji.", "resources": [{ "label": "Flutter State Management", "url": "https://docs.flutter.dev/data-and-backend/state-mgmt/intro" }] },
      { "id": "fl-4", "title": "Integrasi REST API & Build", "description": "Ambil data JSON async dan build APK/IPA untuk rilis.", "resources": [{ "label": "Flutter Networking", "url": "https://docs.flutter.dev/data-and-backend/networking" }] }
    ]
  },
  "Git": {
    "title": "Roadmap Git",
    "summary": "Version control wajib untuk kolaborasi tim dan pelacakan perubahan kode.",
    "steps": [
      { "id": "git-1", "title": "Init, Stage, Commit, dan Status", "description": "Biasakan commit kecil yang fokus dengan pesan yang jelas.", "resources": [{ "label": "Pro Git Book", "url": "https://git-scm.com/book/en/v2" }] },
      { "id": "git-2", "title": "Branching & Merging", "description": "Kerjakan fitur di branch terpisah dan selesaikan merge conflict dengan tenang.", "resources": [{ "label": "Learn Git Branching", "url": "https://learngitbranching.js.org/" }] },
      { "id": "git-3", "title": "Remote, Push, Pull, dan Pull Request", "description": "Kolaborasi di GitHub/GitLab dengan code review lewat Pull Request.", "resources": [{ "label": "GitHub Docs PR", "url": "https://docs.github.com/en/pull-requests" }] },
      { "id": "git-4", "title": ".gitignore & Keamanan Repo", "description": "Pastikan .env.local dan kredensial tidak pernah ter-commit.", "resources": [{ "label": "Gitignore Docs", "url": "https://git-scm.com/docs/gitignore" }] }
    ]
  },
  "Docker": {
    "title": "Roadmap Docker",
    "summary": "Membungkus aplikasi dan dependensinya ke dalam container yang portabel.",
    "steps": [
      { "id": "doc-1", "title": "Konsep Image vs Container", "description": "Pahami cara kerja container dan jalankan image dasar dari Docker Hub.", "resources": [{ "label": "Docker Get Started", "url": "https://docs.docker.com/get-started/" }] },
      { "id": "doc-2", "title": "Menulis Dockerfile", "description": "Buat Dockerfile multi-stage yang ringan untuk aplikasi Node.js atau Python.", "resources": [{ "label": "Dockerfile Reference", "url": "https://docs.docker.com/reference/dockerfile/" }] },
      { "id": "doc-3", "title": "Docker Compose", "description": "Orkestrasi aplikasi web + database dalam satu file compose.yaml.", "resources": [{ "label": "Docker Compose Docs", "url": "https://docs.docker.com/compose/" }] },
      { "id": "doc-4", "title": "Volume, Network, dan Best Practice", "description": "Kelola data persisten dengan volume dan jangan simpan secret di image.", "resources": [{ "label": "Docker Best Practices", "url": "https://docs.docker.com/build/building/best-practices/" }] }
    ]
  },
  "Linux": {
    "title": "Roadmap Linux",
    "summary": "Sistem operasi standar untuk server cloud, container, dan tooling developer.",
    "steps": [
      { "id": "lin-1", "title": "Navigasi Terminal & File System", "description": "Kuasai ls, cd, cp, mv, rm, grep, find, dan pipe.", "resources": [{ "label": "Linux Journey", "url": "https://linuxjourney.com/" }] },
      { "id": "lin-2", "title": "Permission & User Management", "description": "Pahami chmod, chown, sudo, dan konsep hak akses file.", "resources": [{ "label": "Linux Permissions", "url": "https://linuxjourney.com/lesson/file-permissions" }] },
      { "id": "lin-3", "title": "Proses, Port, dan Service", "description": "Pantau proses dengan ps/top/htop, cek port, dan kelola systemd.", "resources": [{ "label": "DigitalOcean Linux Basics", "url": "https://www.digitalocean.com/community/tutorials" }] },
      { "id": "lin-4", "title": "SSH & Shell Scripting Dasar", "description": "Hubungkan ke server via SSH key dan buat script bash sederhana.", "resources": [{ "label": "Bash Guide", "url": "https://mywiki.wooledge.org/BashGuide" }] }
    ]
  },
  "CI/CD": {
    "title": "Roadmap CI/CD",
    "summary": "Otomatisasi pengujian, build, dan deployment setiap kali kode diperbarui.",
    "steps": [
      { "id": "cicd-1", "title": "Konsep Continuous Integration", "description": "Jalankan lint, typecheck, dan test otomatis pada setiap Pull Request.", "resources": [{ "label": "GitHub Actions Docs", "url": "https://docs.github.com/en/actions" }] },
      { "id": "cicd-2", "title": "Workflow YAML Pertama", "description": "Buat workflow GitHub Actions untuk install dependensi dan build.", "resources": [{ "label": "GitHub Actions Quickstart", "url": "https://docs.github.com/en/actions/quickstart" }] },
      { "id": "cicd-3", "title": "Secrets & Environment", "description": "Simpan API key dan token deploy di repository secrets secara aman.", "resources": [{ "label": "GitHub Encrypted Secrets", "url": "https://docs.github.com/en/actions/security-for-github-actions/security-guides/using-secrets-in-github-actions" }] },
      { "id": "cicd-4", "title": "Continuous Deployment", "description": "Deploy otomatis ke staging/production setelah build dan test hijau.", "resources": [{ "label": "Vercel Git Integration", "url": "https://vercel.com/docs/deployments/git" }] }
    ]
  },
  "Testing": {
    "title": "Roadmap Testing",
    "summary": "Menjamin perilaku aplikasi tetap benar saat fitur bertambah.",
    "steps": [
      { "id": "test-1", "title": "Unit Test Logika Bisnis", "description": "Uji fungsi murni (seperti rumus skor dan validasi) dengan Vitest/Jest.", "resources": [{ "label": "Vitest Guide", "url": "https://vitest.dev/guide/" }] },
      { "id": "test-2", "title": "Component & Integration Test", "description": "Uji interaksi UI dengan React Testing Library dari sudut pandang pengguna.", "resources": [{ "label": "Testing Library Docs", "url": "https://testing-library.com/docs/react-testing-library/intro/" }] },
      { "id": "test-3", "title": "Mocking API & Edge Cases", "description": "Simulasikan error 429/500 dan input kosong agar UI tidak crash.", "resources": [{ "label": "MSW Docs", "url": "https://mswjs.io/" }] },
      { "id": "test-4", "title": "End-to-End (E2E) Testing", "description": "Uji alur pengguna lengkap di browser nyata dengan Playwright.", "resources": [{ "label": "Playwright Docs", "url": "https://playwright.dev/docs/intro" }] }
    ]
  },
  "UI/UX Design": {
    "title": "Roadmap UI/UX Design",
    "summary": "Merancang antarmuka yang jelas, estetis, dan mudah digunakan.",
    "steps": [
      { "id": "uiux-1", "title": "Hierarki Visual, Warna, dan Tipografi", "description": "Atur kontras teks, skala ukuran font, dan whitespace agar nyaman dibaca.", "resources": [{ "label": "Refactoring UI", "url": "https://www.refactoringui.com/" }] },
      { "id": "uiux-2", "title": "User Flow & Wireframing", "description": "Petakan langkah pengguna dari awal hingga tujuan tercapai sebelum mendesain detail.", "resources": [{ "label": "NN/g UX Basics", "url": "https://www.nngroup.com/articles/ten-usability-heuristics/" }] },
      { "id": "uiux-3", "title": "Komponen UI & Design System", "description": "Konsistenkan tombol, kartu, form, badge, dan status loading/error.", "resources": [{ "label": "Laws of UX", "url": "https://lawsofux.com/" }] },
      { "id": "uiux-4", "title": "Usability Testing & Aksesibilitas", "description": "Uji alur ke teman/pengguna nyata dan pastikan kontras serta label form memadai.", "resources": [{ "label": "web.dev Accessibility", "url": "https://web.dev/learn/accessibility" }] }
    ]
  },
  "Figma": {
    "title": "Roadmap Figma",
    "summary": "Alat desain kolaboratif standar industri untuk UI dan prototipe.",
    "steps": [
      { "id": "fig-1", "title": "Frame, Grid, dan Auto Layout", "description": "Gunakan Auto Layout agar komponen rapi seperti Flexbox di CSS.", "resources": [{ "label": "Figma Learn Auto Layout", "url": "https://help.figma.com/hc/en-us/articles/5731482952599-Using-auto-layout" }] },
      { "id": "fig-2", "title": "Styles & Variables", "description": "Simpan palet warna dan skala tipografi sebagai variabel desain.", "resources": [{ "label": "Figma Variables", "url": "https://help.figma.com/hc/en-us/articles/15339657135383-Guide-to-variables-in-Figma" }] },
      { "id": "fig-3", "title": "Components & Variants", "description": "Buat tombol, card, dan input dengan varian state (default, hover, disabled).", "resources": [{ "label": "Figma Components", "url": "https://help.figma.com/hc/en-us/articles/360038662654-Guide-to-components-in-Figma" }] },
      { "id": "fig-4", "title": "Prototyping & Handoff ke Developer", "description": "Hubungkan antar layar untuk simulasi alur dan siapkan Dev Mode.", "resources": [{ "label": "Figma Prototyping", "url": "https://help.figma.com/hc/en-us/articles/360040314193-Guide-to-prototyping-in-Figma" }] }
    ]
  }
};

  function getRoadmap(skillName) {
    return ROADMAPS[skillName] ?? null;
  }

  function getAllRoadmapSkills() {
    return Object.keys(ROADMAPS);
  }

  window.StackMatch.roadmaps = ROADMAPS;
  window.StackMatch.core.getRoadmap = getRoadmap;
  window.StackMatch.core.getAllRoadmapSkills = getAllRoadmapSkills;
})();

