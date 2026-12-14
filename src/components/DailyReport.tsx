import { formatSwedishDate } from "@/lib/dates";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ShareButtons } from "@/components/ShareButtons";
import { Report } from "@/hooks/useCryptoData";
import { ReadingTime, ReportQuickRead, ReportBody } from "@/components/ReportReading";
import { GuideRecommendation } from "@/components/GuideRecommendation";

interface DailyReportProps {
  report?: Report;
  isLoading?: boolean;
}

export const DailyReport = ({ report, isLoading }: DailyReportProps) => {
  const today = new Date().toLocaleDateString("sv-SE", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  if (isLoading) {
    return (
      <Card className="p-5 md:p-6 border-t-2 border-t-primary/60">
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <Skeleton className="h-6 w-24" />
            <Skeleton className="h-4 w-32" />
          </div>
          <Skeleton className="h-10 w-3/4" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </div>
        </div>
      </Card>
    );
  }

  if (!report) {
    return (
      <Card className="p-5 md:p-6 border-t-2 border-t-primary/60">
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className="bg-muted text-muted-foreground border-border">
              Ingen rapport
            </Badge>
            <span className="text-sm text-muted-foreground">{today}</span>
          </div>
          
          <h2 className="editorial-heading text-2xl md:text-3xl font-semibold text-foreground">
            Dagens Kryptorapport
          </h2>
          
          <p className="text-lg text-muted-foreground leading-relaxed">
            Ingen rapport tillgänglig för idag. Rapporten genereras automatiskt varje dag.
          </p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-5 md:p-6 border-t-2 border-t-primary/60">
      <div className="space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
              Ny rapport
            </Badge>
            <span className="text-sm text-muted-foreground">
              {formatSwedishDate(report.date)}
            </span>
            <ReadingTime content={report.content} />
          </div>
          <ShareButtons title={report.title} url={`https://enkelcrypto.se/rapport/daily/${report.date}`} />
        </div>
        
        <h2 className="editorial-heading text-2xl md:text-3xl font-semibold text-foreground">
          {report.title}
        </h2>

        <ReportQuickRead content={report.content} />
        <ReportBody content={report.content} />
        <GuideRecommendation content={report.title + " " + report.content} />
      </div>
    </Card>
  );
};
