import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Reveal, Ornament } from "@/components/site/motion";
import { useProducts } from "@/hooks/useContent";

export const Route = createFileRoute("/shop")({
  component: Shop,
  head: () => ({
    meta: [
      { title: "The Boutique — Maison Noir" },
      { name: "description", content: "Curated couture: bridal lehengas, silk sarees, festive ensembles and menswear." },
      { property: "og:title", content: "The Boutique — Maison Noir" },
      { property: "og:description", content: "Curated couture: bridal lehengas, silk sarees and festive ensembles." },
      { property: "og:url", content: "/shop" },
    ],
    links: [{ rel: "canonical", href: "/shop" }],
  }),
});

const filters = {
  Collection: ["Bridal", "Sarees", "Festive", "Menswear", "Blouses"],
  Occasion: ["Wedding", "Reception", "Engagement", "Mehendi", "Temple"],
  Fabric: ["Silk", "Velvet", "Organza", "Brocade", "Handloom"],
  Color: ["Ivory", "Champagne", "Maroon", "Emerald", "Rose"],
  Price: ["Under ₹1L", "₹1L–₹3L", "₹3L–₹5L", "Above ₹5L"],
};

function Shop() {
  const [active, setActive] = useState<string | null>(null);
  const products = useProducts();

  return (
    <div className="bg-[color:var(--color-ivory)]">
      <section className="pt-24 md:pt-32 pb-16 px-6 md:px-10 text-center">
        <Reveal>
          <Ornament />
          <div className="eyebrow mt-6">The Boutique</div>
          <h1 className="font-display text-5xl md:text-7xl mt-6 leading-[1.05]">
            A curated <em className="italic font-serif">edition</em>
          </h1>
          <p className="mt-6 max-w-xl mx-auto text-[color:var(--color-ink)]/70 font-light">
            Every piece is made in limited numbers. When it is gone, it will not return.
          </p>
        </Reveal>
      </section>

      <div className="mx-auto max-w-[1400px] px-6 md:px-10 grid lg:grid-cols-[240px_1fr] gap-12">
        <aside className="hidden lg:block sticky top-32 self-start">
          <div className="eyebrow mb-8">Refine</div>
          <div className="space-y-8">
            {Object.entries(filters).map(([group, items]) => (
              <div key={group}>
                <h3 className="font-display text-lg mb-4">{group}</h3>
                <ul className="space-y-2">
                  {items.map((f) => {
                    const key = `${group}:${f}`;
                    const on = active === key;
                    return (
                      <li key={f}>
                        <button
                          onClick={() => setActive(on ? null : key)}
                          className={`text-sm font-light transition-colors ${on ? "text-[color:var(--color-gold-deep)]" : "text-[color:var(--color-ink)]/70 hover:text-[color:var(--color-ink)]"}`}
                        >
                          {f}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </aside>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {products.map((product, i) => (
            <Reveal key={product.id} delay={i * 0.05}>
              <Link to={product.href} className="group block">
                <div className="overflow-hidden aspect-[4/5] bg-[color:var(--color-sand)]">
                  <img src={product.heroImage} alt={product.name} loading="lazy" className="w-full h-full object-cover hover-zoom-img" />
                </div>
                <div className="mt-6 text-center">
                  <div className="eyebrow text-[color:var(--color-gold-deep)]">{product.collection}</div>
                  <h3 className="font-display text-xl mt-2">{product.name}</h3>
                  <p className="mt-1 text-xs text-[color:var(--color-ink)]/60 font-light tracking-wide">{product.fabric}</p>
                  <p className="mt-3 text-sm font-light">{product.price}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
      <div className="h-24" />
    </div>
  );
}
