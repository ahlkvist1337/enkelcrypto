import { Link } from "react-router-dom";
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
import { useDonationSettings } from "@/hooks/useDonationSettings";
import { hasDonationMethods } from "@/lib/donations";

const Index = () => {
  const { data: donationSettings = {} } = useDonationSettings();
  const showDonations = hasDonationMethods(donationSettings);
  const { data: report, isLoading: reportLoading, isError: reportError } = useTodaysReport();
  const { data: movers, isLoading: moversLoading, isError: moversError } = useMarketMovers();
  const { data: marketData, isLoading: marketLoading, isError: marketError, error: marketErrorObj, refetch: refetchMarket } = useCryptoMarketData();
  return <><SEOHead /><div className="min-h-screen bg-background flex flex-col"><Header />
    <main className="flex-grow">
      <div className="tech-band -mt-px border-b border-border">
        <div className="paper pb-10 pt-2">
          <MarketStrip data={marketData} isLoading={marketLoading && !marketError} />
          <div className="grid gap-x-8 gap-y-4 pt-10 md:grid-cols-12 md:items-end">
            <h1 className="text-[28px] font-semibold leading-[1.12] tracking-[-0.03em] md:col-span-7 md:text-[40px]">Kryptonyheter och marknadskurser på <span className="text-primary glow-text">enkel svenska</span></h1>
            <p className="text-[15px] leading-6 text-muted-foreground md:col-span-5">Varje morgon går vi igenom vad som hänt med bitcoin, ethereum och resten av marknaden – och skriver ner det viktigaste. Är du ny? <Link to="/guider" className="text-link">Börja med guiderna</Link>.</p>
          </div>
        </div>
      </div>
      <div className="paper">
        <div className="grid gap-6 py-8 lg:grid-cols-12">
          <div className="panel panel-lg min-w-0 lg:col-span-8"><DailyReport report={report} isLoading={reportLoading && !reportError} /></div>
          <aside aria-label="Senaste nytt och kalkylator" className="min-w-0 space-y-6 lg:col-span-4">
            <div className="panel"><LatestNewsStrip /></div>
            <div className="panel"><CryptoCalculator data={marketData} isLoading={marketLoading && !marketError} /></div>
          </aside>
        </div>

        <section aria-labelledby="marknaden" className="py-8">
          <div className="section-head"><h2 id="marknaden">Marknaden</h2><Link to="/guide/krypto-ordlista">Svåra ord? Se ordlistan</Link></div>
          <div className="panel grid gap-10 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-4"><MarketOverview marketData={marketData} isLoading={marketLoading && !marketError} errorMessage={marketError ? (marketErrorObj instanceof Error ? marketErrorObj.message : 'Okänt fel') : undefined} onRetry={marketError ? () => refetchMarket() : undefined} /></div>
            <div className="min-w-0 lg:col-span-8"><PriceChart /></div>
          </div>
          <div className="panel mt-6"><WinnersLosers movers={movers} isLoading={moversLoading && !moversError} /></div>
        </section>

        <section aria-labelledby="nyheter" className="py-8">
          <div className="section-head"><h2 id="nyheter">Nyheter</h2><Link to="/arkiv?tab=nyheter">Alla nyheter i arkivet</Link></div>
          <div className="panel panel-lg"><NewsSection /></div>
        </section>

        <div className="py-8"><NewsletterSignup /></div>
        <div className={`grid gap-6 py-8 ${showDonations ? 'md:grid-cols-2' : 'grid-cols-1'}`}><div className="panel min-w-0"><AffiliateLinks /></div>{showDonations && <div className="panel min-w-0"><DonationSection /></div>}</div>
      </div>
    </main><Footer /><OfflineIndicator /></div></>;
};
export default Index;
