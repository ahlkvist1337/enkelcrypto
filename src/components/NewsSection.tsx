import { Skeleton } from "@/components/ui/skeleton";
import { useNews } from "@/hooks/useNews";
import { Link } from "react-router-dom";

const getTimeAgo = (dateString: string) => {
  const hoursAgo = Math.floor((Date.now() - new Date(dateString).getTime()) / 3600000);
  if (!Number.isFinite(hoursAgo)) return "Nyligen";
  if (hoursAgo < 1) return "Nyss";
  if (hoursAgo < 24) return `${hoursAgo} ${hoursAgo === 1 ? "timme" : "timmar"} sedan`;
  const daysAgo = Math.floor(hoursAgo / 24);
  return daysAgo === 1 ? "1 dag sedan" : `${daysAgo} dagar sedan`;
};

export const NewsSection = () => {
  const { data: news, isLoading } = useNews();

  if (isLoading) {
    return (
      <div className="grid gap-8 md:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="space-y-2">
            <Skeleton className="h-3 w-24" />
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-16 w-full" />
          </div>
        ))}
      </div>
    );
  }

  if (!news || news.length === 0) {
    return <p className="text-muted-foreground">Inga nyheter just nu. Nya artiklar kommer flera gånger om dagen.</p>;
  }

  const [first, ...rest] = news;

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <Link to={`/nyhet/${first.slug}`} className="group block lg:col-span-5">
        {first.image_url && (
          <img src={first.image_url} alt="" className="mb-4 aspect-[16/10] w-full rounded-sm object-cover" />
        )}
        <p className="text-xs text-muted-foreground">{getTimeAgo(first.created_at)}</p>
        <h3 className="mt-1.5 text-2xl font-semibold leading-tight tracking-[-0.02em] text-foreground group-hover:underline">{first.title}</h3>
        <p className="mt-2 text-[15px] leading-6 text-muted-foreground line-clamp-4">{first.summary}</p>
      </Link>
      <ul className="divide-y divide-border [&>li:first-child>a]:pt-0 lg:col-span-7 lg:border-l lg:border-border lg:pl-8">
        {rest.map((item) => (
          <li key={item.id}>
            <Link to={`/nyhet/${item.slug}`} className="group flex gap-5 py-4">
              <div className="min-w-0 flex-1">
                <p className="text-xs text-muted-foreground">{getTimeAgo(item.created_at)}</p>
                <h3 className="mt-1 text-[17px] font-semibold leading-snug text-foreground group-hover:underline">{item.title}</h3>
                <p className="mt-1 text-sm leading-6 text-muted-foreground line-clamp-2">{item.summary}</p>
              </div>
              {item.image_url && <img src={item.image_url} alt="" className="hidden h-20 w-28 shrink-0 rounded-sm object-cover sm:block" />}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};
