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
  return <Card className="p-5 md:p-6">
    <div className="mb-5 flex items-start gap-3"><span className="rounded-lg bg-primary/10 p-2 text-primary"><ArrowRightLeft className="h-5 w-5" aria-hidden="true" /></span><div><h2 className="text-xl font-semibold">Vad är mina kronor värda?</h2><p className="mt-1 text-sm text-muted-foreground">Du behöver inte köpa en hel bitcoin.</p></div></div>
    <div className="grid gap-6 md:grid-cols-2 md:items-center">
      <div className="space-y-3"><label htmlFor="sek-amount" className="text-sm font-medium">Belopp i kronor (SEK)</label><Input id="sek-amount" inputMode="decimal" value={amount} onChange={e => setAmount(e.target.value)} aria-describedby="conversion-note" className="h-12 text-lg tabular-nums" />
      <div className="flex flex-wrap gap-2">{[500, 1000, 5000].map(value => <Button key={value} type="button" variant="outline" size="sm" className="min-h-11" onClick={() => setAmount(String(value))}>{value.toLocaleString('sv-SE')} kr</Button>)}</div></div>
      <div className="rounded-xl bg-muted/50 p-4"><div className="mb-4 flex gap-2" role="group" aria-label="Välj kryptovaluta">{(['bitcoin', 'ethereum'] as const).map(key => <Button key={key} type="button" variant={coin === key ? 'default' : 'outline'} className="min-h-11 flex-1" aria-pressed={coin === key} onClick={() => setCoin(key)}>{key === 'bitcoin' ? 'Bitcoin' : 'Ethereum'}</Button>)}</div>
      <div aria-live="polite" aria-atomic="true">{isLoading ? <Skeleton className="h-9 w-48" /> : result !== null ? <><p className="text-xs text-muted-foreground">Ungefärlig mängd</p><p className="mt-1 break-all text-2xl font-bold tabular-nums" data-testid="conversion-result">≈ {result.toLocaleString('sv-SE', { maximumFractionDigits: 8 })} {coin === 'bitcoin' ? 'BTC' : 'ETH'}</p></> : <p className="text-sm text-muted-foreground">{validPrice ? 'Ange ett giltigt belopp större än 0 kr.' : 'Omräkning är inte tillgänglig utan en kurs.'}</p>}</div></div>
    </div>
    <p id="conversion-note" className="mt-4 text-xs leading-5 text-muted-foreground">En uppskattning utifrån den visade kursen, utan avgifter eller prisskillnader hos börser. Inte ett köperbjudande eller finansiell rådgivning.</p>
  </Card>;
}
