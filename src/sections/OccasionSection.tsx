import { motion } from "motion/react";
import { ContentImage } from "@/components/site/ContentImage";
import type { HeroBanner } from "@/types/content";

interface OccasionSectionProps {
  banner: HeroBanner;
}

export function OccasionSection({ banner }: OccasionSectionProps) {
  return (
    <section className="relative">
      <div className="relative h-[80vh] overflow-hidden">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }} className="absolute inset-0">
          <ContentImage src={banner.image} alt={banner.alt ?? banner.title} className="w-full h-full object-cover" />
        </motion.div>
        <div className="absolute inset-0 bg-[color:var(--color-ink)]/50" />
        <div className="absolute inset-0 flex items-center justify-center text-center px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.4, delay: 0.2 }}>
            <div className="eyebrow text-[color:var(--color-gold)]">By Occasion</div>
            <h2 className="font-display text-5xl md:text-7xl mt-6 leading-[1.05] text-[color:var(--color-ivory)] max-w-3xl mx-auto">
              {banner.title}
            </h2>
            <p className="mt-8 font-light text-[color:var(--color-ivory)]/85 leading-relaxed max-w-lg mx-auto">
              {banner.description}
            </p>
          </motion.div>
        </div>
      </div>
      <div className="bg-[color:var(--color-ink)] py-10 overflow-hidden">
        <div className="flex whitespace-nowrap animate-[marquee_40s_linear_infinite]">
          {[
            "Wedding",
            "Reception",
            "Engagement",
            "Mehendi",
            "Sangeet",
            "Temple",
            "Festive",
          ].map((occasion, index) => (
            <div key={`${occasion}-${index}`} className="mx-10 font-display text-3xl md:text-4xl text-[color:var(--color-ivory)]/70 flex items-center gap-10">
              {occasion}
              <span className="text-[color:var(--color-gold)] text-lg">✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
