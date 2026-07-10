import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowRight, Sparkles, Scissors, Gem, Heart } from "lucide-react";
import { Reveal, Ornament, Parallax } from "@/components/site/motion";
import { HeroSection } from "@/sections/HeroSection";
import { CollectionsSection } from "@/sections/CollectionsSection";
import { CategoriesSection } from "@/sections/CategoriesSection";
import { OccasionSection } from "@/sections/OccasionSection";
import { ProductShowcaseSection } from "@/sections/ProductShowcaseSection";
import { TestimonialSection } from "@/sections/TestimonialSection";
import { GallerySection } from "@/sections/GallerySection";
import craftEmbroidery from "@/assets/craft-embroidery.jpg";
import craftZari from "@/assets/craft-zari.jpg";
import craftHandloom from "@/assets/craft-handloom.jpg";
import {
  useCategories,
  useCollections,
  useGallery,
  useHeroBanner,
  useOccasionBanner,
  useProducts,
  useTestimonials,
} from "@/hooks/useContent";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "Maison Noir — Timeless Indian Couture" },
      { name: "description", content: "Heritage bridal lehengas, silk sarees and festive couture, hand-crafted by master artisans. Discover the Maison Noir atelier." },
      { property: "og:title", content: "Maison Noir — Timeless Indian Couture" },
      { property: "og:description", content: "Heritage bridal lehengas, silk sarees and festive couture, hand-crafted by master artisans." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

const crafts = [
  {
    title: "Hand Embroidery",
    body: "Every stitch is placed by hand across three hundred hours, translating a story of gold, silk and patience into wearable heritage.",
    img: craftEmbroidery,
  },
  {
    title: "Zari & Zardozi",
    body: "Master karigars in Lucknow and Varanasi thread real metallic zari into silk, an inheritance of the Mughal ateliers preserved intact.",
    img: craftZari,
  },
  {
    title: "Handloom Silk",
    body: "Woven on wooden pit looms in West Bengal and Kanchipuram, our silks carry the weight and lustre only slow craft can produce.",
    img: craftHandloom,
  },
];

const services = [
  { icon: Sparkles, title: "Personal Styling", body: "One-to-one guidance from our couture atelier team." },
  { icon: Heart, title: "Bridal Consultation", body: "A private, curated journey from trousseau to ceremony." },
  { icon: Scissors, title: "Custom Blouse", body: "Bespoke silhouettes cut and embroidered to your form." },
  { icon: Gem, title: "Private Previews", body: "First access to unreleased couture collections." },
];

const storySection = [
  {
    eyebrow: "The Journey",
    title: "From atelier to institution",
    img: "https://i.pinimg.com/736x/36/c5/2a/36c52a0c0cb89a8084a0404370f558d9.jpg",
    body: "Twenty-eight years. Nine flagship boutiques from Mumbai to Milan. And still — every piece begins the same way, at the hand of an artisan working from a single sketch.",
  },
  {
    eyebrow: "The Artisan Community",
    title: "Nine hundred hands",
    img: "https://i.pinimg.com/736x/36/c5/2a/36c52a0c0cb89a8084a0404370f558d9.jpg",
    body: "We work with over nine hundred artisans across Uttar Pradesh, Gujarat, West Bengal and Tamil Nadu. Fair wages, health cover and skills programmes — because a craft cannot outlive the hands that carry it.",
  },
  {
    eyebrow: "Sustainable Couture",
    title: "Made once, worn always",
    img: "https://i.pinimg.com/736x/36/c5/2a/36c52a0c0cb89a8084a0404370f558d9.jpg",
    body: "Every Maison Noir garment is made to be inherited. We do not follow trends, we do not overproduce. Silk offcuts return to our patchwork archive; every dye is traceable.",
  },
];

function Home() {
  const hero = useHeroBanner();
  const collections = useCollections();
  const categories = useCategories();
  const products = useProducts().slice(0, 4);
  const testimonials = useTestimonials();
  const gallery = useGallery();
  const occasion = useOccasionBanner();

  return (
    <div className="bg-[color:var(--color-ivory)]">
      <HeroSection hero={hero} />

      <section className="py-28 md:py-40 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <Reveal>
            <Ornament />
            <div className="eyebrow mt-6">The Maison</div>
            <h2 className="font-display text-4xl md:text-6xl mt-6 leading-[1.1]">
              Crafted for the <em className="font-serif italic">celebrations</em> that shape a life
            </h2>
            <p className="mt-8 text-[color:var(--color-ink)]/70 leading-[1.9] font-light max-w-2xl mx-auto">
              For twenty-eight years, Maison Noir has kept quiet company with India's most storied ateliers.
              We do not follow the season. We answer only to silk, to gold, and to the ceremonies our clients trust us with.
            </p>
          </Reveal>
        </div>
      </section>

      <CollectionsSection collections={collections} />
      <CategoriesSection categories={categories} />

      <section className="py-28 md:py-40 bg-[color:var(--color-warm-white)]">
        <div className="mx-auto max-w-[1300px] px-6 md:px-10">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-24">
              <Ornament />
              <div className="eyebrow mt-6">The Atelier</div>
              <h2 className="font-display text-4xl md:text-6xl mt-6 leading-[1.1]">
                Slow craft, <em className="font-serif italic">patient hands</em>
              </h2>
            </div>
          </Reveal>

          <div className="space-y-32">
            {crafts.map((c, i) => (
              <Reveal key={c.title}>
                <div className={`grid md:grid-cols-2 gap-12 md:gap-20 items-center ${i % 2 === 1 ? "md:[direction:rtl]" : ""}`}>
                  <div className="overflow-hidden aspect-[5/4] md:[direction:ltr]">
                    <Parallax offset={40}>
                      <img src={c.img} alt={c.title} loading="lazy" className="w-full h-full object-cover" />
                    </Parallax>
                  </div>
                  <div className="md:[direction:ltr]">
                    <div className="eyebrow">Chapter 0{i + 1}</div>
                    <h3 className="font-display text-4xl md:text-5xl mt-4">{c.title}</h3>
                    <div className="gold-rule my-8" />
                    <p className="text-[color:var(--color-ink)]/70 leading-[1.9] font-light text-lg">{c.body}</p>
                    <Link to="/about" className="mt-8 inline-block text-[11px] tracking-[0.32em] uppercase border-b border-[color:var(--color-gold)] pb-1">
                      The Craft Story
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <OccasionSection banner={occasion} />

      <section className="py-28 md:py-40 bg-[color:var(--color-warm-white)] px-6 md:px-10">
        <div className="mx-auto max-w-[1300px]">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-20">
              <Ornament />
              <div className="eyebrow mt-6">The Boutique Experience</div>
              <h2 className="font-display text-4xl md:text-6xl mt-6 leading-[1.1]">
                An atelier for <em className="italic font-serif">the discerning</em>
              </h2>
            </div>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[color:var(--color-border)]">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.06}>
                <div className="bg-[color:var(--color-warm-white)] p-10 min-h-[280px] h-full flex flex-col group hover:bg-[color:var(--color-ivory)] transition-colors duration-500">
                  <s.icon className="w-6 h-6 text-[color:var(--color-gold-deep)] group-hover:text-[color:var(--color-gold)] transition-colors" strokeWidth={1} />
                  <h3 className="font-display text-2xl mt-8">{s.title}</h3>
                  <div className="gold-rule my-5" />
                  <p className="text-sm text-[color:var(--color-ink)]/70 leading-relaxed font-light">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ProductShowcaseSection products={products} />
      <TestimonialSection testimonials={testimonials} />
      <GallerySection gallery={gallery} />

      <section className="pb-28 px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <Ornament />
            <div className="eyebrow mt-6">The Private Circle</div>
            <h2 className="font-display text-4xl md:text-5xl mt-6 leading-[1.1]">
              Correspond with <em className="italic font-serif">the Maison</em>
            </h2>
            <p className="mt-6 text-[color:var(--color-ink)]/70 font-light leading-relaxed">
              An occasional letter — new couture chapters, artisan stories and private previews.
            </p>
            <form className="mt-10 flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                required
                placeholder="Your email address"
                className="flex-1 bg-transparent border-b border-[color:var(--color-ink)]/30 focus:border-[color:var(--color-gold)] outline-none px-1 py-3 text-sm placeholder:text-[color:var(--color-ink)]/40 font-light"
              />
              <button className="text-[11px] tracking-[0.32em] uppercase font-light hover:text-[color:var(--color-gold-deep)] transition-colors">
                Subscribe
              </button>
            </form>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
