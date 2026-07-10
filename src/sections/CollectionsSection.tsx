import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { ContentImage } from "@/components/site/ContentImage";
import type { CollectionItem } from "@/types/content";

interface CollectionsSectionProps {
  collections: CollectionItem[];
}

export function CollectionsSection({ collections }: CollectionsSectionProps) {
  return (
    <section className="px-6 md:px-10 pb-28">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <div className="eyebrow">Signature Collections</div>
            <h2 className="font-display text-4xl md:text-5xl mt-4 max-w-xl">A silhouette for every ceremony</h2>
          </div>
          <Link to="/shop" className="text-[11px] tracking-[0.32em] uppercase border-b border-[color:var(--color-gold)] pb-1 self-start md:self-end">
            View All Collections
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          {collections.map((collection, i) => (
            <motion.div key={collection.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
              <Link to={collection.href} className="group block">
                <div className="relative overflow-hidden aspect-[4/5] bg-[color:var(--color-sand)]">
                  <ContentImage src={collection.image} alt={collection.title} className="w-full h-full object-cover hover-zoom-img" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[color:var(--color-ink)]/60 via-transparent to-transparent opacity-90" />
                  <div className="absolute inset-x-0 bottom-0 p-8 md:p-10 text-[color:var(--color-ivory)]">
                    <div className="eyebrow text-[color:var(--color-gold)]">{collection.subtitle}</div>
                    <h3 className="font-display text-3xl md:text-4xl mt-3">{collection.title}</h3>
                    <p className="mt-4 text-sm text-[color:var(--color-ivory)]/80 leading-relaxed">{collection.description}</p>
                    <div className="mt-5 inline-flex items-center gap-2 text-[11px] tracking-[0.32em] uppercase opacity-90 group-hover:text-[color:var(--color-gold)] transition-colors">
                      Discover <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
