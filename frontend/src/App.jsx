import { useCallback, useEffect, useMemo, useState } from "react";
import Header from "./components/header";
import RingkasanSnippet from "./components/ringkasanSnippet";
import FormSnippet from "./components/formSnippet";
import FilterSnippet from "./components/filterSnippet";
import DaftarSnippet from "./components/daftarSnippet";
import AiSnippetGenerator from "./components/aiSnippetGenerator";
import { ambilSnippet, perbaruiSnippet, simpanSnippet } from "./services/snippetApi";
import { filterSnippet } from "./utils/snippetUtils";

const WAKTU_DEBOUNCE_MS = 250;
const JUMLAH_PER_HALAMAN = 12;

function App() {
  const [daftarSnippet, setDaftarSnippet] = useState([]);
  const [status, setStatus] = useState("loading");
  const [pesanError, setPesanError] = useState("");
  const [kataKunci, setKataKunci] = useState("");
  const [kataKunciDiterapkan, setKataKunciDiterapkan] = useState("");
  const [bahasaAktif, setBahasaAktif] = useState("Semua");
  const [jumlahDitampilkan, setJumlahDitampilkan] = useState(JUMLAH_PER_HALAMAN);
  const [jumlahPercobaan, setJumlahPercobaan] = useState(0);
  const [snippetDiedit, setSnippetDiedit] = useState(null);
  const [draftFromAi, setDraftFromAi] = useState(null);
  const [revisiDraftAi, setRevisiDraftAi] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(
      () => setKataKunciDiterapkan(kataKunci),
      WAKTU_DEBOUNCE_MS,
    );

    return () => window.clearTimeout(timer);
  }, [kataKunci]);

  useEffect(() => {
    const controller = new AbortController();

    async function muatSnippet() {
      setStatus("loading");
      setPesanError("");

      try {
        const data = await ambilSnippet(controller.signal);
        setDaftarSnippet(data);
        setStatus("success");
      } catch (error) {
        if (error.name === "AbortError") {
          return;
        }

        setPesanError(error instanceof Error ? error.message : "Terjadi kesalahan saat memuat snippet.");
        setStatus("error");
      }
    }

    muatSnippet();
    return () => controller.abort();
  }, [jumlahPercobaan]);

  const daftarBahasa = useMemo(
    () => [...new Set(daftarSnippet.map((snippet) => snippet.bahasa))],
    [daftarSnippet],
  );
  const snippetTampil = useMemo(
    () => filterSnippet(daftarSnippet, kataKunciDiterapkan, bahasaAktif),
    [daftarSnippet, kataKunciDiterapkan, bahasaAktif],
  );
  const snippetTerlihat = useMemo(
    () => snippetTampil.slice(0, jumlahDitampilkan),
    [snippetTampil, jumlahDitampilkan],
  );

  const tambahSnippet = useCallback(async (dataBaru) => {
    const snippetBaru = await simpanSnippet(dataBaru);
    setDaftarSnippet((daftarSaatIni) => [snippetBaru, ...daftarSaatIni]);
    setDraftFromAi(null);
    setStatus("success");
    setPesanError("");
    setKataKunci("");
    setKataKunciDiterapkan("");
    setBahasaAktif("Semua");
    setJumlahDitampilkan(JUMLAH_PER_HALAMAN);
  }, []);

  const perbaruiDataSnippet = useCallback(async (dataBaru) => {
    const snippetDiperbarui = await perbaruiSnippet(snippetDiedit.id, dataBaru);
    setDaftarSnippet((daftarSaatIni) =>
      daftarSaatIni.map((snippet) =>
        snippet.id === snippetDiperbarui.id ? snippetDiperbarui : snippet,
      ),
    );
    setSnippetDiedit(null);
  }, [snippetDiedit]);

  const mulaiEditSnippet = useCallback((snippet) => {
    setDraftFromAi(null);
    setSnippetDiedit(snippet);
    setPesanError("");
    setKataKunci("");
    setKataKunciDiterapkan("");
    setBahasaAktif("Semua");
    setJumlahDitampilkan(JUMLAH_PER_HALAMAN);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const batalEditSnippet = useCallback(() => setSnippetDiedit(null), []);
  const terapkanDraftAi = useCallback((draft) => {
    setDraftFromAi(draft);
    setRevisiDraftAi((revisi) => revisi + 1);
  }, []);
  const ubahKataKunci = useCallback((kataKunciBaru) => {
    setKataKunci(kataKunciBaru);
    setJumlahDitampilkan(JUMLAH_PER_HALAMAN);
  }, []);
  const ubahBahasa = useCallback((bahasaBaru) => {
    setBahasaAktif(bahasaBaru);
    setJumlahDitampilkan(JUMLAH_PER_HALAMAN);
  }, []);
  const muatLebihBanyak = useCallback(
    () => setJumlahDitampilkan((jumlah) => jumlah + JUMLAH_PER_HALAMAN),
    [],
  );

  return (
    <div className="app">
      <Header
        judul="CodeVault"
        deskripsi="Simpan potongan kode dan perintah yang sering lupa, supaya tidak perlu mencari ulang."
      />

      {status === "success" && <RingkasanSnippet daftarSnippet={daftarSnippet} />}

      <div className="layout">
        <div className="kolom-form">
          {!snippetDiedit && (
            <AiSnippetGenerator onDraftDibuat={terapkanDraftAi} />
          )}
          <FormSnippet
            key={snippetDiedit?.id ?? `snippet-baru-${revisiDraftAi}`}
            onTambah={tambahSnippet}
            onPerbarui={perbaruiDataSnippet}
            onBatalEdit={batalEditSnippet}
            snippetDiedit={snippetDiedit}
            draftFromAi={draftFromAi}
            disabled={status === "loading"}
          />
        </div>

        <main className="konten">
          {status === "loading" && (
            <p className="status-api" role="status">
              Memuat snippet…
            </p>
          )}

          {status === "error" && (
            <section className="status-api status-api-error" role="alert">
              <p>Snippet gagal dimuat. {pesanError}</p>
              <button
                className="tombol-coba-lagi"
                type="button"
                onClick={() => setJumlahPercobaan((jumlah) => jumlah + 1)}
              >
                Coba Lagi
              </button>
            </section>
          )}

          {status === "success" && (
            <>
              <p className="status-api" role="status">
                Data snippet berhasil dimuat.
              </p>
              {daftarSnippet.length > 0 && (
                <FilterSnippet
                  kataKunci={kataKunci}
                  onUbahKataKunci={ubahKataKunci}
                  daftarBahasa={daftarBahasa}
                  bahasaAktif={bahasaAktif}
                  onUbahBahasa={ubahBahasa}
                  jumlahTampil={snippetTampil.length}
                  totalSnippet={daftarSnippet.length}
                />
              )}
              <DaftarSnippet
                daftarSnippet={snippetTerlihat}
                totalSnippet={daftarSnippet.length}
                totalHasil={snippetTampil.length}
                onEdit={mulaiEditSnippet}
                onMuatLebih={muatLebihBanyak}
              />
            </>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
