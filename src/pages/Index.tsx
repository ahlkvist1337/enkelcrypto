import { Link } from "react-router-dom";
import { ArrowUpRight, BookOpen, Activity } from "lucide-react";
import { MarketStrip } from "@/components/MarketStrip";
import { CryptoCalculator } from "@/components/CryptoCalculator";
import { NewsletterSignup } from "@/components/NewsletterSignup";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { DailyReport } from "@/components/DailyReport";
import { MarketOverview } from "@/components/MarketOverview";
import { WinnersLosers } from "@/components/WinnersLosers";
import { LatestNewsStrip } from "@/components/LatestNewsStrip";
import { NewsSection } from "@/components/NewsSection";
import { AffiliateLinks } from "@/components/AffiliateLinks";
import { PriceChart } from "@/components/PriceChart";
import { DonationSection } from "@/components/DonationSection";
import { SEOHead } from "@/components/SEOHead";
import { OfflineIndicator } from "@/components/OfflineIndicator";
import { useTodaysReport, useMarketMovers, useCryptoMarketData } from "@/hooks/useCryptoData";

const Index = () => {
  const { data: report, isLoading: reportLoading, isError: reportError } = useTodaysReport();
  const { data: movers, isLoading: moversLoading, isError: moversError } = useMarketMovers();
  const { data: marketData, isLoading: marketLoading, isError: marketError, error: marketErrorObj, refetch: refetchMarket } = useCryptoMarketData();
  return <><SEOHead /><div className="min-h-screen bg-background flex flex-col"><Header />
    <main className="flex-grow portal-home">
      <div className="portal-page">
        <div className="portal-masthead">
          <div><p className="portal-eyebrow"><span className="h-1.5 w-1.5 rounded-full bg-primary" />Din dagliga kryptokoll</p><h1 className="mt-4 max-w-2xl text-3xl md:text-[42px]">Kryptonyheter och marknadskurser <span className="text-primary">på enkel svenska</span></h1><p className="mt-4 max-w-xl text-sm leading-6 text-muted-foreground">Daglig sammanfattning av bitcoin, ethereum och kryptomarknaden – utan krånglig jargong.</p></div>
          <Link to="/guider" className="portal-start-link"><BookOpen className="h-5 w-5" /><span>Förstå krypto<span className="block text-xs font-normal text-muted-foreground">Guider för en enklare start</span></span><ArrowUpRight className="ml-auto h-5 w-5" /></Link>
        </div>
        <MarketStrip data={marketData} isLoading={marketLoading && !marketError} />
        <div className="portal-section-title"><span className="portal-eyebrow">01 / Dagens läsning</span><Link to="/veckorapporter" className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-primary">Veckans perspektiv <ArrowUpRight className="h-4 w-4" /></Link></div>
        <div className="grid gap-5 md:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] items-start">
          <DailyReport report={report} isLoading={reportLoading && !reportError} />
          <LatestNewsStrip />
        </div>
        <div className="portal-section-title"><span className="portal-eyebrow">02 / Marknaden i fokus</span><Activity className="h-4 w-4 text-muted-foreground" /></div>
        <MarketOverview marketData={marketData} isLoading={marketLoading && !marketError} errorMessage={marketError ? (marketErrorObj instanceof Error ? marketErrorObj.message : 'Okänt fel') : undefined} onRetry={marketError ? () => refetchMarket() : undefined} />
        <div className="grid gap-5 md:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] items-start">
          <PriceChart /><aside aria-label="Marknadsdata och verktyg" className="min-w-0 space-y-5"><CryptoCalculator data={marketData} isLoading={marketLoading && !marketError} /><Link to="/guide/krypto-ordlista" className="flex items-center justify-between rounded-xl border border-border p-4 text-sm hover:border-primary/40"><span>Svåra ord? Vi förklarar.</span><ArrowUpRight className="h-4 w-4 text-primary" /></Link></aside>
        </div>
        <WinnersLosers movers={movers} isLoading={moversLoading && !moversError} />
        <div className="portal-section-title"><span className="portal-eyebrow">03 / Nyheter & fördjupning</span></div>
        <NewsSection />
        <div className="portal-newsletter"><NewsletterSignup /></div>
        <div className="grid gap-5 md:grid-cols-2"><AffiliateLinks /><DonationSection /></div>
      </div>
    </main><Footer /><OfflineIndicator /></div></>;
};
export default Index;
