import { Link } from 'react-router-dom';

export function GuideRecommendation({ content }: { content: string }) {
  const tax = /skatt|deklaration|skatteverket|\bK4\b/i.test(content);
  const terms = !tax && /blockkedj|staking|defi|\bnft\b|mining/i.test(content);
  const slug = tax ? 'krypto-och-skatt' : terms ? 'krypto-ordlista' : 'kopa-krypto-i-sverige-2026';
  const title = tax ? 'Krypto och skatt – vad behöver du veta?' : terms ? 'Krångliga ord? Vi förklarar dem enkelt.' : 'Ny i krypto? Börja med vår köpguide.';
  const description = tax ? 'Lär dig grunderna inför deklarationen i vår svenska skatteguide.' : terms ? 'Slå upp kryptobegrepp i vår ordlista, utan krånglig jargong.' : 'Läs om börser, Swish och hur du kommer igång i Sverige.';
  return <p className="text-[15px] leading-6 text-muted-foreground">
    <span className="font-medium text-foreground">Läs också: </span>
    <Link to={`/guide/${slug}`} className="text-link">{title}</Link> {description}
  </p>;
}
