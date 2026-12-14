import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { sekToCrypto } from '@/lib/conversion';
import type { MarketPrices } from '@/components/MarketStrip';

export function CryptoCalculator({ data, isLoading }: { data?: MarketPrices; isLoading?: boolean }) {
  const [amount, setAmount] = useState('1000');
  const [coin, setCoin] = useState<'bitcoin' | 'ethereum'>('bitcoin');
  const price = data?.[coin]?.price;
  const result = sekToCrypto(amount, price);
  const validPrice = price && Number.isFinite(price) && price > 0;
  return <section className="calculator-shell" data-testid="crypto-calculator" aria-labelledby="calc-title">
    <div className="section-head"><h2 id="calc-title">Räkna om kronor</h2></div>
    <p className="-mt-2 mb-4 text-sm text-muted-foreground">Du behöver inte köpa en hel bitcoin. Så här mycket får du ungefär:</p>
    <div className="space-y-3">
      <div className="flex items-end gap-2">
        <div className="min-w-0 flex-1 space-y-1.5"><label htmlFor="sek-amount" className="text-xs text-muted-foreground">Belopp i kronor</label><Input id="sek-amount" inputMode="decimal" value={amount} onChange={e => setAmount(e.target.value)} aria-describedby="conversion-note" className="num h-11 text-base" /></div>
        <div className="flex h-11 shrink-0 rounded-md border border-input p-0.5" role="group" aria-label="Välj kryptovaluta">{(['bitcoin', 'ethereum'] as const).map(key => <button key={key} type="button" className={`min-w-12 rounded-[3px] px-3 text-sm ${coin === key ? 'bg-foreground text-background' : 'text-muted-foreground hover:text-foreground'}`} aria-pressed={coin === key} onClick={() => setCoin(key)}>{key === 'bitcoin' ? 'BTC' : 'ETH'}</button>)}</div>
      </div>
      <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm">{[500, 1000, 5000].map(value => <button key={value} type="button" className="min-h-8 text-muted-foreground underline decoration-border underline-offset-4 hover:text-foreground" onClick={() => setAmount(String(value))}>{value.toLocaleString('sv-SE')} kr</button>)}</div>
      <div aria-live="polite" aria-atomic="true" className="border-y border-border py-3">{isLoading ? <Skeleton className="h-7 w-40" /> : result !== null ? <p className="num break-all text-2xl" data-testid="conversion-result">≈ {result.toLocaleString('sv-SE', { maximumFractionDigits: 8 })} {coin === 'bitcoin' ? 'BTC' : 'ETH'}</p> : <p className="text-sm text-muted-foreground">{validPrice ? 'Ange ett giltigt belopp större än 0 kr.' : 'Omräkning är inte tillgänglig utan en kurs.'}</p>}</div>
    </div>
    <p id="conversion-note" className="mt-2 text-xs leading-5 text-muted-foreground">Uppskattning utifrån visad kurs, utan avgifter. Inte finansiell rådgivning.</p>
  </section>;
}
