import { motion } from "motion/react";
import type { TestimonialItem } from "@/types/content";

interface TestimonialSectionProps {
  testimonials: TestimonialItem[];
}

export function TestimonialSection({ testimonials }: TestimonialSectionProps) {
  return (
    <section className="py-28 md:py-40 px-6 md:px-10">
      <div className="mx-auto max-w-[1300px]">
        <div className="text-center mb-20">
          <div className="eyebrow">In Their Words</div>
          <h2 className="font-display text-3xl md:text-4xl mt-4">A quiet affirmation of the couture experience</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-10">
          {testimonials.map((testimonial, i) => (
            <motion.div key={testimonial.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
              <div className="border-t border-[color:var(--color-gold)]/40 pt-8">
                <p className="font-serif italic text-2xl md:text-[26px] leading-[1.5] text-[color:var(--color-ink)]/85">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <div className="mt-8">
                  <div className="font-display text-lg">{testimonial.name}</div>
                  <div className="eyebrow mt-1">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
