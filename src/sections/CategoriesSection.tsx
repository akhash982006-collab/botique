import { motion } from "motion/react";
import { Link } from "@tanstack/react-router";
import { ContentImage } from "@/components/site/ContentImage";
import type { CategoryItem } from "@/types/content";

interface CategoriesSectionProps {
  categories: CategoryItem[];
}

export function CategoriesSection({ categories }: CategoriesSectionProps) {
  return (
    <section className="py-28 md:py-40 px-6 md:px-10 bg-[color:var(--color-warm-white)]">
      <div className="mx-auto max-w-[1300px] text-center mb-20">
        <div className="eyebrow">Shop by Category</div>
        <h2 className="font-display text-4xl md:text-6xl mt-6 leading-[1.1]">Find the story your wardrobe needs</h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 max-w-[1300px] mx-auto">
        {categories.map((category, i) => (
          <motion.div key={category.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
            <Link to={category.href} className="group block overflow-hidden rounded-sm bg-[color:var(--color-ivory)] shadow-[0_12px_50px_rgba(0,0,0,0.04)]">
              <div className="relative overflow-hidden aspect-[4/5]">
                <ContentImage src={category.image} alt={category.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-8">
                <div className="eyebrow text-[color:var(--color-gold-deep)]">{category.title}</div>
                <h3 className="font-display text-2xl mt-4">{category.title}</h3>
                <p className="mt-4 text-sm text-[color:var(--color-ink)]/70 leading-relaxed">{category.description}</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
