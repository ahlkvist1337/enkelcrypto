import { Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SEOHead } from "@/components/SEOHead";
import { guides } from "@/data/guides";

const Guides = () => (
  <>
    <SEOHead
      title="Kryptoguider om köp, skatt och vanliga ord"
      description="Enkla guider på svenska: köpa krypto i Sverige, krypto och skatt, och en ordlista för nybörjare."
      canonical="https://enkelcrypto.se/guider"
    />
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto py-12 md:py-16">
        <div className="mx-auto max-w-4xl">
          <div className="border-b border-border pb-8">
            <h1 className="text-[34px] font-semibold tracking-[-0.025em] text-foreground md:text-[44px]">Guider</h1>
            <p className="mt-3 max-w-2xl text-[17px] leading-7 text-muted-foreground">Tre texter vi tycker att alla bör läsa innan de köper sin första kryptovaluta. Skrivna på enkel svenska och uppdaterade efter svenska regler.</p>
          </div>
          <ol className="panel divide-y divide-border py-0 md:px-8">
            {guides.map((g, index) => (
              <li key={g.slug}>
                <Link to={`/guide/${g.slug}`} className="group grid gap-2 py-7 md:grid-cols-[64px_1fr]">
                  <span className="num text-sm text-muted-foreground">0{index + 1}</span>
                  <span>
                    <h2 className="text-xl font-semibold leading-snug tracking-[-0.015em] text-foreground group-hover:underline md:text-2xl">{g.title}</h2>
                    <p className="mt-2 max-w-2xl text-[15px] leading-6 text-muted-foreground">{g.description}</p>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </main>
      <Footer />
    </div>
  </>
);

export default Guides;
