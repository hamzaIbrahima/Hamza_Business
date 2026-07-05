import { Link } from "@tanstack/react-router";
import { Mail, Phone, MapPin } from "lucide-react";
import logo from "@/assets/Logohb.png";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-[oklch(0.20_0.06_260)] text-white/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="rounded-lg bg-white/95 p-3 inline-block">
            <img src={logo} alt="Hamza_Business" className="h-10 w-auto" />
          </div>
          <p className="mt-4 text-sm leading-relaxed text-white/65">
            Produits alimentaires et cosmétiques authentiques du Maroc, livrés au Sénégal et au Maroc.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Boutique</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/catalogue" className="hover:text-white">Tous les produits</Link></li>
            <li><Link to="/catalogue" className="hover:text-white">Alimentaire</Link></li>
            <li><Link to="/catalogue" className="hover:text-white">Cosmétique</Link></li>
            <li><Link to="/catalogue" className="hover:text-white">Épices & Huiles</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Entreprise</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/a-propos" className="hover:text-white">À propos</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
            <li><Link to="/mon-compte" className="hover:text-white">Mon compte</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>Dakar, Sénégal · Casablanca, Maroc</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-gold" />
              <span>+212 06 79 94 06 01</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-gold" />
              <span>hamza-business@gmail.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-white/55 sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Hamza_Business. Tous droits réservés.</p>
          <p>Livraison Sénégal & Maroc · Paiement sécurisé</p>
        </div>
      </div>
    </footer>
  );
}