import { ArrowUpRight, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

export function GuideRecommendation({ content }: { content: string }) {
  const tax = /skatt|deklaration|skatteverket|\bK4\b/i.test(content);
  const terms = !tax && /blockkedj|staking|defi|\bnft\b|mining/i.test(content);
  const slug = tax ? 'krypto-och-skatt' : terms ? 'krypto-ordlista' : 'kopa-krypto-i-sverige-2026';
  const title = tax ? 'Krypto och skatt – vad behöver du veta?' : terms ? 'Krångliga ord? Vi förklarar dem enkelt.' : 'Ny i krypto? Börja med vår köpguide.';
  const description = tax ? 'Lär dig grunderna inför deklarationen i vår svenska skatteguide.' : terms ? 'Slå upp kryptobegrepp i vår ordlista, utan krånglig jargong.' : 'Läs om börser, Swish och hur du kommer igång i Sverige.';
  return <Link to={`/guide/${slug}`} className="group flex items-start gap-4 rounded-xl border border-border bg-muted/40 p-5 transition-colors hover:border-primary/40 hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
    <span className="rounded-lg bg-primary/10 p-2.5 text-primary"><BookOpen className="h-5 w-5" aria-hidden="true" /></span>
    <span className="min-w-0 flex-1"><span className="mb-1 block text-xs font-medium uppercase tracking-wider text-muted-foreground">Förstå mer</span><span className="block font-semibold text-foreground">{title}</span><span className="mt-1 block text-sm leading-6 text-muted-foreground">{description}</span></span>
    <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
  </Link>;
}
