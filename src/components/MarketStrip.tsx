import { Skeleton } from '@/components/ui/skeleton';

type Coin = { price: number; change24h: number };
export type MarketPrices = { bitcoin: Coin; ethereum: Coin };

export function MarketStrip({ data, isLoading }: { data?: MarketPrices; isLoading?: boolean }) {
  return <section aria-label="Marknadspuls" className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 rounded-[4px] border border-border bg-card/70 px-4 py-3 text-[13px] backdrop-blur">
    {(['bitcoin', 'ethereum'] as const).map((key) => {
      const coin = data?.[key];
      const validPrice = coin && Number.isFinite(coin.price) && coin.price > 0;
      const validChange = coin && Number.isFinite(coin.change24h);
      const change = validChange ? coin.change24h : 0;
      return <div key={key} className="flex min-h-6 items-center gap-2.5 sm:[&+&]:ticker-cell">
        <span className="num text-xs font-medium tracking-wider">{key === 'bitcoin' ? 'BTC/SEK' : 'ETH/SEK'}</span>
        {isLoading ? <Skeleton className="h-4 w-28" /> : <>
          <span className="num">{validPrice ? `${coin.price.toLocaleString('sv-SE', { maximumFractionDigits: 0 })} kr` : 'Kurs saknas'}</span>
          {validPrice && validChange && <span className={`num ${change > 0 ? 'text-success' : change < 0 ? 'text-destructive' : 'text-muted-foreground'}`}>{change > 0 ? '▲' : change < 0 ? '▼' : ''} {change > 0 ? '+' : ''}{change.toLocaleString('sv-SE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} %</span>}
        </>}
      </div>;
    })}
    <span className="num flex items-center gap-2 text-[11px] uppercase tracking-wider text-muted-foreground sm:ml-auto"><span className="live-dot" aria-hidden="true" />Senaste dygnet · kurser i SEK, inte i realtid</span>
  </section>;
}
