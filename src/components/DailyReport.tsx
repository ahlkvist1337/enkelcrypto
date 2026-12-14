import { formatSwedishDate } from "@/lib/dates";
import { Card } from "@/components/ui/card";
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
      <Card className="report-feature p-0">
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
      <Card className="report-feature p-0">
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <span className="text-[13px] font-semibold text-primary">Dagens rapport</span>
            <span className="text-sm text-muted-foreground">{today}</span>
          </div>
          
          <h2 className="editorial-heading text-[28px] leading-tight text-foreground md:text-[40px]">
            Dagens rapport är inte klar än
          </h2>
          
          <p className="text-lg text-muted-foreground leading-relaxed">
            Rapporten publiceras varje morgon. Titta in igen om en stund.
          </p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="report-feature p-0">
      <article className="space-y-5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px]">
          <span className="font-semibold text-primary">Dagens rapport</span>
          <span className="text-muted-foreground">{formatSwedishDate(report.date)}</span>
          <span className="text-muted-foreground" aria-hidden="true">·</span>
          <ReadingTime content={report.content} />
        </div>

        <h2 className="editorial-heading text-[28px] leading-[1.12] text-foreground md:text-[40px]">
          {report.title}
        </h2>

        <ReportQuickRead content={report.content} />
        <ReportBody content={report.content} />
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
          <ShareButtons title={report.title} url={`https://enkelcrypto.se/rapport/daily/${report.date}`} />
        </div>
        <GuideRecommendation content={report.title + " " + report.content} />
      </article>
    </Card>
  );
};
