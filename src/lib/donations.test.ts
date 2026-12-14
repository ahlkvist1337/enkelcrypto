import { describe, expect, it } from 'vitest';
import { coffeeDonationUrl, hasDonationMethods } from './donations';

describe('optional donation methods', () => {
  it('hides donations when all methods are absent or blank', () => {
    expect(hasDonationMethods({})).toBe(false);
    expect(hasDonationMethods({ btc_donation_address: ' ', eth_donation_address: '', sol_donation_address: '  ', coffee_donation_url: '' })).toBe(false);
  });
  it.each(['btc_donation_address', 'eth_donation_address', 'sol_donation_address'])('shows a configured %s', key => {
    expect(hasDonationMethods({ [key]: 'public-address' })).toBe(true);
  });
  it.each(['https://ko-fi.com/enkelcrypto', 'https://www.buymeacoffee.com/enkelcrypto'])('accepts a coffee provider link %s', url => {
    expect(coffeeDonationUrl(url)).toBe(url);
    expect(hasDonationMethods({ coffee_donation_url: url })).toBe(true);
  });
  it.each(['javascript:alert(1)', 'http://ko-fi.com/test', 'https://ko-fi.com.evil.test/test', 'https://user:password@ko-fi.com/test', 'not a link'])('rejects unsafe or unrelated links %s', url => {
    expect(coffeeDonationUrl(url)).toBeNull();
    expect(hasDonationMethods({ coffee_donation_url: url })).toBe(false);
  });
});