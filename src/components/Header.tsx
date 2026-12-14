import { NavLink } from "@/components/NavLink";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { ThemeToggle } from "@/components/ThemeToggle";

const navigation = [
  { to: "/", label: "Startsidan" },
  { to: "/arkiv", label: "Arkiv" },
  { to: "/veckorapporter", label: "Veckorapporter" },
  { to: "/guider", label: "Guider" },
  { to: "/om", label: "Om oss" },
];

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, isAdmin, signOut } = useAuth();
  const navigate = useNavigate();
  const handleSignOut = async () => { await signOut(); navigate("/"); };
  const today = new Date().toLocaleDateString("sv-SE", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const close = () => setMobileMenuOpen(false);
  const links = <>
    {navigation.map(({ to, label }) => <NavLink key={to} to={to} end={to === "/"} className="nav-link" activeClassName="nav-active" onClick={close}>{label}</NavLink>)}
    {isAdmin && <NavLink to="/admin" className="nav-link" activeClassName="nav-active" onClick={close}>Admin</NavLink>}
    {user && <button type="button" className="nav-link text-left" onClick={handleSignOut}>Logga ut</button>}
  </>;
  return <header className="tech-band border-b border-border">
    <div className="paper">
      <div className="flex items-center justify-between gap-4 border-b border-border py-2 text-xs text-muted-foreground">
        <span className="first-letter:uppercase">{today}</span>
        <span className="hidden sm:inline">Om kryptomarknaden, på svenska som går att förstå</span>
      </div>
      <div className="flex items-center justify-between gap-6 py-5 md:py-6">
        <NavLink to="/" className="flex shrink-0 items-center gap-3" aria-label="EnkelCrypto, till startsidan">
          <div className="brand-mark flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px]"><span className="relative text-[22px] font-bold leading-none">₿</span></div>
          <span className="flex flex-col leading-none"><span className="whitespace-nowrap text-[26px] font-semibold tracking-[-0.035em] md:text-[30px]">Enkel<span className="text-primary">Crypto</span></span><span className="num mt-1.5 hidden text-[10.5px] uppercase tracking-[0.18em] text-muted-foreground sm:block">Kryptomarknaden på svenska</span></span>
        </NavLink>
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <Button className="md:hidden" variant="ghost" size="icon" aria-label={mobileMenuOpen ? "Stäng meny" : "Öppna meny"} aria-expanded={mobileMenuOpen} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>{mobileMenuOpen ? <X /> : <Menu />}</Button>
        </div>
      </div>
      <nav aria-label="Huvudmeny" className="hidden items-center gap-7 border-t border-border md:flex">{links}</nav>
      {mobileMenuOpen && <nav aria-label="Mobilmeny" className="mt-3 flex flex-col border-t border-border md:hidden">{links}</nav>}
    </div>
  </header>;
};
