import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function GuideRecommendation({ content }: { content: string }) {
  const tax = /skatt|deklaration|skatteverket|\bK4\b/i.test(content);
  const terms = !tax && /blockkedj|staking|defi|\bnft\b|mining/i.test(content);
  const slug = tax ? 'krypto-och-skatt' : terms ? 'krypto-ordlista' : 'kopa-krypto-i-sverige-2026';
  const title = tax ? 'Krypto och skatt – vad behöver du veta?' : terms ? 'Krångliga ord? Vi förklarar dem enkelt.' : 'Ny i krypto? Börja med vår köpguide.';
  const description = tax ? 'Lär dig grunderna inför deklarationen i vår svenska skatteguide.' : terms ? 'Slå upp kryptobegrepp i vår ordlista, utan krånglig jargong.' : 'Läs om börser, Swish och hur du kommer igång i Sverige.';
  return <Link to={`/guide/${slug}`} className="group flex items-start gap-3 border-t border-border py-4 transition-colors hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
    <span className="min-w-0 flex-1"><span className="mb-1 block text-xs font-medium uppercase tracking-wider text-muted-foreground">Förstå mer</span><span className="block text-sm font-semibold text-foreground group-hover:underline underline-offset-4">{title}</span><span className="mt-1 block text-sm leading-6 text-muted-foreground">{description}</span></span>
    <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
  </Link>;
}
