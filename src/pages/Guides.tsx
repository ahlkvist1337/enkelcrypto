import { Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SEOHead } from "@/components/SEOHead";
import { Card } from "@/components/ui/card";
import { ArrowRight, BookOpen, Coins, Scale } from "lucide-react";
import { guides } from "@/data/guides";

const Guides = () => (
  <>
    <SEOHead
      title="Guider om krypto"
      description="Enkla guider på svenska: köpa krypto i Sverige, krypto och skatt, och en ordlista för nybörjare."
      canonical="https://enkelcrypto.se/guider"
    />
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-12 md:py-16">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="space-y-4 border-b border-primary/30 pb-8">
            <h1 className="text-4xl md:text-5xl text-foreground">Guider</h1>
            <p className="text-muted-foreground">Allt du behöver veta för att komma igång med krypto – på enkel svenska.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {guides.map((g) => (
              <Link key={g.slug} to={`/guide/${g.slug}`}>
                <Card className="p-6 md:p-8 h-full border-t-4 border-t-primary/60 hover:border-primary/40 transition-colors group">
                  <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    {g.slug.includes("skatt") ? <Scale className="h-5 w-5" /> : g.slug.includes("ordlista") ? <BookOpen className="h-5 w-5" /> : <Coins className="h-5 w-5" />}
                  </div>
                  <h2 className="text-lg md:text-xl font-semibold text-foreground group-hover:text-primary transition-colors">{g.title}</h2>
                  <p className="text-muted-foreground mt-2">{g.description}</p>
                  <span className="text-sm text-primary font-medium inline-flex items-center gap-1 mt-3">
                    Läs guiden <ArrowRight className="w-3 h-3" />
                  </span>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  </>
);

export default Guides;
