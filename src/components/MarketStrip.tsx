import { Skeleton } from '@/components/ui/skeleton';

type Coin = { price: number; change24h: number };
export type MarketPrices = { bitcoin: Coin; ethereum: Coin };

export function MarketStrip({ data, isLoading }: { data?: MarketPrices; isLoading?: boolean }) {
  return <section aria-label="Marknadspuls" className="market-line">
    {(['bitcoin', 'ethereum'] as const).map((key) => {
      const coin = data?.[key];
      const validPrice = coin && Number.isFinite(coin.price) && coin.price > 0;
      const validChange = coin && Number.isFinite(coin.change24h);
      const change = validChange ? coin.change24h : 0;
      return <div key={key} className="market-line-coin">
        <span className="num text-xs font-medium tracking-wider">{key === 'bitcoin' ? 'BTC/SEK' : 'ETH/SEK'}</span>
        {isLoading ? <Skeleton className="h-4 w-28" /> : <>
          <span className="num">{validPrice ? `${coin.price.toLocaleString('sv-SE', { maximumFractionDigits: 0 })} kr` : 'Kurs saknas'}</span>
          {validPrice && validChange && <span className={`num ${change > 0 ? 'text-success' : change < 0 ? 'text-destructive' : 'text-muted-foreground'}`}>{change > 0 ? '▲' : change < 0 ? '▼' : ''} {change > 0 ? '+' : ''}{change.toLocaleString('sv-SE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} %</span>}
        </>}
      </div>;
    })}
    <span className="market-line-note">Senaste dygnet · kurser i SEK, inte i realtid</span>
  </section>;
}
