import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, Search, ShoppingBag, User, X } from "lucide-react";

const links = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Collections" },
  { to: "/shop", label: "Bridal" },
  { to: "/shop", label: "Sarees" },
  { to: "/about", label: "Heritage" },
  { to: "/contact", label: "Boutique" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="bg-[color:var(--color-ink)] text-[color:var(--color-ivory)]/80 text-[11px] tracking-[0.28em] uppercase py-2 text-center font-light">
        Complimentary Shipping Worldwide · Bespoke Bridal Appointments
      </div>
      <header
        className={`sticky top-0 z-40 transition-all duration-500 ${
          scrolled
            ? "bg-[color:var(--color-ivory)]/95 backdrop-blur-md border-b border-[color:var(--color-border)]/60 py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 grid grid-cols-[auto_1fr_auto] items-center gap-6">
          <button
            aria-label="Menu"
            onClick={() => setOpen(true)}
            className="lg:hidden text-[color:var(--color-ink)]"
          >
            <Menu className="w-5 h-5" />
          </button>

          <nav className="hidden lg:flex items-center gap-8 text-[11px] tracking-[0.28em] uppercase font-light">
            {links.slice(1, 4).map((l) => (
              <Link
                key={l.label}
                to={l.to}
                className="text-[color:var(--color-ink)]/80 hover:text-[color:var(--color-gold-deep)] transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <Link to="/" className="justify-self-center text-center leading-none">
            <div className="font-display text-2xl md:text-[28px] tracking-[0.2em] text-[color:var(--color-ink)]">
              MAISON&nbsp;NOIR
            </div>
            <div className="eyebrow mt-1 text-[9px]">Couture · Est. 1998</div>
          </Link>

          <div className="flex items-center gap-5 justify-self-end text-[color:var(--color-ink)]/80">
            <nav className="hidden lg:flex items-center gap-8 text-[11px] tracking-[0.28em] uppercase font-light mr-4">
              {links.slice(4).map((l) => (
                <Link
                  key={l.label}
                  to={l.to}
                  className="hover:text-[color:var(--color-gold-deep)] transition-colors"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
            <button aria-label="Search" className="hover:text-[color:var(--color-gold-deep)] transition-colors"><Search className="w-4 h-4" /></button>
            <button aria-label="Account" className="hidden md:block hover:text-[color:var(--color-gold-deep)] transition-colors"><User className="w-4 h-4" /></button>
            <button aria-label="Bag" className="hover:text-[color:var(--color-gold-deep)] transition-colors"><ShoppingBag className="w-4 h-4" /></button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-50 bg-[color:var(--color-ivory)] flex flex-col p-8 animate-fade-in">
          <button aria-label="Close" onClick={() => setOpen(false)} className="self-end"><X className="w-5 h-5" /></button>
          <nav className="mt-16 flex flex-col gap-6">
            {links.map((l) => (
              <Link
                key={l.label}
                to={l.to}
                onClick={() => setOpen(false)}
                className="font-display text-4xl text-[color:var(--color-ink)]"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
