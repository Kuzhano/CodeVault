import { memo } from "react";
import KartuSnippet from "./kartuSnippet";

function DaftarSnippet({
  daftarSnippet,
  totalSnippet,
  totalHasil,
  onEdit,
  onMuatLebih,
}) {
  if (totalSnippet === 0) {
    return <p className="kosong">Belum ada data snippet</p>;
  }

  if (totalHasil === 0) {
    return <p className="kosong">Tidak ada snippet yang cocok. Coba kata kunci atau bahasa lain.</p>;
  }

  return (
    <section className="daftar">
      {daftarSnippet.map((snippet) => (
        <KartuSnippet
          key={snippet.id}
          snippet={snippet}
          judul={snippet.judul}
          bahasa={snippet.bahasa}
          kode={snippet.kode}
          catatan={snippet.catatan}
          onEdit={onEdit}
        />
      ))}
      {daftarSnippet.length < totalHasil && (
        <button className="tombol-muat-lebih" type="button" onClick={onMuatLebih}>
          Muat lebih banyak ({totalHasil - daftarSnippet.length} tersisa)
        </button>
      )}
    </section>
  );
}

export default memo(DaftarSnippet);