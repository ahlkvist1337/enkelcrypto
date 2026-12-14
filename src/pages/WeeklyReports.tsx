import { ReadingTime, ReportQuickRead, ReportBody } from "@/components/ReportReading";
import { GuideRecommendation } from "@/components/GuideRecommendation";
import { NewsletterSignup } from "@/components/NewsletterSignup";
import { formatSwedishDate, formatWeekRange } from "@/lib/dates";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ShareButtons } from "@/components/ShareButtons";
import { SEOHead } from "@/components/SEOHead";
import { Loader2, AlertCircle } from "lucide-react";
import { useReports } from "@/hooks/useCryptoData";
import { Alert, AlertDescription } from "@/components/ui/alert";

const WeeklyReports = () => {
  const { data, isLoading, error } = useReports('weekly');
  
  const reports = data?.reports || [];

  return (
    <>
      <SEOHead 
        title="Veckorapporter"
        description="Djupare analyser och sammanfattningar av veckans kryptohändelser. Få en helhetsbild av marknadstrender och viktiga händelser på kryptomarknaden."
        canonical="https://enkelcrypto.se/veckorapporter"
      />
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-grow">
        <div className="container mx-auto py-8">
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="space-y-2">
              <h1 className="text-3xl md:text-4xl font-bold text-foreground">
                Veckorapporter
              </h1>
              <p className="text-muted-foreground">
                Djupare analyser och sammanfattningar av veckans händelser på kryptomarknaden
              </p>
            </div>

            <NewsletterSignup />

            {error && (
              <Alert variant="destructive" className="mb-6">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  {error instanceof Error && error.message === 'Request timeout'
                    ? 'Anslutningen tog för lång tid. Kontrollera din internetanslutning och försök igen.'
                    : 'Det gick inte att ladda veckorapporter. Vänligen försök igen om en stund.'}
                </AlertDescription>
              </Alert>
            )}

            {isLoading ? (
              <div className="space-y-4">
                {[1, 2].map((i) => (
                  <Card key={i} className="rounded-none border-0 border-b border-border bg-transparent px-0 py-6 shadow-none">
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <Skeleton className="h-6 w-32" />
                        <Skeleton className="h-4 w-40" />
                      </div>
                      <Skeleton className="h-8 w-3/4" />
                      <div className="space-y-2">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-5/6" />
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {reports && reports.length > 0 ? (
                  reports.map((report) => (
                    <Card key={report.id} className="rounded-none border-0 border-b border-border bg-transparent px-0 py-6 shadow-none group">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between flex-wrap gap-4">
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge variant="outline" className="rounded-none border-0 bg-transparent p-0 text-[13px] font-semibold text-primary">
                              Veckorapport
                            </Badge>
                            <span className="text-sm text-muted-foreground">
                              {formatWeekRange(report.date)}
                            </span>
                            <ReadingTime content={report.content} />
                          </div>
                          <ShareButtons title={report.title} url={`https://enkelcrypto.se/rapport/weekly/${report.date}`} />
                        </div>
                        <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                          {report.title}
                        </h2>
                        <ReportQuickRead content={report.content} />
                        <ReportBody content={report.content} />
                        <GuideRecommendation content={report.title + " " + report.content} />
                      </div>
                    </Card>
                  ))
                ) : (
                  <Card className="rounded-none border-0 border-y border-border bg-transparent px-0 py-10 shadow-none">
                    <div className="text-center space-y-2">
                      <p className="text-muted-foreground">
                        Inga veckorapporter tillgängliga ännu.
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Veckorapporter genereras automatiskt varje söndag kl 18:00.
                      </p>
                    </div>
                  </Card>
                )}
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
    </>
  );
};

export default WeeklyReports;
