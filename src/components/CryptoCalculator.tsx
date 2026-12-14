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
  const symbol = coin === 'bitcoin' ? 'BTC' : 'ETH';
  return <section className="calculator-shell" data-testid="crypto-calculator" aria-labelledby="calc-title">
    <div className="section-head"><h2 id="calc-title">Räkna om kronor</h2></div>
    <div className="flex items-center gap-2">
      <label htmlFor="sek-amount" className="sr-only">Belopp i kronor</label>
      <div className="relative min-w-0 flex-1">
        <Input id="sek-amount" inputMode="decimal" value={amount} onChange={e => setAmount(e.target.value)} aria-describedby="conversion-note" className="num h-10 bg-background pr-9 text-[15px]" />
        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">kr</span>
      </div>
      <div className="flex h-10 shrink-0 rounded-md border border-input bg-background p-0.5" role="group" aria-label="Välj kryptovaluta">{(['bitcoin', 'ethereum'] as const).map(key => <button key={key} type="button" className={`min-w-11 rounded-[3px] px-2.5 text-[13px] ${coin === key ? 'bg-foreground text-background' : 'text-muted-foreground hover:text-foreground'}`} aria-pressed={coin === key} onClick={() => setCoin(key)}>{key === 'bitcoin' ? 'BTC' : 'ETH'}</button>)}</div>
    </div>
    <div aria-live="polite" aria-atomic="true" className="mt-2 flex min-h-10 items-center rounded-[4px] border border-primary/30 bg-primary/5 px-3 text-primary">{isLoading ? <Skeleton className="h-5 w-36" /> : result !== null ? <p className="num break-all text-[17px]" data-testid="conversion-result">≈ {result.toLocaleString('sv-SE', { maximumFractionDigits: 8 })} {symbol}</p> : <p className="text-[13px] text-muted-foreground">{validPrice ? 'Ange ett belopp större än 0 kr.' : 'Ingen kurs att räkna med just nu.'}</p>}</div>
    <div className="mt-2 flex items-center justify-between gap-3">
      <div className="flex gap-3 text-[13px]">{[500, 1000, 5000].map(value => <button key={value} type="button" className="min-h-7 text-muted-foreground underline decoration-border underline-offset-4 hover:text-foreground" onClick={() => setAmount(String(value))}>{value.toLocaleString('sv-SE')} kr</button>)}</div>
      <p id="conversion-note" className="text-right text-[11px] leading-4 text-muted-foreground">Utan avgifter</p>
    </div>
  </section>;
}
