import { motion } from "motion/react";
import { ContentImage } from "@/components/site/ContentImage";
import type { GalleryItem } from "@/types/content";

interface GallerySectionProps {
  gallery: GalleryItem[];
}

export function GallerySection({ gallery }: GallerySectionProps) {
  return (
    <section className="pb-28 px-6 md:px-10">
      <div className="mx-auto max-w-[1400px]">
        <div className="text-center mb-16">
          <div className="eyebrow">@maison.noir</div>
          <h2 className="font-display text-3xl md:text-4xl mt-4">From the atelier journal</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3">
          {gallery.map((item, i) => (
            <motion.div key={item.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}>
              <div className="group overflow-hidden aspect-square">
                <ContentImage src={item.image} alt={item.alt} className="w-full h-full object-cover hover-zoom-img" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
