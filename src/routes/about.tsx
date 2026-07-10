import { createFileRoute } from "@tanstack/react-router";
import { Reveal, Ornament, Parallax } from "@/components/site/motion";
import { ContentImage } from "@/components/site/ContentImage";

export const Route = createFileRoute("/about")({
  component: About,
  head: () => ({
    meta: [
      { title: "Heritage — Maison Noir" },
      { name: "description", content: "The Maison Noir story: three decades of Indian couture, artisan community and slow craft." },
      { property: "og:title", content: "Heritage — Maison Noir" },
      { property: "og:description", content: "Three decades of Indian couture, artisan community and slow craft." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
});

function About() {
  return (
    <div className="bg-[color:var(--color-ivory)]">
      <section className="relative h-[70vh] overflow-hidden">
        <Parallax offset={80}>
          <ContentImage
            src="https://i.pinimg.com/1200x/f8/32/3c/f8323c28e084c3f80f1da8378ce60422.jpg"
            alt="Maison Noir atelier"
            className="w-full h-[115%] object-cover"
          />
        </Parallax>
        <div className="absolute inset-0 bg-[color:var(--color-ink)]/45" />
        <div className="absolute inset-0 flex items-center justify-center text-center px-6">
          <div className="text-[color:var(--color-ivory)]">
            <div className="eyebrow text-[color:var(--color-gold)]">The Maison</div>
            <h1 className="font-display text-5xl md:text-7xl mt-6 max-w-3xl">
              A <em className="italic font-serif">quiet</em> devotion to craft
            </h1>
          </div>
        </div>
      </section>

      <section className="py-28 md:py-40 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <Reveal>
            <Ornament />
            <div className="eyebrow mt-6">Founder's Note</div>
            <h2 className="font-display text-3xl md:text-5xl mt-6 leading-[1.15]">
              &ldquo;We began with a single loom, and a promise to slow down.&rdquo;
            </h2>
            <p className="mt-8 text-[color:var(--color-ink)]/70 leading-[1.9] font-light">
              Maison Noir was founded in a two-room studio in South Mumbai in 1998. Nearly three decades later, we still work with many of the same artisan families — quiet custodians of an inheritance older than any of us.
            </p>
            <p className="mt-6 font-serif italic text-lg text-[color:var(--color-gold-deep)]">Sunita Rao, Founder & Creative Director</p>
          </Reveal>
        </div>
      </section>

      {[
        { eyebrow: "The Journey", title: "From atelier to institution", img: "https://i.pinimg.com/736x/36/c5/2a/36c52a0c0cb89a8084a0404370f558d9.jpg", body: "Twenty-eight years. Nine flagship boutiques from Mumbai to Milan. And still — every piece begins the same way, at the hand of an artisan working from a single sketch." },
        { eyebrow: "The Artisan Community", title: "Nine hundred hands", img: "https://i.pinimg.com/736x/1a/a2/50/1aa250091dcd5cfe7ffc361cedeba63b.jpg", body: "We work with over nine hundred artisans across Uttar Pradesh, Gujarat, West Bengal and Tamil Nadu. Fair wages, health cover and skills programmes — because a craft cannot outlive the hands that carry it." },
        { eyebrow: "Sustainable Couture", title: "Made once, worn always", img: "https://i.pinimg.com/1200x/63/44/92/634492b1bb623af38cd79dc531444fe1.jpg", body: "Every Maison Noir garment is made to be inherited. We do not follow trends, we do not overproduce. Silk offcuts return to our patchwork archive; every dye is traceable." },
      ].map((s, i) => (
        <section key={s.title} className="py-16 md:py-24 px-6 md:px-10">
          <div className="mx-auto max-w-[1300px]">
            <Reveal>
              <div className={`grid md:grid-cols-2 gap-12 md:gap-20 items-center ${i % 2 === 1 ? "md:[direction:rtl]" : ""}`}>
                <div className="overflow-hidden aspect-[5/4] md:[direction:ltr]">
                  <Parallax offset={30}>
                    <img src={s.img} alt={s.title} loading="lazy" className="w-full h-full object-cover" />
                  </Parallax>
                </div>
                <div className="md:[direction:ltr]">
                  <div className="eyebrow">{s.eyebrow}</div>
                  <h3 className="font-display text-3xl md:text-5xl mt-4 leading-[1.1]">{s.title}</h3>
                  <div className="gold-rule my-8" />
                  <p className="text-[color:var(--color-ink)]/70 leading-[1.9] font-light text-lg">{s.body}</p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="py-28 px-6 text-center">
        <Reveal>
          <ContentImage
            src="https://i.pinimg.com/1200x/63/5b/0b/635b0b6b50c7c8d0e60946376b6f3f6f.jpg"
            alt=""
            className="w-24 h-24 rounded-full object-cover mx-auto opacity-80"
          />
          <blockquote className="mt-10 max-w-2xl mx-auto font-serif italic text-2xl md:text-3xl leading-[1.5] text-[color:var(--color-ink)]/85">
            &ldquo;A garment is not finished when it leaves our atelier. It is finished on the day it is worn — and every day after.&rdquo;
          </blockquote>
        </Reveal>
      </section>
    </div>
  );
}
