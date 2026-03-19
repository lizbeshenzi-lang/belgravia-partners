import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="bg-primary text-primary-foreground">
    <div className="container py-16">
      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-accent">
              <span className="font-display text-lg font-bold text-accent-foreground">B</span>
            </div>
            <p className="font-display text-lg font-semibold tracking-tight">Belgravia & Partners</p>
          </div>
          <p className="text-sm opacity-70 leading-relaxed">
            London's premier luxury property advisors. Curating exceptional residences across Mayfair, Chelsea, Knightsbridge, and beyond since 2008.
          </p>
        </div>
        <div>
          <h4 className="font-body font-semibold mb-4 text-xs uppercase tracking-[0.2em] opacity-60">Navigation</h4>
          <div className="flex flex-col gap-2">
            {[
              { label: "About", path: "/about" },
              { label: "Properties", path: "/lands" },
              { label: "Services", path: "/activities" },
              { label: "Journal", path: "/blog" },
              { label: "Contact", path: "/contact" },
            ].map((link) => (
              <Link key={link.path} to={link.path} className="text-sm opacity-70 hover:opacity-100 hover:text-accent transition-colors">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-body font-semibold mb-4 text-xs uppercase tracking-[0.2em] opacity-60">Specialities</h4>
          <div className="flex flex-col gap-2 text-sm opacity-70">
            <span>Mayfair Townhouses</span>
            <span>Chelsea Residences</span>
            <span>Knightsbridge Penthouses</span>
            <span>Country Estates</span>
            <span>New Developments</span>
            <span>Investment Properties</span>
          </div>
        </div>
        <div>
          <h4 className="font-body font-semibold mb-4 text-xs uppercase tracking-[0.2em] opacity-60">Contact</h4>
          <div className="flex flex-col gap-3 text-sm">
            <a href="tel:+442071234567" className="flex items-center gap-2 opacity-70 hover:opacity-100 hover:text-accent transition-colors">
              <Phone className="h-4 w-4" /> +44 20 7123 4567
            </a>
            <a href="mailto:enquiries@belgraviapartners.com" className="flex items-center gap-2 opacity-70 hover:opacity-100 hover:text-accent transition-colors">
              <Mail className="h-4 w-4" /> enquiries@belgraviapartners.com
            </a>
            <span className="flex items-center gap-2 opacity-70">
              <MapPin className="h-4 w-4 shrink-0" /> 14 Eaton Square, Belgravia, London SW1W 9DH
            </span>
          </div>
        </div>
      </div>
      <div className="mt-12 border-t border-primary-foreground/15 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-xs opacity-50">© 2025 Belgravia & Partners Ltd. All rights reserved. Registered in England & Wales.</p>
        <p className="text-xs opacity-50 italic font-display">"Where Distinction Meets Home"</p>
      </div>
    </div>
  </footer>
);

export default Footer;
