# CodeVault Frontend

Frontend React + Vite untuk CodeVault. Data snippet dimuat dan disimpan melalui MockAPI.

## Menjalankan

Dari folder `frontend`, salin `.env.example` menjadi `.env.local`, lalu isi `VITE_MOCKAPI_URL` dengan URL collection MockAPI. Setelah itu:

```powershell
npm install
npm run dev
```

Frontend berjalan pada `http://localhost:5173`. Restart Vite setelah mengubah file environment.

## Fitur

- Menambah dan mengedit snippet.
- Mencari serta memfilter snippet.
- Menampilkan status loading dan pesan error.

## Pemeriksaan

```powershell
npm run build
npm run lint
```
