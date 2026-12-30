import { describe, expect, it } from "vitest";
import { dapatkanErrorValidasiSnippet, filterSnippet } from "./snippetUtils";

const contohSnippet = [
  {
    id: "1",
    judul: "Format tanggal",
    bahasa: "JavaScript",
    kode: "new Date().toISOString()",
    catatan: "Dipakai untuk response API",
  },
  {
    id: "2",
    judul: "Query pengguna",
    bahasa: "SQL",
    kode: "SELECT * FROM users",
    catatan: "Contoh database",
  },
  {
    id: "3",
    judul: "Fetch data",
    bahasa: "JavaScript",
    kode: "fetch('/api')",
    catatan: "Request jaringan",
  },
];

describe("filterSnippet", () => {
  it("mencari teks tanpa membedakan huruf besar-kecil di judul, kode, dan catatan", () => {
    expect(filterSnippet(contohSnippet, "TANGGAL", "Semua").map(({ id }) => id)).toEqual([
      "1",
    ]);
    expect(filterSnippet(contohSnippet, "SELECT", "Semua").map(({ id }) => id)).toEqual([
      "2",
    ]);
    expect(
      filterSnippet(contohSnippet, "RESPONSE API", "Semua").map(({ id }) => id),
    ).toEqual(["1"]);
  });

  it("menggabungkan pencarian dan pilihan bahasa dengan kondisi AND", () => {
    expect(filterSnippet(contohSnippet, "fetch", "SQL")).toEqual([]);
    expect(filterSnippet(contohSnippet, "fetch", "JavaScript").map(({ id }) => id)).toEqual([
      "3",
    ]);
  });

  it("mengembalikan semua snippet berurutan untuk kata kunci kosong tanpa mengubah input", () => {
    const sumber = structuredClone(contohSnippet);

    expect(filterSnippet(contohSnippet, "  ", "Semua")).toEqual(sumber);
    expect(contohSnippet).toEqual(sumber);
  });
});

describe("dapatkanErrorValidasiSnippet", () => {
  it("menerima judul dan kode berisi teks setelah spasi luar diabaikan", () => {
    expect(dapatkanErrorValidasiSnippet({ judul: " Judul ", kode: " kode " })).toBe("");
  });

  it("menolak judul atau kode yang hanya berisi spasi", () => {
    expect(dapatkanErrorValidasiSnippet({ judul: "  ", kode: "kode" })).toBe(
      "Judul dan kode wajib diisi.",
    );
    expect(dapatkanErrorValidasiSnippet({ judul: "Judul", kode: " \n " })).toBe(
      "Judul dan kode wajib diisi.",
    );
  });

  it("menolak data yang hilang atau memiliki nilai bukan string", () => {
    expect(dapatkanErrorValidasiSnippet(null)).toBe("Judul dan kode wajib diisi.");
    expect(dapatkanErrorValidasiSnippet({ judul: "Judul", kode: 42 })).toBe(
      "Judul dan kode wajib diisi.",
    );
  });
});
