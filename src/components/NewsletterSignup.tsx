import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

export const NewsletterSignup = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const { toast } = useToast();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = email.trim().toLowerCase();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(clean) || clean.length > 255) {
      toast({ title: "Ogiltig e-postadress", variant: "destructive" });
      return;
    }
    setLoading(true);
    const { error } = await supabase.from("newsletter_subscribers").insert({ email: clean });
    setLoading(false);
    if (error && error.code !== "23505") {
      toast({ title: "Något gick fel", description: "Försök igen om en stund.", variant: "destructive" });
      return;
    }
    setDone(true);
  };

  return (
    <section aria-labelledby="newsletter-title" className="panel panel-lg grid gap-6 border-t-2 border-t-primary md:grid-cols-12 md:items-center">
      <div className="md:col-span-7">
        <h2 id="newsletter-title" className="text-2xl font-semibold tracking-[-0.02em] text-foreground">Veckorapporten, varje söndag</h2>
        <p className="mt-2 max-w-xl text-[15px] leading-6 text-muted-foreground">
          Veckans viktigaste kryptohändelser i ett mejl, skrivet på enkel svenska. Gratis, och du kan avsluta när du vill.
        </p>
      </div>
      <div className="md:col-span-5">
        {done ? (
          <p className="flex items-center gap-2 font-medium text-foreground">
            <Check className="h-5 w-5 text-success" /> Tack! Du är nu prenumerant.
          </p>
        ) : (
          <form onSubmit={submit} className="flex flex-col gap-2 sm:flex-row">
            <Input
              type="email"
              required
              placeholder="din@epost.se"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-label="E-postadress"
              className="h-11"
            />
            <Button type="submit" disabled={loading} className="h-11 bg-foreground text-background hover:bg-foreground/90">
              {loading ? "Skickar..." : "Prenumerera"}
            </Button>
          </form>
        )}
      </div>
    </section>
  );
};
