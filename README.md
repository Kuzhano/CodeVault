# CodeVault

CodeVault adalah aplikasi web untuk menyimpan, mencari, dan memfilter potongan kode atau perintah. Frontend dibuat dengan React dan Vite. Backend menggunakan NestJS, Prisma ORM, dan PostgreSQL agar data snippet tersimpan permanen.

## Fitur

- Menambah snippet dengan judul, bahasa/tool, kode, dan catatan opsional.
- Mencari berdasarkan judul, kode, atau catatan.
- Memfilter daftar berdasarkan bahasa/tool.
- Memuat daftar secara bertahap dan menunda pemrosesan pencarian.
- Menampilkan status loading dan pesan error saat mengambil data.
- Mengedit snippet yang sudah dibuat.
- Menyimpan snippet melalui REST API ke PostgreSQL.
- Membuat draft snippet dengan AI Groq, lalu meninjau dan menyimpan secara manual.

## Teknologi

- React, Vite, dan CSS
- NestJS REST API
- Prisma ORM
- PostgreSQL

## Persiapan

Pastikan sudah memasang Node.js dan npm, serta PostgreSQL sudah berjalan. Buat database PostgreSQL bernama `codevault`.

### 1. Konfigurasi dan jalankan backend

Buka Command Prompt di folder proyek:

```CMD
cd backend
Copy-Item .env.example .env
```

Edit `backend/.env`, lalu isi `DATABASE_URL` dengan connection string database PostgreSQL. Contoh format:

```env
DATABASE_URL="postgresql://postgres:PASSWORD_ANDA@localhost:5432/codevault?schema=public"
PORT=3001
FRONTEND_URL="http://localhost:5173"
```

Ganti `PASSWORD_ANDA` dengan password PostgreSQL. Jangan membagikan atau meng-commit file `.env`.

Kemudian jalankan:

```CMD
npm install
npm run db:generate
npm run db:migrate -- --name init
npm run start:dev
```

Backend berjalan di `http://localhost:3001`. Biarkan terminal ini tetap terbuka.

### 2. Konfigurasi dan jalankan frontend

Buka terminal Command Prompt baru dari folder root proyek:

```CMD
cd frontend
Copy-Item .env.example .env.local
npm install
npm run dev
```

Frontend berjalan di `http://localhost:5173`. Default URL API di `frontend/.env.example` sudah menunjuk ke backend port `3001`. Setelah mengubah file environment, restart server frontend.

## Database dan model snippet

Schema Prisma berada di [backend/prisma/schema.prisma](./backend/prisma/schema.prisma). Model `Snippet` memiliki field:

| Field | Keterangan |
| --- | --- |
| `id` | ID unik yang dibuat Prisma |
| `judul` | Judul snippet |
| `bahasa` | Bahasa pemrograman atau nama tool |
| `kode` | Kode/perintah, dapat berisi beberapa baris |
| `catatan` | Catatan opsional, default string kosong |
| `createdAt` | Waktu pembuatan otomatis |
| `updatedAt` | Waktu perubahan otomatis |

Prisma menyimpan model tersebut ke tabel `snippets`. Untuk mengubah model, edit schema dan buat migrasi baru dengan `npm run db:migrate -- --name nama-perubahan`.

## REST API

Backend menyediakan endpoint berikut:

| Method | Path | Kegunaan |
| --- | --- | --- |
| `GET` | `/snippets` | Mengambil semua snippet |
| `GET` | `/snippets/:id` | Mengambil satu snippet |
| `POST` | `/snippets` | Menambahkan snippet |
| `PATCH` | `/snippets/:id` | Mengubah snippet |
| `DELETE` | `/snippets/:id` | Menghapus snippet |
| `POST` | `/ai/snippets/generate` | Membuat draft snippet (memerlukan bearer token AI) |

Contoh body untuk `POST /snippets`:

```json
{
  "judul": "Batalkan commit terakhir",
  "bahasa": "Git",
  "kode": "git reset --soft HEAD~1",
  "catatan": "Commit dibatalkan, perubahan tetap ada di staging."
}
```

## Integrasi AI dan batas kepercayaan

Masukkan `GROQ_API_KEY`, `GROQ_MODEL`, dan `AI_ACCESS_TOKEN` secara manual hanya ke
`backend/.env` (template tersedia di `backend/.env.example`). Pilih `GROQ_MODEL` yang
aktif di akun Groq. `AI_ACCESS_TOKEN` adalah token akses aplikasi yang terpisah dari
API key Groq; pengguna memasukkannya di form AI dan frontend menyimpannya hanya di
`sessionStorage` untuk sesi tab tersebut. Jangan commit `.env` atau menaruh rahasia
di variabel `VITE_*`.

```mermaid
flowchart LR
  U[Pengguna] -->|Deskripsi snippet| B[Frontend React]
  B -->|Prompt + bearer AI_ACCESS_TOKEN| A[Backend NestJS: DTO + guard]
  subgraph   subgraph AppTrust["Batas kepercayaan aplikasi"]
    B
    A
    A -->|Prompt + GROQ_API_KEY dari backend .env| G[Groq API]
    G -->|Keluaran model tidak tepercaya| A
    A -->|Draft ternormalisasi saja| B
  end
  B -->|POST /snippets hanya setelah pengguna menekan Tambah| A
  A -->|CRUD snippet| D[(PostgreSQL)]
```

Prompt divalidasi (10–2.000 karakter) dan dipisahkan dari instruksi sistem. Hasil
model diparsing sebagai JSON, dibatasi pada field yang diizinkan, dibatasi panjangnya,
dan diberi fallback bila field tidak valid. Endpoint generator tidak menyimpan hasil
ke database. Pengguna tetap harus memeriksa serta mengedit kode sebelum menekan
**Tambah**. Prompt dikirim ke layanan Groq; jangan masukkan rahasia atau data sensitif.

Bearer token ini melindungi endpoint generator, bukan autentikasi pengguna penuh dan
bukan pengganti autentikasi/otorisasi untuk deployment publik.

## Perintah validasi

Jalankan dari folder masing-masing:

```CMD
# backend
npm run build
npm run lint
npm test
npm run test:e2e

# frontend
npm run build
npm run lint
npm test
```

## Struktur singkat

```text
CodeVault/
├── backend/
│   ├── prisma/             # Schema dan migrasi PostgreSQL
│   └── src/
│       ├── database/       # PrismaModule dan PrismaService
│       └── snippets/       # Controller, DTO, dan service REST API
├── frontend/
    └── src/
        ├── components/     # Komponen antarmuka
        └── services/       # Request ke backend
└── screenshot/             # Bukti test dan audit performa frontend
```

## Batasan saat ini

API menyediakan operasi CRUD. Frontend saat ini mendukung penambahan dan pengeditan snippet, pencarian, filter, dan pemuatan daftar bertahap; penghapusan belum tersedia.
