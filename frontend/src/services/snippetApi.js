function getEndpoint(id = "") {
  const baseUrl = import.meta.env.VITE_API_URL?.trim() || "http://localhost:3001";
  const endpoint = `${baseUrl.replace(/\/+$/, "")}/snippets`;
  return id ? `${endpoint}/${encodeURIComponent(id)}` : endpoint;
}

function validasiSnippet(snippet) {
  if (
    !snippet ||
    snippet.id == null ||
    typeof snippet.judul !== "string" ||
    typeof snippet.bahasa !== "string" ||
    typeof snippet.kode !== "string" ||
    (snippet.catatan != null && typeof snippet.catatan !== "string")
  ) {
    throw new Error(
      "Format data API tidak sesuai. Setiap snippet harus memiliki id, judul, bahasa, kode, dan catatan opsional.",
    );
  }

  return {
    ...snippet,
    id: String(snippet.id),
    catatan: snippet.catatan ?? "",
  };
}

async function bacaJson(response, aksi) {
  if (!response.ok) {
    let detail;
    try {
      const body = await response.json();
      detail = Array.isArray(body.message) ? body.message.join(", ") : body.message;
    } catch {
      detail = undefined;
    }

    throw new Error(
      detail
        ? `API gagal ${aksi}: ${detail}`
        : `API gagal ${aksi} (HTTP ${response.status}). Pastikan backend berjalan.`,
    );
  }

  try {
    return await response.json();
  } catch {
    throw new Error(`Respons API saat ${aksi} bukan JSON yang valid.`);
  }
}

export async function ambilSnippet(signal) {
  const response = await fetch(getEndpoint(), { signal });
  const data = await bacaJson(response, "memuat snippet");

  if (!Array.isArray(data)) {
    throw new Error("Respons API harus berupa daftar snippet (array).");
  }

  return data.map(validasiSnippet);
}

export async function simpanSnippet(snippet) {
  const response = await fetch(getEndpoint(), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(snippet),
  });
  const data = await bacaJson(response, "menyimpan snippet");

  return validasiSnippet(data);
}

export async function perbaruiSnippet(id, snippet) {
  const response = await fetch(getEndpoint(id), {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(snippet),
  });
  const data = await bacaJson(response, "memperbarui snippet");

  return validasiSnippet(data);
}
