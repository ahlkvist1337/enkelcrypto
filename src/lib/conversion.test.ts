import { describe, expect, it } from 'vitest';
import { sekToCrypto } from './conversion';
describe('SEK conversion', () => {
  it('divides SEK by the BTC price', () => expect(sekToCrypto('1000', 1000000)).toBe(0.001));
  it('uses the selected ETH price', () => expect(sekToCrypto('1000', 25000)).toBe(0.04));
  it('accepts Swedish decimals and spaces', () => expect(sekToCrypto('1 000,50', 1000)).toBe(1.0005));
  it('rejects invalid, zero and negative amounts', () => { for (const value of ['', '0', '-10', 'abc', '1,2,3', 'Infinity']) expect(sekToCrypto(value, 1000)).toBeNull(); });
  it('does not calculate with unavailable or invalid prices', () => { for (const price of [undefined, 0, -1, NaN, Infinity]) expect(sekToCrypto('1000', price)).toBeNull(); });
});
