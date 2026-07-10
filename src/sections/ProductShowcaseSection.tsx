import { motion } from "motion/react";
import { Link } from "@tanstack/react-router";
import { ContentImage } from "@/components/site/ContentImage";
import type { ProductItem } from "@/types/content";

interface ProductShowcaseSectionProps {
  products: ProductItem[];
}

export function ProductShowcaseSection({ products }: ProductShowcaseSectionProps) {
  return (
    <section className="py-28 md:py-40 px-6 md:px-10">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <div className="eyebrow">The Boutique</div>
            <h2 className="font-display text-4xl md:text-5xl mt-4 max-w-xl">Featured pieces from our latest edit</h2>
          </div>
          <Link to="/shop" className="text-[11px] tracking-[0.32em] uppercase border-b border-[color:var(--color-gold)] pb-1 self-start md:self-end">
            Browse All Pieces
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {products.map((product, i) => (
            <motion.div key={product.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <Link to={product.href} className="group block">
                <div className="overflow-hidden aspect-[4/5] bg-[color:var(--color-sand)]">
                  <ContentImage src={product.heroImage} alt={product.name} className="w-full h-full object-cover hover-zoom-img" />
                </div>
                <div className="mt-6 text-center">
                  <div className="eyebrow text-[color:var(--color-gold-deep)]">{product.collection}</div>
                  <h3 className="font-display text-xl mt-2">{product.name}</h3>
                  <p className="mt-1 text-xs text-[color:var(--color-ink)]/60 font-light tracking-wide">{product.fabric}</p>
                  <p className="mt-3 text-sm font-light">{product.price}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
