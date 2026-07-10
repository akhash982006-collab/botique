import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[color:var(--color-ink)] text-[color:var(--color-ivory)]/80 pt-24 pb-10 mt-24">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="text-center mb-16">
          <div className="ornament-divider mb-6">
            <div className="gold-rule" />
            <span className="text-[color:var(--color-gold)] text-lg">✦</span>
            <div className="gold-rule" />
          </div>
          <h3 className="font-display text-4xl md:text-5xl text-[color:var(--color-ivory)]">Maison Noir</h3>
          <p className="eyebrow mt-3 text-[color:var(--color-gold)]">Couture · Heritage · Craft</p>
        </div>

        <div className="grid md:grid-cols-4 gap-12 pb-16 border-b border-[color:var(--color-ivory)]/10">
          <div>
            <h4 className="eyebrow text-[color:var(--color-gold)] mb-5">Maison</h4>
            <ul className="space-y-3 text-sm font-light">
              <li><Link to="/about" className="hover:text-[color:var(--color-gold)]">Our Heritage</Link></li>
              <li><Link to="/about" className="hover:text-[color:var(--color-gold)]">Craftsmanship</Link></li>
              <li><Link to="/about" className="hover:text-[color:var(--color-gold)]">Artisan Community</Link></li>
              <li><Link to="/about" className="hover:text-[color:var(--color-gold)]">Sustainability</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="eyebrow text-[color:var(--color-gold)] mb-5">Boutique</h4>
            <ul className="space-y-3 text-sm font-light">
              <li><Link to="/shop" className="hover:text-[color:var(--color-gold)]">Bridal Couture</Link></li>
              <li><Link to="/shop" className="hover:text-[color:var(--color-gold)]">Silk Sarees</Link></li>
              <li><Link to="/shop" className="hover:text-[color:var(--color-gold)]">Designer Lehengas</Link></li>
              <li><Link to="/shop" className="hover:text-[color:var(--color-gold)]">Festive Wear</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="eyebrow text-[color:var(--color-gold)] mb-5">Services</h4>
            <ul className="space-y-3 text-sm font-light">
              <li>Bridal Consultation</li>
              <li>Personal Styling</li>
              <li>Custom Blouse Design</li>
              <li>WhatsApp Concierge</li>
            </ul>
          </div>
          <div>
            <h4 className="eyebrow text-[color:var(--color-gold)] mb-5">Flagship Atelier</h4>
            <p className="text-sm font-light leading-relaxed">
              12 Colaba Causeway<br />
              Mumbai · 400001<br />
              India
            </p>
            <p className="text-sm font-light mt-4">+91 98 200 12 000</p>
            <div className="flex gap-4 mt-6 text-[color:var(--color-gold)]">
              <a href="#" aria-label="Instagram"><Instagram className="w-4 h-4" /></a>
              <a href="#" aria-label="Facebook"><Facebook className="w-4 h-4" /></a>
              <a href="#" aria-label="YouTube"><Youtube className="w-4 h-4" /></a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] tracking-[0.24em] uppercase font-light text-[color:var(--color-ivory)]/50">
          <div>© {new Date().getFullYear()} Maison Noir Couture</div>
          <div className="flex gap-6">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Care Guide</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
