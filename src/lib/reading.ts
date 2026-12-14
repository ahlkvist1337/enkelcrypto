/** Extract text for estimates and excerpts, never infer financial claims. */
export function plainText(content: string): string {
  return content.replace(/<[^>]*>/g, ' ').replace(/[#*_`]/g, '').replace(/\s+/g, ' ').trim();
}

export function readingMinutes(content: string): number {
  const text = plainText(content);
  return Math.max(1, Math.ceil((text ? text.split(/\s+/).length : 0) / 200));
}

export function quickRead(content: string): string[] {
  const text = plainText(content.replace(/^\s*(?:#{1,6}\s+.+|\*\*[^\n]+\*\*)\s*$/gm, ''));
  const sentences = text ? text.split(/(?<=[.!?])\s+/) : [];
  return [...new Set(sentences.map(s => s.trim()).filter(s =>
    s.length >= 40 && !/^(hej\b|välkomna\b)/i.test(s)
  ))].slice(0, 3);
}
