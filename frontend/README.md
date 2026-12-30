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

- Membuat draft snippet dari deskripsi melalui backend Groq.
- Token akses AI dimasukkan pengguna dan disimpan hanya di `sessionStorage`.
- Hasil AI mengisi form sebagai draft; pengguna harus meninjau dan menekan **Tambah**
  sendiri agar tersimpan.
- API key Groq tidak dikirim ke browser. Siapkan `GROQ_API_KEY`, `GROQ_MODEL`, dan
  `AI_ACCESS_TOKEN` hanya di `backend/.env`; lihat `backend/README.md`.
- Menambah/mengedit snippet, mencari, memfilter, dan memuat daftar bertahap.

## Pemeriksaan

```powershell
npm run build
npm run lint
npm test
```

Gunakan `npm run test:ui` untuk membuka Vitest UI dalam mode watch.
