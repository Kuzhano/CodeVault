# CodeVault Frontend

Frontend React + Vite untuk CodeVault. Aplikasi memanggil REST API backend NestJS.

## Menjalankan

Dari folder `frontend`, jalankan:

```powershell
Copy-Item .env.example .env.local
npm install
npm run dev
```

Frontend berjalan pada `http://localhost:5173`. `VITE_API_URL` di `.env.local` harus menunjuk ke backend, default-nya `http://localhost:3001`. Pastikan backend dan PostgreSQL sudah berjalan. Setelah mengubah environment, restart Vite.

## Fitur

- Menambah snippet melalui API.
- Mencari berdasarkan judul, kode, dan catatan.
- Memfilter berdasarkan bahasa/tool.
- Menampilkan status loading dan pesan error dengan tombol coba lagi.

## Pemeriksaan

```powershell
npm run build
npm run lint
```
