import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import { Copy, Check } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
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
  const [btcAddress, setBtcAddress] = useState("");
  const [ethAddress, setEthAddress] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const { data } = await supabase
        .from("site_settings")
        .select("key, value")
        .in("key", ["btc_donation_address", "eth_donation_address"]);

      data?.forEach((row) => {
        if (row.key === "btc_donation_address") setBtcAddress(row.value);
        if (row.key === "eth_donation_address") setEthAddress(row.value);
      });
      setLoading(false);
    };
    load();
  }, []);

  if (loading || (!btcAddress && !ethAddress)) return null;

  return (
    <TooltipProvider>
      <section aria-labelledby="stod-title">
        <div className="section-head"><h2 id="stod-title">Stöd EnkelCrypto</h2></div>
        <p className="text-sm leading-6 text-muted-foreground">
          Sajten är gratis och utan betalvägg. Vill du hjälpa till att hålla den igång går det att skänka en slant i krypto.
        </p>
        <div>
          <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {btcAddress && (
              <div className="flex flex-col items-center gap-3 border border-border p-4">
                <div className="flex items-center gap-2.5">
                  <span className="text-sm font-medium text-foreground">Bitcoin (BTC)</span>
                </div>
                <QRCode value={`bitcoin:${btcAddress}`} size={128} />
                <Tooltip>
                  <TooltipTrigger asChild>
                    <code className="text-xs text-muted-foreground font-mono cursor-default">
                      {truncateAddress(btcAddress)}
                    </code>
                  </TooltipTrigger>
                  <TooltipContent side="bottom" className="max-w-[300px] break-all font-mono text-xs">
                    {btcAddress}
                  </TooltipContent>
                </Tooltip>
                <CopyButton text={btcAddress} />
              </div>
            )}
            {ethAddress && (
              <div className="flex flex-col items-center gap-3 border border-border p-4">
                <div className="flex items-center gap-2.5">
                  <span className="text-sm font-medium text-foreground">Ethereum (ETH)</span>
                </div>
                <QRCode value={`ethereum:${ethAddress}`} size={128} />
                <Tooltip>
                  <TooltipTrigger asChild>
                    <code className="text-xs text-muted-foreground font-mono cursor-default">
                      {truncateAddress(ethAddress)}
                    </code>
                  </TooltipTrigger>
                  <TooltipContent side="bottom" className="max-w-[300px] break-all font-mono text-xs">
                    {ethAddress}
                  </TooltipContent>
                </Tooltip>
                <CopyButton text={ethAddress} />
              </div>
            )}
          </div>
        </div>
      </section>
    </TooltipProvider>
  );
};
