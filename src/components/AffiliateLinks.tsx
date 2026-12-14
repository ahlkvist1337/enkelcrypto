import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { ExternalLink } from "lucide-react";

interface AffiliateLink {
  id: string;
  name: string;
  url: string;
  description: string | null;
}

export const AffiliateLinks = () => {
  const { data: links } = useQuery({
    queryKey: ['affiliate-links'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('affiliate_links')
        .select('*')
        .eq('active', true)
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data as AffiliateLink[];
    },
  });

  if (!links || links.length === 0) return null;

  return (
    <section aria-labelledby="borser-title">
      <div className="section-head"><h2 id="borser-title">Börser vi rekommenderar</h2></div>
      <p className="text-sm leading-6 text-muted-foreground">
        Binance lämnade Sverige den 1 juli 2026 och tar inte längre emot svenska kunder. Börserna nedan har MiCA-licens och är tillåtna i Sverige och EU.
      </p>
      <ul className="mt-4 divide-y divide-border border-y border-border">
        {links.map((link) => (
          <li key={link.id}>
            <a href={link.url} target="_blank" rel="noopener noreferrer" className="group flex items-baseline justify-between gap-4 py-3.5">
              <span className="min-w-0">
                <span className="font-medium text-foreground group-hover:underline">{link.name}</span>
                {link.description && <span className="mt-0.5 block text-sm text-muted-foreground">{link.description}</span>}
              </span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-muted-foreground">
        Länkarna är affiliate-länkar. EnkelCrypto kan få ersättning om du registrerar dig.
      </p>
    </section>
  );
};
