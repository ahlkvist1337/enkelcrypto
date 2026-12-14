import { useState } from 'react';
import { ArrowRightLeft } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { sekToCrypto } from '@/lib/conversion';
import type { MarketPrices } from '@/components/MarketStrip';

export function CryptoCalculator({ data, isLoading }: { data?: MarketPrices; isLoading?: boolean }) {
  const [amount, setAmount] = useState('1000');
  const [coin, setCoin] = useState<'bitcoin' | 'ethereum'>('bitcoin');
  const price = data?.[coin]?.price;
  const result = sekToCrypto(amount, price);
  const validPrice = price && Number.isFinite(price) && price > 0;
  return <Card className="calculator-shell p-4" data-testid="crypto-calculator">
    <div className="mb-2 flex items-start gap-2.5"><span className="rounded-md bg-primary/10 p-2 text-primary"><ArrowRightLeft className="h-4 w-4" aria-hidden="true" /></span><div><h2 className="text-base font-semibold tracking-tight">Vad är mina kronor värda?</h2><p className="mt-0.5 text-xs text-muted-foreground">Du behöver inte köpa en hel bitcoin.</p></div></div>
    <div className="calculator-grid grid gap-3">
      <div className="space-y-2"><label htmlFor="sek-amount" className="text-xs font-medium">Belopp i kronor (SEK)</label><Input id="sek-amount" inputMode="decimal" value={amount} onChange={e => setAmount(e.target.value)} aria-describedby="conversion-note" className="h-10 text-base tabular-nums" />
      <div className="flex flex-wrap gap-1.5">{[500, 1000, 5000].map(value => <Button key={value} type="button" variant="ghost" size="sm" className="min-h-10 border border-border px-2.5 text-xs" onClick={() => setAmount(String(value))}>{value.toLocaleString('sv-SE')} kr</Button>)}</div></div>
      <div className="rounded-lg border border-primary/15 bg-primary/5 p-3"><div className="mb-2 flex gap-1.5" role="group" aria-label="Välj kryptovaluta">{(['bitcoin', 'ethereum'] as const).map(key => <Button key={key} type="button" size="sm" variant={coin === key ? 'default' : 'ghost'} className="min-h-10 flex-1" aria-pressed={coin === key} onClick={() => setCoin(key)}>{key === 'bitcoin' ? 'Bitcoin' : 'Ethereum'}</Button>)}</div>
      <div aria-live="polite" aria-atomic="true">{isLoading ? <Skeleton className="h-7 w-40" /> : result !== null ? <><p className="text-xs text-muted-foreground">Ungefärlig mängd</p><p className="mt-0.5 break-all text-xl font-semibold tracking-tight tabular-nums" data-testid="conversion-result">≈ {result.toLocaleString('sv-SE', { maximumFractionDigits: 8 })} {coin === 'bitcoin' ? 'BTC' : 'ETH'}</p></> : <p className="text-sm text-muted-foreground">{validPrice ? 'Ange ett giltigt belopp större än 0 kr.' : 'Omräkning är inte tillgänglig utan en kurs.'}</p>}</div></div>
    </div>
    <p id="conversion-note" className="mt-2 border-t border-border pt-2 text-[11px] leading-4 text-muted-foreground">En uppskattning utifrån den visade kursen, utan avgifter eller prisskillnader hos börser. Inte ett köperbjudande eller finansiell rådgivning.</p>
  </Card>;
}
