export const slugify = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/&[a-z]+;|<[^>]+>/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
/** First sentences of an answer, long enough to stand alone. */
export function lead(text: string, min = 45): string {
  const parts = text.match(/.+?[.!?](?=\s+[A-Z¿¡0-9"]|$)/g) ?? [text];
  let out = "";
  for (const p of parts) { out += p; if (out.trim().length >= min) break; }
  return out.trim();
}
