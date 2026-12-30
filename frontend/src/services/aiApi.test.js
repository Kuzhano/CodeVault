import { afterEach, describe, expect, it, vi } from "vitest";
import { buatDraftSnippet } from "./aiApi";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("buatDraftSnippet", () => {
  it("sends the prompt with the separate bearer token and validates the draft", async () => {
    const draft = {
      judul: "Format tanggal",
      bahasa: "JavaScript",
      kode: "new Date().toISOString()",
      catatan: "Waktu ISO",
    };
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify(draft), { status: 200 }),
    );
    vi.stubGlobal("fetch", fetchMock);

    await expect(
      buatDraftSnippet("Buat formatter tanggal", "browser-session-token"),
    ).resolves.toEqual(draft);
    expect(fetchMock).toHaveBeenCalledWith(
      "http://localhost:3001/ai/snippets/generate",
      expect.objectContaining({
        method: "POST",
        headers: expect.objectContaining({
          Authorization: "Bearer browser-session-token",
        }),
        body: JSON.stringify({ prompt: "Buat formatter tanggal" }),
      }),
    );
  });

  it("shows a clear authorization error without returning a draft", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(JSON.stringify({ message: "Token akses AI tidak valid." }), {
          status: 401,
        }),
      ),
    );

    await expect(
      buatDraftSnippet("Buat formatter tanggal", "wrong-token"),
    ).rejects.toThrow("Token akses AI tidak valid.");
  });

  it("rejects a successful response with an invalid draft shape", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(JSON.stringify({ judul: "Hanya sebagian" }), { status: 200 }),
      ),
    );

    await expect(
      buatDraftSnippet("Buat formatter tanggal", "browser-session-token"),
    ).rejects.toThrow("Respons AI tidak sesuai format draft snippet.");
  });
});
