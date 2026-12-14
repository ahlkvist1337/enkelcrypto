import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import { Copy, Check } from "lucide-react";
import { useDonationSettings } from "@/hooks/useDonationSettings";
import { coffeeDonationUrl, hasDonationMethods } from "@/lib/donations";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const QRCode = ({ value, size = 160 }: { value: string; size?: number }) => {
  if (!value) return null;
  return (
    <div className="rounded-sm bg-white p-2">
      <img
        src={`https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(value)}&bgcolor=ffffff&color=000000&margin=1`}
        alt={`QR-kod för ${value}`}
        width={size}
        height={size}
        loading="lazy"
      />
    </div>
  );
};

const CopyButton = ({ text }: { text: string }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      toast({ title: "Kopierad!", description: "Adressen har kopierats till urklipp" });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast({ title: "Fel", description: "Kunde inte kopiera", variant: "destructive" });
    }
  }, [text]);

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleCopy}
      className="gap-1.5 transition-all duration-200"
    >
      {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
      {copied ? "Kopierad!" : "Kopiera adress"}
    </Button>
  );
};

const truncateAddress = (addr: string) => {
  if (addr.length <= 16) return addr;
  return `${addr.slice(0, 8)}...${addr.slice(-8)}`;
};

export const DonationSection = () => {
  const { data: settings = {}, isLoading } = useDonationSettings();
  const coffeeUrl = coffeeDonationUrl(settings.coffee_donation_url);
  const currencies = [
    { name: 'Bitcoin (BTC)', network: 'Bitcoin', scheme: 'bitcoin', address: settings.btc_donation_address },
    { name: 'Ethereum (ETH)', network: 'Ethereum', scheme: 'ethereum', address: settings.eth_donation_address },
    { name: 'Solana (SOL)', network: 'Solana', scheme: 'solana', address: settings.sol_donation_address },
  ].filter(currency => currency.address);

  if (isLoading || !hasDonationMethods(settings)) return null;

  return (
    <TooltipProvider>
      <section aria-labelledby="stod-title">
        <div className="section-head"><h2 id="stod-title">Stöd EnkelCrypto</h2></div>
        <p className="text-sm leading-6 text-muted-foreground">
          Sajten är gratis och utan betalvägg. Vill du hjälpa till att hålla den igång går det att bidra med en kaffe eller en kryptodonation.
        </p>
        {coffeeUrl && (
          <div className="mt-4 border-t border-border pt-4">
            <p className="mb-3 text-sm text-muted-foreground">Ingen kryptoplånbok? Stöd oss via {new URL(coffeeUrl).hostname.includes('ko-fi') ? 'Ko-fi' : 'Buy Me a Coffee'}.</p>
            <Button asChild><a href={coffeeUrl} target="_blank" rel="noopener noreferrer">Bjud på en kaffe</a></Button>
          </div>
        )}
        <div className="mt-4 space-y-4">
          {currencies.map(({ name, network, scheme, address }) => (
            <div key={scheme} className="flex flex-wrap items-center justify-center gap-4 border-t border-border pt-4 sm:justify-start">
              <QRCode value={`${scheme}:${address}`} size={128} />
              <div className="min-w-0 space-y-3">
                <p className="text-sm font-medium text-foreground">{name}</p>
                <p className="text-xs text-muted-foreground">Skicka endast via {network}-nätverket.</p>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <code className="block text-xs text-muted-foreground font-mono cursor-default">{truncateAddress(address!)}</code>
                  </TooltipTrigger>
                  <TooltipContent side="bottom" className="max-w-[300px] break-all font-mono text-xs">{address}</TooltipContent>
                </Tooltip>
                <CopyButton text={address!} />
              </div>
            </div>
          ))}
        </div>
      </section>
    </TooltipProvider>
  );
};
