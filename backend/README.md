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

## Integrasi AI Groq

Isi `GROQ_API_KEY`, `GROQ_MODEL` (gunakan model yang aktif di akun Groq), dan
`AI_ACCESS_TOKEN` di `backend/.env`. Token akses AI harus berbeda dari API key Groq.
Jangan pernah menaruh kedua rahasia tersebut di frontend atau meng-commit `.env`.

Endpoint `POST /ai/snippets/generate` membutuhkan header
`Authorization: Bearer <AI_ACCESS_TOKEN>` dan body `{ "prompt": "..." }`.
Endpoint hanya menghasilkan draft dan tidak menyimpan snippet. API key Groq hanya
digunakan dari backend.

## Pemeriksaan

```powershell
npm run build
npm run lint
npm test
npm run test:e2e
```
