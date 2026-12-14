import { TrendingDown, TrendingUp, Minus } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

type Coin = { price: number; change24h: number };
export type MarketPrices = { bitcoin: Coin; ethereum: Coin };

export function MarketStrip({ data, isLoading }: { data?: MarketPrices; isLoading?: boolean }) {
  return <section aria-label="Marknadspuls" className="rounded-xl border border-border bg-muted/30 px-4 py-3">
    <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
      <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-primary" /><span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Marknadspuls</span></div>
      {(['bitcoin', 'ethereum'] as const).map((key) => {
        const coin = data?.[key];
        const validPrice = coin && Number.isFinite(coin.price) && coin.price > 0;
        const validChange = coin && Number.isFinite(coin.change24h);
        const change = validChange ? coin.change24h : 0;
        const Icon = change > 0 ? TrendingUp : change < 0 ? TrendingDown : Minus;
        return <div key={key} className="flex min-h-8 flex-wrap items-center gap-3 text-sm">
          <span className="font-semibold">{key === 'bitcoin' ? 'BTC' : 'ETH'}</span>
          {isLoading ? <Skeleton className="h-5 w-32" /> : <><span className="tabular-nums">{validPrice ? `${coin.price.toLocaleString('sv-SE', { maximumFractionDigits: 0 })} kr` : 'Kurs saknas'}</span>
          {validPrice && validChange && <span className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium tabular-nums ${change > 0 ? 'bg-success/10 text-foreground' : change < 0 ? 'bg-destructive/10 text-foreground' : 'bg-muted text-muted-foreground'}`}><Icon className={`h-3.5 w-3.5 ${change > 0 ? 'text-success' : change < 0 ? 'text-destructive' : ''}`} aria-hidden="true" />{change > 0 ? '+' : ''}{change.toLocaleString('sv-SE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} % <span className="text-muted-foreground">24 h</span></span>}</>}
        </div>;
      })}
      <span className="text-xs text-muted-foreground md:ml-auto">Kurser i SEK · inte i realtid</span>
    </div>
  </section>;
}
