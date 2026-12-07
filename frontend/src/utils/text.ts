export function splitParagraphs(text: string) {
  const trimmed = text.trim();
  return trimmed ? trimmed.split(/\n\s*\n/) : [];
}
