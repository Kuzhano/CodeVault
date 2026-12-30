import { memo, useState } from "react";
import { dapatkanErrorValidasiSnippet } from "../utils/snippetUtils";

const PILIHAN_BAHASA = ["JavaScript", "Python", "SQL", "Bash", "Git", "CSS", "HTML"];

function FormSnippet({
  onTambah,
  onPerbarui,
  onBatalEdit,
  snippetDiedit,
  draftFromAi,
  disabled = false,
}) {
  const [judul, setJudul] = useState(snippetDiedit?.judul ?? draftFromAi?.judul ?? "");
  const [bahasa, setBahasa] = useState(
    snippetDiedit?.bahasa ?? draftFromAi?.bahasa ?? "JavaScript",
  );
  const [kode, setKode] = useState(snippetDiedit?.kode ?? draftFromAi?.kode ?? "");
  const [catatan, setCatatan] = useState(
    snippetDiedit?.catatan ?? draftFromAi?.catatan ?? "",
  );
  const [pesanError, setPesanError] = useState("");
  const [sedangMenyimpan, setSedangMenyimpan] = useState(false);
  const sedangEdit = snippetDiedit !== null;

  async function handleSubmit(event) {
    event.preventDefault();

    const errorValidasi = dapatkanErrorValidasiSnippet({ judul, kode });
    if (errorValidasi) {
      setPesanError(errorValidasi);
      return;
    }

    setPesanError("");
    setSedangMenyimpan(true);
    try {
      const dataSnippet = { judul: judul.trim(), bahasa, kode, catatan: catatan.trim() };
      if (sedangEdit) {
        await onPerbarui(dataSnippet);
      } else {
        await onTambah(dataSnippet);
      }

      if (!sedangEdit) {
        setJudul("");
        setBahasa("JavaScript");
        setKode("");
        setCatatan("");
      }
    } catch (error) {
      setPesanError(
        error instanceof Error ? error.message : "Snippet gagal disimpan ke server.",
      );
    } finally {
      setSedangMenyimpan(false);
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>{sedangEdit ? "Edit snippet" : "Tambah snippet baru"}</h2>

      <div className="baris">
        <div className="field">
          <label htmlFor="judul">Judul</label>
          <input
            id="judul"
            type="text"
            placeholder="Contoh: Batalkan commit terakhir"
            value={judul}
            onChange={(e) => setJudul(e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="bahasa">Bahasa / Tool</label>
          <select id="bahasa" value={bahasa} onChange={(e) => setBahasa(e.target.value)}>
            {!PILIHAN_BAHASA.includes(bahasa) && (
              <option value={bahasa}>{bahasa}</option>
            )}
            {PILIHAN_BAHASA.map((pilihan) => (
              <option key={pilihan} value={pilihan}>
                {pilihan}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor="kode">Kode</label>
        <textarea
          id="kode"
          placeholder="Tempel kode atau perintah di sini"
          value={kode}
          onChange={(e) => setKode(e.target.value)}
        />
      </div>

      <div className="field">
        <label htmlFor="catatan">Catatan (opsional)</label>
        <input
          id="catatan"
          type="text"
          placeholder="Kapan snippet ini dipakai?"
          value={catatan}
          onChange={(e) => setCatatan(e.target.value)}
        />
      </div>

      {pesanError && (
        <p className="error" role="alert">
          {pesanError}
        </p>
      )}

      <div className="aksi-form">
        <button className="tombol" type="submit" disabled={disabled || sedangMenyimpan}>
          {disabled
            ? "Memuat..."
            : sedangMenyimpan
              ? "Menyimpan..."
              : sedangEdit
                ? "Simpan Perubahan"
                : "Tambah"}
        </button>
        {sedangEdit && (
          <button
            className="tombol-batal"
            type="button"
            onClick={onBatalEdit}
            disabled={sedangMenyimpan}
          >
            Batal
          </button>
        )}
      </div>
    </form>
  );
}

export default memo(FormSnippet);