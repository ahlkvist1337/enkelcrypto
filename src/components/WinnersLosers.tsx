import { Skeleton } from "@/components/ui/skeleton";
import { MarketMover } from "@/hooks/useCryptoData";

interface WinnersLosersProps {
  movers?: MarketMover[];
  isLoading?: boolean;
}

const MoverList = ({ title, coins, positive }: { title: string; coins: MarketMover[]; positive: boolean }) => (
  <div>
    <h3 className="border-b border-foreground pb-2 text-[15px] font-semibold">{title}</h3>
    {coins.length === 0 ? (
      <p className="py-4 text-sm text-muted-foreground">Inga siffror för idag ännu.</p>
    ) : (
      <ol className="divide-y divide-border">
        {coins.map((coin) => (
          <li key={coin.id} className="py-3.5">
            <div className="flex items-baseline justify-between gap-4">
              <p className="font-medium text-foreground">{coin.coin_name} <span className="ml-1 text-xs font-normal text-muted-foreground">{coin.ticker}</span></p>
              <span className={`num text-sm ${positive ? "text-success" : "text-destructive"}`}>
                {positive ? "+" : ""}{Number(coin.price_change).toLocaleString("sv-SE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} %
              </span>
            </div>
            {coin.ai_comment && <p className="mt-1 text-sm leading-6 text-muted-foreground">{coin.ai_comment}</p>}
          </li>
        ))}
      </ol>
    )}
  </div>
);

export const WinnersLosers = ({ movers, isLoading }: WinnersLosersProps) => {
  if (isLoading) {
    return (
      <div className="grid gap-10 md:grid-cols-2">
        {[1, 2].map((i) => (
          <div key={i} className="space-y-4">
            <Skeleton className="h-5 w-40" />
            {[1, 2, 3].map((j) => <Skeleton key={j} className="h-12 w-full" />)}
          </div>
        ))}
      </div>
    );
  }

  const winners = (movers || []).filter((m) => m.type === "winner").slice(0, 5);
  const losers = (movers || []).filter((m) => m.type === "loser").slice(0, 5);

  return (
    <div className="grid gap-10 md:grid-cols-2">
      <MoverList title="Steg mest idag" coins={winners} positive />
      <MoverList title="Föll mest idag" coins={losers} positive={false} />
    </div>
  );
};
