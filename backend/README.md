# CodeVault Backend

REST API NestJS untuk CodeVault. Data snippet disimpan secara permanen di PostgreSQL menggunakan Prisma.

## Menyiapkan database

1. Pastikan PostgreSQL aktif dan database `codevault` sudah dibuat.
2. Dari folder `backend`, salin template environment:

   ```powershell
   Copy-Item .env.example .env
   ```

3. Isi `DATABASE_URL` di `.env` dengan connection string PostgreSQL milikmu. Jangan commit atau bagikan `.env`.
4. Pasang dependency, generate Prisma Client, dan buat migrasi:

   ```powershell
   npm install
   npm run db:generate
   npm run db:migrate -- --name init
   ```

Schema berada di `prisma/schema.prisma`; migrasi membuat tabel `snippets`.

## Menjalankan

```powershell
npm run start:dev
```

API berjalan pada `http://localhost:3001`. Atur `PORT` atau `FRONTEND_URL` di `.env` jika perlu.

Endpoint: `GET /snippets`, `GET /snippets/:id`, `POST /snippets`, `PATCH /snippets/:id`, dan `DELETE /snippets/:id`.

## Pemeriksaan

```powershell
npm run build
npm run lint
npm test
npm run test:e2e
```
