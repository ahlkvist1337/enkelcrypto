import { NavLink } from "@/components/NavLink";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, Settings, LogOut, LayoutDashboard, Archive, CalendarDays, BookOpen, Info, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { ThemeToggle } from "@/components/ThemeToggle";

const navigation = [
  { to: "/", label: "Hem", Icon: LayoutDashboard },
  { to: "/arkiv", label: "Arkiv", Icon: Archive },
  { to: "/veckorapporter", label: "Veckorapporter", Icon: CalendarDays },
  { to: "/guider", label: "Guider", Icon: BookOpen },
  { to: "/om", label: "Om", Icon: Info },
];

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, isAdmin, signOut } = useAuth();
  const navigate = useNavigate();
  const handleSignOut = async () => { await signOut(); navigate("/"); };
  const links = <>{navigation.map(({to, label, Icon}) => <NavLink key={to} to={to} className="portal-nav-link" activeClassName="portal-nav-active" onClick={() => setMobileMenuOpen(false)}><Icon className="h-4 w-4 shrink-0" aria-hidden="true" />{label}</NavLink>)}
    {isAdmin && <NavLink to="/admin" className="portal-nav-link" activeClassName="portal-nav-active"><Settings className="h-4 w-4" />Admin</NavLink>}
    {user && <Button variant="ghost" size="sm" onClick={handleSignOut}><LogOut className="h-4 w-4" />Logga ut</Button>}</>;
  return <header className="portal-navigation">
    <div className="portal-navigation-inner">
      <NavLink to="/" className="flex shrink-0 items-center gap-2.5">
        <div className="brand-mark flex h-9 w-9 shrink-0 items-center lg:h-8 lg:w-8 justify-center rounded-xl"><span className="text-xl font-bold">₿</span></div>
        <span className="whitespace-nowrap text-lg font-bold tracking-tight lg:text-base">EnkelCrypto</span>
      </NavLink>
      <div className="hidden lg:block"><p className="mb-4 mt-12 text-[10px] font-semibold uppercase tracking-[.2em] text-muted-foreground">Utforska</p><nav aria-label="Huvudmeny" className="flex flex-col gap-1.5">{links}</nav></div>
      <nav aria-label="Huvudmeny" className="hidden md:flex lg:hidden items-center gap-1">{links}</nav>
      <div className="hidden lg:mt-auto lg:block">
        <Link to="/guider" className="mb-6 block rounded-xl border border-primary/20 bg-primary/5 p-4"><BookOpen className="mb-3 h-5 w-5 text-primary" /><p className="text-sm font-semibold">Ny inom krypto?</p><p className="mt-1 text-xs leading-5 text-muted-foreground">Börja med våra enkla guider.</p><span className="mt-3 flex items-center gap-2 text-xs font-semibold text-primary">Kom igång <ArrowUpRight className="h-3 w-3" /></span></Link>
        <div className="flex items-center justify-between border-t border-border pt-4"><span className="text-xs text-muted-foreground">Utseende</span><ThemeToggle /></div>
      </div>
      <div className="flex items-center gap-1 lg:hidden"><ThemeToggle /><Button className="md:hidden" variant="ghost" size="icon" aria-label={mobileMenuOpen ? "Stäng meny" : "Öppna meny"} aria-expanded={mobileMenuOpen} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>{mobileMenuOpen ? <X /> : <Menu />}</Button></div>
    </div>
    {mobileMenuOpen && <nav aria-label="Mobilmeny" className="grid gap-1 border-t border-border p-3 md:hidden">{links}</nav>}
  </header>;
};
