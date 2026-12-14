/** Estimate only; exchange fees and spreads are excluded. */
export function sekToCrypto(amount: string, price?: number): number | null {
  const normalized = amount.trim().replace(/\s/g, '').replace(',', '.');
  if (!/^\d+(?:\.\d+)?$/.test(normalized)) return null;
  const sek = Number(normalized);
  if (!Number.isFinite(sek) || sek <= 0 || !price || !Number.isFinite(price) || price <= 0) return null;
  const result = sek / price;
  return Number.isFinite(result) ? result : null;
}
