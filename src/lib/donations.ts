export const donationKeys = ['btc_donation_address', 'eth_donation_address', 'sol_donation_address', 'coffee_donation_url'] as const;
export type DonationSettings = Partial<Record<typeof donationKeys[number], string>>;

export function coffeeDonationUrl(value: string = ''): string | null {
  try {
    const url = new URL(value.trim());
    if (url.protocol !== 'https:' || url.username || url.password) return null;
    if (!['ko-fi.com', 'www.ko-fi.com', 'buymeacoffee.com', 'www.buymeacoffee.com'].includes(url.hostname)) return null;
    return url.href;
  } catch { return null; }
}

export function hasDonationMethods(settings: DonationSettings): boolean {
  return donationKeys.slice(0, 3).some(key => Boolean(settings[key]?.trim())) || Boolean(coffeeDonationUrl(settings.coffee_donation_url));
}