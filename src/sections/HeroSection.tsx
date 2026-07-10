import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import type { HeroBanner } from "@/types/content";

interface HeroSectionProps {
  hero: HeroBanner;
}

export function HeroSection({ hero }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      <motion.div
        initial={{ scale: 1.08, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2.4, ease: [0.19, 1, 0.22, 1] }}
        className="absolute inset-0"
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${hero.image})` }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.25),rgba(0,0,0,0.35))]" />
      </motion.div>

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-6 text-[color:var(--color-ivory)]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.6 }}
          className="eyebrow text-[color:var(--color-gold)] mb-6"
        >
          {hero.subtitle}
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.6, delay: 0.9, ease: [0.19, 1, 0.22, 1] }}
          className="font-display text-5xl md:text-7xl lg:text-[92px] leading-[1.02] max-w-4xl"
        >
          {hero.title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, delay: 1.4 }}
          className="mt-8 max-w-lg text-[color:var(--color-ivory)]/85 font-light leading-relaxed"
        >
          {hero.description}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.7 }}
          className="mt-12 flex flex-col sm:flex-row gap-4"
        >
          <Link
            to={hero.ctaHref}
            className="group inline-flex items-center gap-3 bg-[color:var(--color-ivory)] text-[color:var(--color-ink)] px-9 py-4 text-[11px] tracking-[0.32em] uppercase font-light hover:bg-[color:var(--color-gold)] transition-all duration-500"
          >
            {hero.ctaText}
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
