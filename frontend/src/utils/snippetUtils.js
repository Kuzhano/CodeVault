/**
 * Contract: filters validated snippets by case-insensitive text and exact language,
 * preserving their order without modifying the source array.
 */
export function filterSnippet(daftarSnippet, kataKunci, bahasaAktif) {
  const kata = kataKunci.trim().toLowerCase();

  return daftarSnippet.filter((snippet) => {
    const cocokBahasa = bahasaAktif === "Semua" || snippet.bahasa === bahasaAktif;
    const cocokKata = [snippet.judul, snippet.kode, snippet.catatan].some((teks) =>
      teks.toLowerCase().includes(kata),
    );

    return cocokBahasa && cocokKata;
  });
}

/**
 * Contract: returns an error message unless title and code are non-empty strings
 * after trimming; it never changes the submitted values.
 */
export function dapatkanErrorValidasiSnippet(data) {
  if (
    !data ||
    typeof data.judul !== "string" ||
    data.judul.trim() === "" ||
    typeof data.kode !== "string" ||
    data.kode.trim() === ""
  ) {
    return "Judul dan kode wajib diisi.";
  }

  return "";
}
