import { NavLink } from "@/components/NavLink";
import { Button } from "@/components/ui/button";
import { Menu, Settings, LogOut } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { ThemeToggle } from "@/components/ThemeToggle";

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, isAdmin, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/85">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <NavLink to="/" className="flex items-center space-x-2">
            <div className="h-8 w-8 rounded-lg brand-mark flex items-center justify-center">
              <span className="font-bold text-lg">₿</span>
            </div>
            <span className="text-xl font-bold text-foreground">EnkelCrypto</span>
          </NavLink>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            <NavLink
              to="/"
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-primary"
              activeClassName="bg-accent text-primary"
            >
              Hem
            </NavLink>
            <NavLink
              to="/arkiv"
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-primary"
              activeClassName="bg-accent text-primary"
            >
              Arkiv
            </NavLink>
            <NavLink
              to="/veckorapporter"
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-primary"
              activeClassName="bg-accent text-primary"
            >
              Veckorapporter
            </NavLink>
            <NavLink
              to="/guider"
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-primary"
              activeClassName="bg-accent text-primary"
            >
              Guider
            </NavLink>
            <NavLink
              to="/om"
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-primary"
              activeClassName="bg-accent text-primary"
            >
              Om
            </NavLink>
            {isAdmin && (
              <NavLink
                to="/admin"
                className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-primary flex items-center gap-1"
                activeClassName="bg-accent text-primary"
              >
                <Settings className="h-4 w-4" />
                Admin
              </NavLink>
            )}
            <ThemeToggle />
            {user ? (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleSignOut}
                className="flex items-center gap-2"
              >
                <LogOut className="h-4 w-4" />
                Logga ut
              </Button>
            ) : null}
          </nav>

          {/* Mobile Menu Button & Theme Toggle */}
          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu className="h-6 w-6" />
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden pb-4 space-y-2">
            <NavLink
              to="/"
              className="block py-2 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-primary"
              activeClassName="bg-accent text-primary"
              onClick={() => setMobileMenuOpen(false)}
            >
              Hem
            </NavLink>
            <NavLink
              to="/arkiv"
              className="block py-2 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-primary"
              activeClassName="bg-accent text-primary"
              onClick={() => setMobileMenuOpen(false)}
            >
              Arkiv
            </NavLink>
            <NavLink
              to="/veckorapporter"
              className="block py-2 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-primary"
              activeClassName="bg-accent text-primary"
              onClick={() => setMobileMenuOpen(false)}
            >
              Veckorapporter
            </NavLink>
            <NavLink
              to="/guider"
              className="block py-2 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-primary"
              activeClassName="bg-accent text-primary"
              onClick={() => setMobileMenuOpen(false)}
            >
              Guider
            </NavLink>
            <NavLink
              to="/om"
              className="block py-2 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-primary"
              activeClassName="bg-accent text-primary"
              onClick={() => setMobileMenuOpen(false)}
            >
              Om
            </NavLink>
            {isAdmin && (
              <NavLink
                to="/admin"
                className="block py-2 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-primary flex items-center gap-1"
                activeClassName="bg-accent text-primary"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Settings className="h-4 w-4" />
                Admin
              </NavLink>
            )}
            {user ? (
              <button
                onClick={() => {
                  handleSignOut();
                  setMobileMenuOpen(false);
                }}
                className="block w-full text-left py-2 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-primary flex items-center gap-1"
              >
                <LogOut className="h-4 w-4" />
                Logga ut
              </button>
            ) : null}
          </nav>
        )}
      </div>
    </header>
  );
};
