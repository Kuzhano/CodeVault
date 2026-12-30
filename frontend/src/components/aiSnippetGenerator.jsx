import { useState } from "react";
import { buatDraftSnippet } from "../services/aiApi";

const SESSION_TOKEN_KEY = "codevault-ai-access-token";

function getTokenSesi() {
  try {
    return window.sessionStorage.getItem(SESSION_TOKEN_KEY) ?? "";
  } catch {
    return "";
  }
}

function AiSnippetGenerator({ onDraftDibuat }) {
  const [prompt, setPrompt] = useState("");
  const [token, setToken] = useState(getTokenSesi);
  const [pesan, setPesan] = useState("");
  const [tipePesan, setTipePesan] = useState("info");
  const [sedangMembuat, setSedangMembuat] = useState(false);

  function ubahToken(value) {
    setToken(value);
    try {
      if (value) {
        window.sessionStorage.setItem(SESSION_TOKEN_KEY, value);
      } else {
        window.sessionStorage.removeItem(SESSION_TOKEN_KEY);
      }
    } catch {
      setPesan("Browser tidak dapat menyimpan token sesi. Token hanya tersedia sampai halaman dimuat ulang.");
      setTipePesan("error");
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!token.trim()) {
      setPesan("Masukkan token akses AI yang disiapkan di backend.");
      setTipePesan("error");
      return;
    }

    setSedangMembuat(true);
    setPesan("");
    try {
      const draft = await buatDraftSnippet(prompt, token.trim());
      onDraftDibuat(draft);
      setPesan("Draft siap ditinjau dan diedit. Draft belum disimpan.");
      setTipePesan("sukses");
    } catch (error) {
      setPesan(error instanceof Error ? error.message : "Draft AI gagal dibuat.");
      setTipePesan("error");
    } finally {
      setSedangMembuat(false);
    }
  }

  return (
    <section className="ai-generator" aria-labelledby="ai-generator-title">
      <h2 id="ai-generator-title">Buat draft dengan AI</h2>
      <p className="ai-generator-hint">
        Jelaskan snippet yang dibutuhkan. Periksa dan edit hasilnya sebelum menekan Tambah.
        Token akses hanya disimpan di sesi browser ini; API key Groq tetap di backend.
      </p>
      <form onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="ai-access-token">Token akses AI</label>
          <input
            id="ai-access-token"
            type="password"
            autoComplete="off"
            value={token}
            onChange={(event) => ubahToken(event.target.value)}
            placeholder="Token dari konfigurasi backend"
          />
        </div>
        <div className="field">
          <label htmlFor="ai-prompt">Deskripsi snippet</label>
          <textarea
            id="ai-prompt"
            minLength={10}
            maxLength={2000}
            required
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
            placeholder="Contoh: Buat fungsi JavaScript untuk menghapus duplikat dari array."
          />
        </div>
        <button className="tombol" type="submit" disabled={sedangMembuat}>
          {sedangMembuat ? "Membuat draft..." : "Buat draft snippet"}
        </button>
      </form>
      {pesan && (
        <p
          className={tipePesan === "error" ? "ai-generator-message error" : "ai-generator-message"}
          role={tipePesan === "error" ? "alert" : "status"}
        >
          {pesan}
        </p>
      )}
    </section>
  );
}

export default AiSnippetGenerator;
