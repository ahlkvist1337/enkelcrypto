import { Skeleton } from "@/components/ui/skeleton";

interface MarketOverviewProps {
  marketData?: {
    bitcoin: { price: number; change24h: number };
    ethereum: { price: number; change24h: number };
    marketCap: number;
  };
  isLoading?: boolean;
  errorMessage?: string;
  onRetry?: () => void;
}

const Change = ({ value }: { value: number }) => (
  <span className={`num ${value > 0 ? "text-success" : value < 0 ? "text-destructive" : "text-muted-foreground"}`}>
    {value > 0 ? "+" : ""}{value.toLocaleString("sv-SE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} %
  </span>
);

export const MarketOverview = ({ marketData, isLoading, errorMessage, onRetry }: MarketOverviewProps) => {
  if (isLoading) {
    return (
      <div className="space-y-4" aria-busy="true">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex items-center justify-between border-b border-border pb-4">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-6 w-28" />
          </div>
        ))}
      </div>
    );
  }

  if (!marketData?.bitcoin || !marketData?.ethereum) {
    return (
      <div className="space-y-3 border-b border-border pb-4">
        <p className="text-sm font-medium text-foreground">Kunde inte ladda marknadsdata</p>
        <p className="text-sm text-muted-foreground break-words">{errorMessage || "Kurserna är inte tillgängliga just nu."}</p>
        {onRetry && (
          <button type="button" onClick={onRetry} className="text-sm text-link">
            Försök igen
          </button>
        )}
      </div>
    );
  }

  const rows = [
    { name: "Bitcoin", symbol: "BTC", price: `${marketData.bitcoin.price.toLocaleString("sv-SE", { maximumFractionDigits: 0 })} kr`, change: marketData.bitcoin.change24h },
    { name: "Ethereum", symbol: "ETH", price: `${marketData.ethereum.price.toLocaleString("sv-SE", { maximumFractionDigits: 0 })} kr`, change: marketData.ethereum.change24h },
  ];

  return (
    <div>
      <table className="w-full text-left">
        <caption className="sr-only">Kurser i kronor och förändring senaste dygnet</caption>
        <thead>
          <tr className="border-b border-border text-xs text-muted-foreground">
            <th scope="col" className="pb-2 font-normal">Valuta</th>
            <th scope="col" className="pb-2 text-right font-normal">Kurs</th>
            <th scope="col" className="pb-2 text-right font-normal">24 h</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.symbol} className="border-b border-border">
              <th scope="row" className="py-3.5 font-medium">{row.name} <span className="ml-1 text-xs font-normal text-muted-foreground">{row.symbol}</span></th>
              <td className="num py-3.5 text-right text-[15px]">{row.price}</td>
              <td className="py-3.5 text-right text-sm"><Change value={row.change} /></td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex items-baseline justify-between border-b border-border py-3.5">
        <span className="text-sm text-muted-foreground">Hela marknadens värde</span>
        <span className="num text-[15px]">{(marketData.marketCap / 1_000_000_000_000).toLocaleString("sv-SE", { maximumFractionDigits: 2 })} biljoner kr</span>
      </div>
    </div>
  );
};
