function getGenerateEndpoint() {
  const baseUrl = import.meta.env.VITE_API_URL?.trim() || "http://localhost:3001";
  return `${baseUrl.replace(/\/+$/, "")}/ai/snippets/generate`;
}

async function bacaError(response) {
  let detail;
  try {
    const body = await response.json();
    detail = Array.isArray(body.message) ? body.message.join(", ") : body.message;
  } catch {
    detail = undefined;
  }

  throw new Error(
    detail
      ? `AI gagal membuat draft: ${detail}`
      : `AI gagal membuat draft (HTTP ${response.status}). Pastikan backend berjalan.`,
  );
}

export async function buatDraftSnippet(prompt, token) {
  const response = await fetch(getGenerateEndpoint(), {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ prompt }),
  });

  if (!response.ok) {
    await bacaError(response);
  }

  let draft;
  try {
    draft = await response.json();
  } catch {
    throw new Error("Respons AI bukan JSON yang valid.");
  }

  if (
    !draft ||
    typeof draft.judul !== "string" ||
    typeof draft.bahasa !== "string" ||
    typeof draft.kode !== "string" ||
    typeof draft.catatan !== "string"
  ) {
    throw new Error("Respons AI tidak sesuai format draft snippet.");
  }

  return draft;
}
