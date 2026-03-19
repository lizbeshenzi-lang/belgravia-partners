import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Properties", path: "/lands" },
  { label: "Services", path: "/activities" },
  { label: "Journal", path: "/blog" },
  { label: "Portfolio", path: "/gallery" },
  { label: "Pricing", path: "/services" },
  { label: "Contact", path: "/contact" },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container flex h-16 items-center justify-between md:h-20">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-primary">
            <span className="font-display text-lg font-bold text-primary-foreground">B</span>
          </div>
          <div className="hidden sm:block">
            <p className="font-display text-lg font-semibold leading-tight tracking-tight text-foreground">Belgravia & Partners</p>
            <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Luxury Property Advisors</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`rounded-sm px-3 py-2 font-body text-sm font-medium tracking-wide transition-colors hover:bg-muted hover:text-foreground ${
                location.pathname === link.path ? "text-foreground bg-sage" : "text-muted-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href="tel:+442071234567" className="hidden items-center gap-1.5 text-sm font-medium text-foreground md:flex">
            <Phone className="h-4 w-4" />
            +44 20 7123 4567
          </a>
          <Link to="/contact">
            <Button size="sm" className="hidden sm:inline-flex bg-primary text-primary-foreground hover:bg-primary/90 font-body font-semibold tracking-wide text-xs uppercase">
              Book Viewing
            </Button>
          </Link>
          <button
            className="lg:hidden p-2 text-foreground"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-border bg-background lg:hidden"
          >
            <nav className="container flex flex-col gap-1 py-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-sm px-4 py-3 font-body text-sm font-medium transition-colors hover:bg-muted ${
                    location.pathname === link.path ? "text-foreground bg-sage" : "text-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link to="/contact" onClick={() => setMobileOpen(false)}>
                <Button className="mt-2 w-full bg-primary text-primary-foreground font-body font-semibold uppercase tracking-wide text-xs">
                  Book a Viewing
                </Button>
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
