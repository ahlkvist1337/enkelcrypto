import { Link } from "react-router-dom";
import { Skeleton } from "@/components/ui/skeleton";
import { useNews } from "@/hooks/useNews";

const timeAgo = (iso: string) => {
  const diff = Date.now() - new Date(iso).getTime();
  const h = Math.floor(diff / 3600000);
  if (h < 1) return "Nyss";
  if (h < 24) return `För ${h} ${h === 1 ? "timme" : "timmar"} sedan`;
  const d = Math.floor(h / 24);
  return `För ${d} ${d === 1 ? "dag" : "dagar"} sedan`;
};

export const LatestNewsStrip = () => {
  const { data, isLoading } = useNews();
  const items = (data || []).slice(0, 4);

  if (!isLoading && items.length === 0) return null;

  return (
    <section aria-label="Senaste nytt">
      <div className="section-head"><h2>Senaste nytt</h2><Link to="/arkiv?tab=nyheter">Alla</Link></div>
      <ol className="divide-y divide-border">
        {isLoading
          ? [1, 2, 3].map((i) => (
              <li key={i} className="space-y-2 py-3">
                <Skeleton className="h-3 w-24" />
                <Skeleton className="h-4 w-full" />
              </li>
            ))
          : items.map((item, index) => (
              <li key={item.id} className="flex gap-3 py-3 first:pt-0">
                <span className="num w-4 shrink-0 pt-0.5 text-sm text-muted-foreground">{index + 1}</span>
                <Link to={`/nyhet/${item.slug}`} className="group min-w-0">
                  <h3 className="text-[15px] font-medium leading-snug text-foreground group-hover:underline">{item.title}</h3>
                  <span className="mt-1 block text-xs text-muted-foreground">{timeAgo(item.date)}</span>
                </Link>
              </li>
            ))}
      </ol>
    </section>
  );
};
