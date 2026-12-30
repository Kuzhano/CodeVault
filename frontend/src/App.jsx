import { useEffect, useState } from "react";
import Header from "./components/header";
import RingkasanSnippet from "./components/ringkasanSnippet";
import FormSnippet from "./components/formSnippet";
import FilterSnippet from "./components/filterSnippet";
import DaftarSnippet from "./components/daftarSnippet";
import { ambilSnippet, perbaruiSnippet, simpanSnippet } from "./services/snippetApi";

function App() {
  const [daftarSnippet, setDaftarSnippet] = useState([]);
  const [status, setStatus] = useState("loading");
  const [pesanError, setPesanError] = useState("");
  const [kataKunci, setKataKunci] = useState("");
  const [bahasaAktif, setBahasaAktif] = useState("Semua");
  const [jumlahPercobaan, setJumlahPercobaan] = useState(0);
  const [snippetDiedit, setSnippetDiedit] = useState(null);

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

  const daftarBahasa = [...new Set(daftarSnippet.map((snippet) => snippet.bahasa))];
  const kata = kataKunci.trim().toLowerCase();
  const snippetTampil = daftarSnippet.filter((snippet) => {
    const cocokBahasa = bahasaAktif === "Semua" || snippet.bahasa === bahasaAktif;
    const cocokKata =
      snippet.judul.toLowerCase().includes(kata) ||
      snippet.kode.toLowerCase().includes(kata) ||
      snippet.catatan.toLowerCase().includes(kata);
    return cocokBahasa && cocokKata;
  });

  async function tambahSnippet(dataBaru) {
    const snippetBaru = await simpanSnippet(dataBaru);
    setDaftarSnippet((daftarSaatIni) => [snippetBaru, ...daftarSaatIni]);
    setStatus("success");
    setPesanError("");
    setKataKunci("");
    setBahasaAktif("Semua");
  }

  async function perbaruiDataSnippet(dataBaru) {
    const snippetDiperbarui = await perbaruiSnippet(snippetDiedit.id, dataBaru);
    setDaftarSnippet((daftarSaatIni) =>
      daftarSaatIni.map((snippet) =>
        snippet.id === snippetDiperbarui.id ? snippetDiperbarui : snippet,
      ),
    );
    setSnippetDiedit(null);
  }

  function mulaiEditSnippet(snippet) {
    setSnippetDiedit(snippet);
    setPesanError("");
    setKataKunci("");
    setBahasaAktif("Semua");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="app">
      <Header
        judul="CodeVault"
        deskripsi="Simpan potongan kode dan perintah yang sering lupa, supaya tidak perlu mencari ulang."
      />

      {status === "success" && <RingkasanSnippet daftarSnippet={daftarSnippet} />}

      <div className="layout">
        <FormSnippet
          key={snippetDiedit?.id ?? "snippet-baru"}
          onTambah={tambahSnippet}
          onPerbarui={perbaruiDataSnippet}
          onBatalEdit={() => setSnippetDiedit(null)}
          snippetDiedit={snippetDiedit}
          disabled={status === "loading"}
        />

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
                  onUbahKataKunci={setKataKunci}
                  daftarBahasa={daftarBahasa}
                  bahasaAktif={bahasaAktif}
                  onUbahBahasa={setBahasaAktif}
                  jumlahTampil={snippetTampil.length}
                  totalSnippet={daftarSnippet.length}
                />
              )}
              <DaftarSnippet
                daftarSnippet={snippetTampil}
                totalSnippet={daftarSnippet.length}
                onEdit={mulaiEditSnippet}
              />
            </>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
