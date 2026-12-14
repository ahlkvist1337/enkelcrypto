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
  const {
    data: marketData,
    isLoading: marketLoading,
    isError: marketError,
    error: marketErrorObj,
    refetch: refetchMarket,
  } = useCryptoMarketData();

  return (
    <>
      <SEOHead />
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        <main className="flex-grow">
          <div className="container mx-auto px-4 py-6 md:py-8 space-y-6 max-w-7xl">
            <div className="tech-intro space-y-3 rounded-xl border border-border p-6 md:p-8">
              <h1 className="max-w-3xl text-3xl md:text-4xl lg:text-5xl text-foreground">Kryptonyheter och marknadskurser på enkel svenska</h1>
              <p className="text-sm md:text-base text-muted-foreground max-w-2xl leading-relaxed">Daglig sammanfattning av bitcoin, ethereum och kryptomarknaden – utan krånglig jargong.</p>
            </div>
            <MarketStrip data={marketData} isLoading={marketLoading && !marketError} />
            <LatestNewsStrip />
            <div className="grid lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] gap-6 items-start">
              <div className="min-w-0 space-y-6">
            <DailyReport report={report} isLoading={reportLoading && !reportError} />
            <PriceChart />
            <WinnersLosers movers={movers} isLoading={moversLoading && !moversError} />
            <NewsSection />
              </div>
              <aside aria-label="Marknadsdata och verktyg" className="min-w-0 space-y-6">
                <div className="editorial-tools space-y-5">
            <MarketOverview
              marketData={marketData}
              isLoading={marketLoading && !marketError}
              errorMessage={marketError ? (marketErrorObj instanceof Error ? marketErrorObj.message : 'Okänt fel') : undefined}
              onRetry={marketError ? () => refetchMarket() : undefined}
            />
            <CryptoCalculator data={marketData} isLoading={marketLoading && !marketError} />
                </div>
                <AffiliateLinks />
                <DonationSection />
              </aside>
            </div>
            <NewsletterSignup />
          </div>
        </main>
        <Footer />
        <OfflineIndicator />
      </div>
    </>
  );
};

export default Index;
