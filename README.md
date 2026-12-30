# CodeVault

Aplikasi web untuk menyimpan potongan kode dan perintah yang sering terlupa, seperti command Git, query SQL, atau trik CSS, supaya tidak perlu mencarinya ulang setiap kali dibutuhkan. Setiap snippet dilengkapi judul, bahasa/tool, kode, dan catatan singkat, lalu bisa dicari dan difilter dengan cepat.

## Fitur

- **Tambah snippet**: simpan judul, bahasa/tool, kode, dan catatan opsional.
- **Edit snippet**: ubah judul, bahasa/tool, kode, dan catatan snippet yang tersimpan.
- **Cari snippet**: pencarian langsung pada judul, kode, dan catatan (tidak membedakan huruf besar/kecil).
- **Filter per bahasa/tool**: tombol filter dibuat otomatis dari bahasa yang ada di data.
- **Penanda warna per bahasa**: tiap bahasa punya warna sendiri pada kartu, badge, dan tombol filter.
- **Ringkasan koleksi**: jumlah snippet dan jumlah bahasa/tool yang tersimpan.
- **Tampilan responsif**: nyaman dipakai di HP, tablet, maupun desktop.

## Teknologi

- [React](https://react.dev/) (JavaScript/JSX)
- [Vite](https://vite.dev/) sebagai build tool dan development server
- CSS biasa, tanpa library UI tambahan

## Menjalankan di Komputer Sendiri

### Prasyarat

- [Node.js](https://nodejs.org/) (disarankan versi LTS terbaru)
- npm (sudah termasuk saat memasang Node.js)
- Git

### Langkah

```bash
# 1. Clone repository
git clone https://github.com/Kuzhano/CodeVault.git

# 2. Masuk ke folder project
cd CodeVault

# 3. Pasang dependency
npm install

# 4. Atur URL collection MockAPI
Copy-Item .env.example .env.local
# Buka .env.local dan isi VITE_MOCKAPI_URL dengan URL collection MockAPI

# 5. Jalankan development server
npm run dev
```

Buka [http://localhost:5173](http://localhost:5173) di browser.
Perintah `Copy-Item` berlaku di PowerShell; file juga bisa disalin melalui File Explorer. Jangan commit `.env.local`.

### Integrasi MockAPI

Aplikasi memakai `fetch()` untuk mengambil daftar snippet (`GET`) dan mengirim snippet baru (`POST`) ke URL yang diatur lewat `VITE_MOCKAPI_URL` di `.env.local`. Masukkan URL collection MockAPI, misalnya `https://<project-id>.mockapi.io/api/v1/snippets`, lalu restart development server setelah mengubah file environment.

Setiap record collection harus memiliki bentuk berikut:

```json
{
  "judul": "Batalkan commit terakhir",
  "bahasa": "Git",
  "kode": "git reset --soft HEAD~1",
  "catatan": "Commit dibatalkan, perubahan file tetap ada di staging."
}
```

MockAPI mengelola `id` pada record. `catatan` boleh berupa string kosong. Saat daftar sedang dimuat, aplikasi menampilkan indikator loading; bila gagal, tampilkan pesan error beserta tombol **Coba Lagi**. Snippet yang berhasil dikirim lewat form akan langsung ditambahkan ke daftar.

### Perintah lain

| Perintah          | Fungsi                                              |
| ----------------- | --------------------------------------------------- |
| `npm run dev`     | Menjalankan server pengembangan                     |
| `npm run build`   | Membuat versi produksi di folder `dist/`            |
| `npm run preview` | Menjalankan hasil build secara lokal untuk dicoba   |
| `npm run lint`    | Memeriksa kode dengan ESLint                        |

## Cara Menggunakan

### Menambah snippet

1. Isi **Judul** dengan nama yang mudah dicari, misalnya "Batalkan commit terakhir".
2. Pilih **Bahasa / Tool** dari daftar.
3. Tempel **Kode** atau perintahnya. Spasi dan baris baru akan dipertahankan.
4. Isi **Catatan** jika perlu, misalnya kapan snippet itu dipakai (opsional).
5. Klik **Tambah**. Snippet baru muncul di urutan paling atas.

Judul dan kode wajib diisi. Jika salah satunya kosong, akan muncul pesan peringatan.

### Mencari dan memfilter

- Ketik di kolom pencarian untuk mencari berdasarkan judul, kode, atau catatan.
- Klik tombol bahasa/tool (misalnya **Git** atau **SQL**) untuk hanya menampilkan snippet dari kategori itu. Klik **Semua** untuk kembali menampilkan semuanya.
- Pencarian dan filter bisa dipakai bersamaan. Teks "Menampilkan X dari Y snippet" menunjukkan jumlah hasilnya.

## Struktur Project

```
pustaka-snippet-frontend/
├── index.html
├── package.json
└── src/
    ├── main.jsx                  # Titik masuk aplikasi
    ├── App.jsx                   # State utama, logika tambah dan filter
    ├── index.css                 # Seluruh styling aplikasi
    └── components/
        ├── header.jsx            # Judul dan deskripsi aplikasi
        ├── ringkasanSnippet.jsx  # Jumlah snippet dan bahasa
        ├── formSnippet.jsx       # Form tambah snippet
        ├── filterSnippet.jsx     # Kolom pencarian dan tombol filter
        ├── daftarSnippet.jsx     # Daftar snippet dan kondisi kosong
        └── kartuSnippet.jsx      # Tampilan satu snippet
```

### Alur data

`App.jsx` memuat daftar dari MockAPI saat aplikasi dibuka dan menyimpan data serta status loading/error, kata kunci pencarian, dan bahasa yang sedang dipilih. `src/services/snippetApi.js` menangani request GET/POST dan validasi respons. Daftar yang tampil adalah hasil penyaringan data API, diteruskan ke component anak melalui props.

## Kustomisasi

### Menambah pilihan bahasa/tool

1. Tambahkan nama bahasa pada array `PILIHAN_BAHASA` di `src/components/formSnippet.jsx`.
2. (Opsional) Tambahkan warna penandanya di bagian atas `src/index.css`:

```css
[data-bahasa="PHP"] { --warna: #777bb3; }
```

Bahasa tanpa warna khusus tetap tampil dengan warna abu-abu bawaan.

## Keterbatasan Saat Ini

- Aplikasi frontend bergantung pada URL dan ketersediaan collection MockAPI yang dikonfigurasi.
- Belum ada fitur hapus snippet.

## Rencana Pengembangan

- [ ] Hapus snippet
- [ ] Tombol salin kode ke clipboard
- [ ] Penyimpanan permanen melalui backend dan database
- [ ] Login pengguna agar tiap orang punya koleksi sendiri
- [ ] Penjelasan snippet otomatis menggunakan AI
