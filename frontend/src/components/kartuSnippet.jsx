function KartuSnippet({ snippet, judul, bahasa, kode, catatan, onEdit }) {
  return (
    <article className="kartu" data-bahasa={bahasa}>
      <div className="kartu-atas">
        <div>
          <h3>{judul}</h3>
          <span className="badge">{bahasa}</span>
        </div>
        <button
          className="tombol-edit"
          type="button"
          onClick={() => onEdit(snippet)}
          aria-label={`Edit snippet ${judul}`}
        >
          Edit
        </button>
      </div>

      <pre className="kode">
        <code>{kode}</code>
      </pre>

      {catatan && <p className="catatan">{catatan}</p>}
    </article>
  );
}

export default KartuSnippet;