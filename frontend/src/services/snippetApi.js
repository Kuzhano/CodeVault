function getEndpoint() {
  const endpoint = import.meta.env.VITE_MOCKAPI_URL?.trim();

  if (!endpoint) {
    throw new Error(
      "URL MockAPI belum diatur. Salin .env.example menjadi .env.local lalu isi VITE_MOCKAPI_URL.",
    );
  }

  return endpoint;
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
      "Format data MockAPI tidak sesuai. Setiap snippet harus memiliki id, judul, bahasa, kode, dan catatan opsional.",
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
    throw new Error(`MockAPI gagal ${aksi} (HTTP ${response.status}). Periksa endpoint dan data API.`);
  }

  try {
    return await response.json();
  } catch {
    throw new Error(`Respons MockAPI saat ${aksi} bukan JSON yang valid.`);
  }
}

export async function ambilSnippet(signal) {
  const response = await fetch(getEndpoint(), { signal });
  const data = await bacaJson(response, "memuat snippet");

  if (!Array.isArray(data)) {
    throw new Error("Respons MockAPI harus berupa daftar snippet (array).");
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
