import { Button } from "@/components/ui/button";
import { Menu, Search, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useDevice } from "./DeviceProvider";

export function Navbar() {
  const { isMobile } = useDevice();
  const [menuOpen, setMenuOpen] = useState(false);

  if (isMobile) {
    return (
      <header className="fixed top-0 left-0 right-0 z-50 bg-card border-b border-border">
        <div className="flex items-center justify-between h-14 px-4">
          <Link to="/" className="font-display text-xl tracking-wider">
            <span className="text-foreground">TREK</span>
            <span className="text-primary">POLE</span>
          </Link>
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="p-2 text-foreground"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              type="button"
              className="p-2 text-foreground"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
            >
              {menuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav className="bg-card border-t border-border px-4 py-6 space-y-4">
            <NavLink
              to="/treks"
              className="block text-lg font-display tracking-wide"
              onClick={() => setMenuOpen(false)}
            >
              TREKS
            </NavLink>
            <NavLink
              to="/tours"
              className="block text-lg font-display tracking-wide"
              onClick={() => setMenuOpen(false)}
            >
              TOURS & YATRAS
            </NavLink>
            <NavLink
              to="/packages"
              className="block text-lg font-display tracking-wide"
              onClick={() => setMenuOpen(false)}
            >
              PACKAGES
            </NavLink>
            <NavLink
              to="/about"
              className="block text-lg font-display tracking-wide"
              onClick={() => setMenuOpen(false)}
            >
              ABOUT
            </NavLink>
            <NavLink
              to="/blog"
              className="block text-lg font-display tracking-wide"
              onClick={() => setMenuOpen(false)}
            >
              BLOG
            </NavLink>
            <NavLink
              to="/contact"
              className="block text-lg font-display tracking-wide"
              onClick={() => setMenuOpen(false)}
            >
              CONTACT
            </NavLink>
            <Button className="w-full mt-4" asChild>
              <Link to="/book/kedarkantha">BOOK NOW</Link>
            </Button>
          </nav>
        )}
      </header>
    );
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="font-display text-3xl tracking-wider">
            <span className="text-foreground">TREK</span>
            <span className="text-primary">POLE</span>
          </Link>

          <nav className="flex items-center gap-12">
            <NavLink
              to="/treks"
              className="font-display text-xl tracking-[4px] text-foreground hover:text-primary transition-colors"
            >
              TREKS
            </NavLink>
            <NavLink
              to="/tours"
              className="font-display text-xl tracking-[4px] text-foreground hover:text-primary transition-colors"
            >
              TOURS & YATRAS
            </NavLink>
            <NavLink
              to="/about"
              className="font-display text-xl tracking-[4px] text-foreground hover:text-primary transition-colors"
            >
              MORE
            </NavLink>
          </nav>

          <div className="flex items-center gap-4">
            <button
              type="button"
              className="p-2 text-foreground hover:text-primary transition-colors"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>
            <Button className="font-display text-sm tracking-wider" asChild>
              <Link to="/book/kedarkantha">BOOK NOW</Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
