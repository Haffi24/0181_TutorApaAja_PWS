# 0181_API_TutorApaAja

Backend REST API untuk aplikasi **TutorApaAja** (marketplace tutor privat). Dibangun pakai **Node.js**, **Express.js**, dan **MySQL** dengan autentikasi JWT serta upload file lokal (`multer`).

- **Pengembang:** Haffi Saifulloh (NIM: 20240140181)
- **Repository GitHub:** https://github.com/Haffi24/0181_TutorApaAja_PWS
- **Live API (Vercel):** https://0181-tutor-apa-aja-pws-wn6e.vercel.app
- **Use Case Diagram & ERD (Google Docs):** https://docs.google.com/document/d/1TBYjXDGcQ_Hq97v4ZqXqmq_HNkyr-LWAbhoIcDaalp8/edit?usp=sharing

## Progress Mingguan (Pertemuan 9-16)

### Pertemuan 9 (11 - 17 November 2026)
Perancangan awal, ERD, dan penyusunan SRS proyek TutorApaAja.

### Pertemuan 10 (18 - 24 November 2026)
Persiapan struktur repositori dan penyelarasan skema database 9 tabel sebelum mulai commit kode di repo API.

### Pertemuan 11 (25 November - 1 Desember 2026)
| Nama Pekerjaan | Hash Commit | Deskripsi |
| --- | --- | --- |
| Inisialisasi Proyek | `6bdabf6` | Setup struktur folder API, `.gitignore`, dan README awal. |
| Konfigurasi & Pool DB | `e19781b` | Konfigurasi `package.json`, template `.env`, dan koneksi MySQL. |
| Skema & Seed Admin | `a454d3b` | Menambahkan `sql/schema.sql` (9 tabel) dan skrip seed admin. |
| Middleware Dasar | `ec9632e` | Middleware JWT, validasi upload `multer`, dan error handler. |
| Auth & Entry Server | `a2fb828` | Endpoint register, login, refresh, logout, serta `server.js`. |
| Profil Pengguna | `19d2b9a` | Endpoint profil pengguna dan upload foto profil. |

### Pertemuan 12 (2 - 8 Desember 2026)
| Nama Pekerjaan | Hash Commit | Deskripsi |
| --- | --- | --- |
| Kategori Keahlian | `4299bd0` | CRUDS kategori keahlian dan proteksi relasi saat dipakai. |
| Profil & Dokumen Tutor | `bf2ffa9` | Profil keahlian, tarif, sertifikat, dan pengajuan ulang verifikasi. |
| Katalog Tutor Publik | `b5bf9d3` | Pencarian, filter kategori, dan detail tutor terverifikasi. |
| Jadwal Ketersediaan | `3667504` | CRUD slot jadwal tutor dan validasi bentrok waktu. |
| Booking Atomik | `81ac4e9` | Pembuatan, daftar, dan detail booking dengan transaksi `FOR UPDATE`. |
| Transisi Booking | `be60558` | Konfirmasi, tolak, batal, selesai, dan pelepasan slot otomatis. |
| Pembayaran Simulasi | `b1f9666` | Endpoint pembayaran simulasi dan upload bukti bayar. |
| Verifikasi Bayar | `4d4f116` | Konfirmasi dan penolakan pembayaran simulasi oleh admin. |

### Pertemuan 13 (9 - 15 Desember 2026)
| Nama Pekerjaan | Hash Commit | Deskripsi |
| --- | --- | --- |
| Ulasan & Rating | `bca57c4` | Endpoint ulasan dan rating sesi belajar tutor. |
| Verifikasi Tutor Admin | `50f5c78` | Persetujuan dan penolakan pengajuan tutor oleh admin. |
| Manajemen Pengguna | `ef7a945` | Kelola status aktif akun dan pencabutan refresh token. |
| Dashboard Admin | `dc9b4dc` | Ringkasan statistik dan antrean tindakan admin. |
| Health Check & Env | `70f26e8` | Endpoint `/health`, validasi `.env`, dan graceful shutdown. |
| Seed Kategori | `99ceb1f` | Skrip seed dan SQL idempoten kategori keahlian awal. |
| Seed Data Demo | `7821dc3` | Skrip seed akun contoh dan slot jadwal untuk pengujian. |

### Pertemuan 14 (16 - 23 Desember 2026)
| Nama Pekerjaan | Hash Commit | Deskripsi |
| --- | --- | --- |
| Koleksi Postman | `30b45fb` | Koleksi 55 request dan template environment pengujian API. |
| Smoke Test API | `15a92da` | Skrip uji otomatis end-to-end dengan pembersihan data uji. |
| Keamanan HTTP | `cd290d3` | Header keamanan, CORS, rate limiter `/auth`, dan batas payload. |
| Skrip & Cek Sintaks | `984d407` | Skrip npm utilitas dan pemeriksa sintaks seluruh file `src/`. |
| Dokumentasi README | `2d6fa39` | Panduan setup Laragon, `.env`, endpoint, dan pengujian. |
| Kontrak API | `e7e36e8` | Dokumentasi kontrak API dan diagram transisi status. |
| Request Logger | `9cfa103` | Logger HTTP JSON terstruktur dengan header `X-Request-Id`. |
| Konsistensi Tanggal | `c431e07` | Format `DATE_FORMAT` dan filter `CURTIME()` di detail tutor. |

### Pertemuan 15 (24 - 26 Desember 2026)
| Nama Pekerjaan | Hash Commit | Deskripsi |
| --- | --- | --- |
| Folder Upload | `a9c17c3` | Struktur folder `uploads/` dengan `.gitkeep` dan `.gitignore`. |
| Catatan Android | `be1c30a` | Catatan integrasi Retrofit (`10.0.2.2`, JWT, dan `/uploads`). |
| Finalisasi README | *(commit ini)* | Menambahkan tautan proyek dan tabel progress mingguan (Pertemuan 9-16) di bagian atas. |

### Pertemuan 16
Siap untuk demo, presentasi, dan pengujian akhir bersama aplikasi Android.

## Cara Menjalankan di Lokal

1. **Install dependency:** `npm install`
2. **Database:** nyalakan MySQL di **Laragon**, lalu jalankan `sql/schema.sql` di **HeidiSQL**.
3. **Konfigurasi env:** salin `.env.example` ke `.env`, lalu isi `DB_*`, `JWT_*`, `ADMIN_*`, dan `DEMO_PASSWORD`.
4. **Seed data (opsional):** `npm run seed:all`
5. **Jalankan server:** `npm start` (atau `npm run dev`), lalu cek `http://localhost:3000/health`.

## Akun Demo (`seed:demo`)

Password mengikuti `DEMO_PASSWORD` di `.env`:
- **Murid:** `murid1@tutorapaaja.test`, `murid2@tutorapaaja.test`
- **Tutor:** `tutor.pemrograman@tutorapaaja.test`, `tutor.matematika@tutorapaaja.test`, `tutor.menunggu@tutorapaaja.test`, `tutor.ditolak@tutorapaaja.test`

## Ringkasan Endpoint & Pengujian

Base URL lokal: `http://localhost:3000` (emulator Android: `http://10.0.2.2:3000`). Detail lengkap ada di [`docs/API_CONTRACT.md`](docs/API_CONTRACT.md).

- **Utama:** `/`, `/health`, `/auth`, `/users`, `/categories`, `/tutors`, `/schedules`, `/bookings`, `/payments`, `/reviews`, `/admin`.
- **Skrip:** `npm run check` (cek sintaks), `npm run test:smoke` (smoke test saat server aktif).
- **Postman:** import file di folder `postman/` dan pakai environment **TutorApaAja - Lokal**.
