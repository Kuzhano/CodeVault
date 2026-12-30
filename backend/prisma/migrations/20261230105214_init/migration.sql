-- CreateTable
CREATE TABLE "snippets" (
    "id" TEXT NOT NULL,
    "judul" TEXT NOT NULL,
    "bahasa" TEXT NOT NULL,
    "kode" TEXT NOT NULL,
    "catatan" TEXT NOT NULL DEFAULT '',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "snippets_pkey" PRIMARY KEY ("id")
);
