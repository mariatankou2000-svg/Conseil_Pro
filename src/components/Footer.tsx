import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="container-narrow mx-auto section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                <span className="font-heading text-primary-foreground font-bold text-lg">C</span>
              </div>
              <span className="font-heading font-bold text-lg">ConseilPro</span>
            </div>
            <p className="text-navy-foreground/70 text-sm font-body leading-relaxed">
              Votre partenaire stratégique en management, comptabilité et contrôle de gestion.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm font-body text-navy-foreground/70">
              <li><Link to="/services" className="hover:text-navy-foreground transition-colors">Comptabilité</Link></li>
              <li><Link to="/services" className="hover:text-navy-foreground transition-colors">Contrôle de gestion</Link></li>
              <li><Link to="/services" className="hover:text-navy-foreground transition-colors">Conseil fiscal</Link></li>
              <li><Link to="/services" className="hover:text-navy-foreground transition-colors">Placement de personnel</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold mb-4">Liens utiles</h4>
            <ul className="space-y-2 text-sm font-body text-navy-foreground/70">
              <li><Link to="/a-propos" className="hover:text-navy-foreground transition-colors">À propos</Link></li>
              <li><Link to="/formations" className="hover:text-navy-foreground transition-colors">Formations</Link></li>
              <li><Link to="/coworking" className="hover:text-navy-foreground transition-colors">Coworking</Link></li>
              <li><Link to="/blog" className="hover:text-navy-foreground transition-colors">Blog</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm font-body text-navy-foreground/70">
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 shrink-0" />
                <span>123 Avenue des Affaires, Kinshasa</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 shrink-0" />
                <span>+243 000 000 000</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 shrink-0" />
                <span>contact@conseilpro.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-navy-foreground/10 text-center text-sm text-navy-foreground/50 font-body">
          © {new Date().getFullYear()} ConseilPro. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
