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
- Mengedit snippet yang sudah dibuat.
- Mencari berdasarkan judul, kode, dan catatan.
- Memfilter berdasarkan bahasa/tool.
- Menampilkan status loading dan pesan error dengan tombol coba lagi.
- Membatasi render awal ke 12 snippet, dengan tombol untuk memuat berikutnya.
- Menunda pemrosesan pencarian selama 250 ms setelah ketikan berhenti.

## Pemeriksaan

```powershell
npm run build
npm run lint
npm test
```

Gunakan `npm run test:ui` untuk membuka Vitest UI dalam mode watch.

Fungsi `filterSnippet` dan `dapatkanErrorValidasiSnippet` beserta kontrak perilakunya
berada di `src/utils/snippetUtils.js`. Test-nya memiliki tiga kasus per fungsi.

## Optimasi dan audit performa

- Pencarian baru dijalankan 250 ms setelah pengguna berhenti mengetik.
- Daftar merender 12 snippet pertama; tombol **Muat lebih banyak** menampilkan batch berikutnya.
- Stylesheet Google Fonts dipreload dan diterapkan setelah selesai dimuat agar tidak memblokir render awal.

Lighthouse (build production, simulasi mobile) dijalankan pada data fixture 100 snippet yang sama:

| Metrik | Sebelum | Sesudah |
| --- | ---: | ---: |
| Skor Performance | 99 | 100 |
| First Contentful Paint | 1,4 dtk | 0,8 dtk |
| Largest Contentful Paint | 1,4 dtk | 0,8 dtk |
| Total Blocking Time | 0 ms | 0 ms |
| Render awal | 100 kartu | 12 kartu |

Pemuatan font non-blocking mengurangi estimasi penghematan dari render-blocking resource
Lighthouse dari sekitar 780 ms menjadi 150 ms. Saran lanjutan: atur cache jangka panjang
untuk aset ber-hash saat deployment (estimasi 229 KiB), tinjau JavaScript yang belum
terpakai (estimasi 118 KiB), dan kecilkan CSS yang masih memblokir render.
