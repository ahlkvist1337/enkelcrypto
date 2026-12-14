import { formatSwedishDate } from "@/lib/dates";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { SEOHead } from "@/components/SEOHead";
import { NewsArchiveSection } from "@/components/NewsArchiveSection";
import { Loader2, AlertCircle } from "lucide-react";
import { useReports } from "@/hooks/useCryptoData";
import { useCallback, useEffect, useState } from "react";
import { ArchiveSearch } from "@/components/ArchiveSearch";
import { useSearchParams, Link } from "react-router-dom";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const REPORTS_PER_PAGE = 10;

const Archive = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get("tab") || "rapporter";
  
  const [offset, setOffset] = useState(0);
  const [search, setSearch] = useState("");
  const handleSearch = useCallback((term: string) => setSearch(term), []);
  useEffect(() => { setOffset(0); }, [search]);
  const { data, isLoading, error } = useReports('daily', REPORTS_PER_PAGE, offset, search);

  const reports = data?.reports || [];
  const totalCount = data?.totalCount || 0;
  const hasMore = offset + REPORTS_PER_PAGE < totalCount;

  const handleTabChange = (value: string) => {
    setSearchParams({ tab: value });
  };

  const getSeoTitle = () => {
    return activeTab === "nyheter" ? "Arkiv med tidigare kryptonyheter" : "Arkiv med dagliga kryptorapporter";
  };

  const getSeoDescription = () => {
    return activeTab === "nyheter" 
      ? "Utforska tidigare kryptonyheter från EnkelCrypto. Håll dig uppdaterad om de senaste händelserna inom Bitcoin, Ethereum och kryptomarknaden."
      : "Utforska tidigare dagliga kryptorapporter från EnkelCrypto. Få insikter om marknadsutveckling och historiska prisrörelser för Bitcoin och Ethereum.";
  };

  const handleLoadMore = () => {
    setOffset(prev => prev + REPORTS_PER_PAGE);
  };

  return (
    <>
      <SEOHead 
        title={getSeoTitle()}
        description={getSeoDescription()}
        canonical={`https://enkelcrypto.se/arkiv${activeTab !== "rapporter" ? `?tab=${activeTab}` : ""}`}
      />
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-grow">
        <div className="container mx-auto py-8">
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="space-y-2">
              <h1 className="text-3xl md:text-4xl font-bold text-foreground">
                Arkiv
              </h1>
              <p className="text-muted-foreground">
                Tidigare rapporter och nyheter om kryptomarknaden
              </p>
            </div>

            <ArchiveSearch onSearch={handleSearch} />

            <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
              <TabsList className="mb-2 h-auto w-full justify-start gap-6 rounded-none border-b border-border bg-transparent p-0">
                <TabsTrigger value="rapporter" className="rounded-none bg-transparent px-0 pb-2.5 text-[15px] shadow-none data-[state=active]:bg-transparent data-[state=active]:text-foreground data-[state=active]:shadow-[inset_0_-2px_0_hsl(var(--foreground))]">Rapporter</TabsTrigger>
                <TabsTrigger value="nyheter" className="rounded-none bg-transparent px-0 pb-2.5 text-[15px] shadow-none data-[state=active]:bg-transparent data-[state=active]:text-foreground data-[state=active]:shadow-[inset_0_-2px_0_hsl(var(--foreground))]">Nyheter</TabsTrigger>
              </TabsList>
              
              <TabsContent value="rapporter" className="panel mt-4 py-2 md:px-7">
                {error && (
                  <Alert variant="destructive" className="mb-6">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                      {error instanceof Error && error.message === 'Request timeout'
                        ? 'Anslutningen tog för lång tid. Kontrollera din internetanslutning och försök igen.'
                        : 'Det gick inte att ladda rapporter. Vänligen försök igen om en stund.'}
                    </AlertDescription>
                  </Alert>
                )}

                {isLoading ? (
                  <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                      <Card key={i} className="rounded-none border-0 border-b border-border bg-transparent px-0 py-6 shadow-none">
                        <div className="space-y-3">
                          <div className="flex items-center space-x-2">
                            <Skeleton className="h-6 w-32" />
                            <Skeleton className="h-4 w-40" />
                          </div>
                          <Skeleton className="h-6 w-3/4" />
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
                      <>
                        {search && (
                          <p className="text-sm text-muted-foreground">
                            Hittade {totalCount} {totalCount === 1 ? "rapport" : "rapporter"} för "{search}"
                          </p>
                        )}
                        {reports.map((report) => (
                      <Link key={report.id} to={`/rapport/${report.type}/${report.date}`}>
                        <Card className="rounded-none border-0 border-b border-border bg-transparent px-0 py-6 shadow-none group">
                            <div className="space-y-3">
                              <div className="flex items-center space-x-2">
                                <Badge variant="outline" className="rounded-none border-0 bg-transparent p-0 text-[13px] font-semibold text-primary">
                                  Daglig rapport
                                </Badge>
                                <span className="text-sm text-muted-foreground">
                                  {formatSwedishDate(report.date)}
                                </span>
                              </div>
                              <h2 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                                {report.title}
                              </h2>
                              <p className="text-muted-foreground leading-relaxed line-clamp-3">
                                {report.content}
                              </p>
                              <span className="text-sm text-primary font-medium inline-flex items-center gap-1">
                                Läs rapporten
                              </span>
                            </div>
                          </Card>
                      </Link>
                        ))}
                        
                        {hasMore && (
                          <div className="flex flex-col items-center gap-2 py-6">
                            <Button
                              onClick={handleLoadMore}
                              disabled={isLoading}
                              variant="outline"
                              size="lg"
                            >
                              {isLoading ? (
                                <>
                                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                  Laddar...
                                </>
                              ) : (
                                `Ladda fler (${totalCount - offset - REPORTS_PER_PAGE} kvar)`
                              )}
                            </Button>
                          </div>
                        )}
                      </>
                    ) : (
                      <p className="text-muted-foreground text-center py-12">
                        {search ? `Inga rapporter matchade "${search}". Prova ett annat sökord.` : "Inga rapporter tillgängliga ännu."}
                      </p>
                    )}
                  </div>
                )}
              </TabsContent>
              
              <TabsContent value="nyheter" className="panel mt-4 py-2 md:px-7">
                <NewsArchiveSection search={search} />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>
      <Footer />
    </div>
    </>
  );
};

export default Archive;
