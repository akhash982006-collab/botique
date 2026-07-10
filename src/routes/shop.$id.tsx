import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Reveal, Ornament } from "@/components/site/motion";
import { ArrowRight, Heart } from "lucide-react";
import { getProductById, getProducts } from "@/lib/content";

export const Route = createFileRoute("/shop/$id")({
  loader: ({ params }) => {
    const product = getProductById(params.id);
    if (!product) throw notFound();
    return product;
  },
  component: Product,
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.name} — Maison Noir` },
          { name: "description", content: loaderData.description.slice(0, 155) },
          { property: "og:title", content: `${loaderData.name} — Maison Noir` },
          { property: "og:description", content: loaderData.description.slice(0, 155) },
          { property: "og:type", content: "product" },
        ]
      : [],
  }),
});

function Product() {
  const product = Route.useLoaderData();
  const recommendations = getProducts().filter((item) => item.id !== product.id).slice(0, 4);

  return (
    <div className="bg-[color:var(--color-ivory)]">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 pt-16 pb-24 grid lg:grid-cols-2 gap-12 lg:gap-20">
        <div className="grid grid-cols-1 gap-2 md:gap-3">
          {product.gallery.map((image, i) => (
            <Reveal key={image} delay={i * 0.04}>
              <div className="overflow-hidden aspect-[4/5] bg-[color:var(--color-sand)]">
                <img src={image} alt={`${product.name} view ${i + 1}`} loading={i === 0 ? "eager" : "lazy"} className="w-full h-full object-cover" />
              </div>
            </Reveal>
          ))}
        </div>

        <div className="lg:sticky lg:top-32 self-start">
          <Reveal>
            <div className="eyebrow text-[color:var(--color-gold-deep)]">{product.collection}</div>
            <h1 className="font-display text-4xl md:text-5xl mt-4 leading-[1.1]">{product.name}</h1>
            <div className="gold-rule my-8" />
            <p className="text-xs tracking-[0.24em] uppercase font-light text-[color:var(--color-ink)]/70">{product.fabric}</p>
            <p className="mt-3 font-display text-2xl">{product.price}</p>
            <p className="mt-8 text-[color:var(--color-ink)]/75 leading-[1.9] font-light">{product.description}</p>

            <div className="mt-10 flex flex-col sm:flex-row gap-3">
              <button className="flex-1 bg-[color:var(--color-ink)] text-[color:var(--color-ivory)] py-4 text-[11px] tracking-[0.32em] uppercase font-light hover:bg-[color:var(--color-gold-deep)] transition-colors">
                Reserve at Atelier
              </button>
              <button aria-label="Save" className="border border-[color:var(--color-ink)]/20 py-4 px-6 hover:border-[color:var(--color-gold)] transition-colors">
                <Heart className="w-4 h-4" strokeWidth={1} />
              </button>
            </div>

            <div className="mt-12 space-y-8">
              <div>
                <div className="eyebrow">The Craft</div>
                <p className="mt-3 text-sm text-[color:var(--color-ink)]/70 leading-relaxed font-light">{product.craft}</p>
              </div>
              <div>
                <div className="eyebrow">Styling Notes</div>
                <p className="mt-3 text-sm text-[color:var(--color-ink)]/70 leading-relaxed font-light">{product.styling}</p>
              </div>
              <div>
                <div className="eyebrow">Personal Appointment</div>
                <Link to="/contact" className="mt-3 inline-flex items-center gap-2 text-sm border-b border-[color:var(--color-gold)] pb-1">
                  Book a private viewing <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <section className="border-t border-[color:var(--color-border)] py-24 px-6 md:px-10 text-center">
        <Ornament />
        <h2 className="font-display text-3xl md:text-4xl mt-6">The Maison also suggests</h2>
        <div className="mx-auto max-w-[1300px] mt-14 grid grid-cols-2 md:grid-cols-4 gap-6">
          {recommendations.map((item) => (
            <Link key={item.id} to={item.href} className="group text-left">
              <div className="overflow-hidden aspect-[4/5]">
                <img src={item.heroImage} alt={item.name} loading="lazy" className="w-full h-full object-cover hover-zoom-img" />
              </div>
              <div className="mt-4">
                <div className="font-display text-lg">{item.name}</div>
                <div className="text-xs mt-1 text-[color:var(--color-ink)]/60 font-light">{item.price}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
