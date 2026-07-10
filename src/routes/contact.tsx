import { createFileRoute } from "@tanstack/react-router";
import { Reveal, Ornament } from "@/components/site/motion";
import { MessageCircle, MapPin, Phone, Mail, Clock } from "lucide-react";

export const Route = createFileRoute("/contact")({
  component: Contact,
  head: () => ({
    meta: [
      { title: "The Boutique — Contact Maison Noir" },
      { name: "description", content: "Book a private appointment, visit the flagship atelier, or write to the Maison." },
      { property: "og:title", content: "The Boutique — Contact Maison Noir" },
      { property: "og:description", content: "Book a private appointment or visit our flagship atelier." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
});

function Contact() {
  return (
    <div className="bg-[color:var(--color-ivory)]">
      <section className="pt-24 md:pt-32 pb-16 px-6 text-center">
        <Reveal>
          <Ornament />
          <div className="eyebrow mt-6">The Atelier</div>
          <h1 className="font-display text-5xl md:text-7xl mt-6 leading-[1.05]">
            Correspond with <em className="italic font-serif">the Maison</em>
          </h1>
          <p className="mt-6 max-w-xl mx-auto text-[color:var(--color-ink)]/70 font-light">
            For bridal consultations, private previews, or a considered conversation — we are here.
          </p>
        </Reveal>
      </section>

      <section className="px-6 md:px-10 pb-24">
        <div className="mx-auto max-w-[1200px] grid lg:grid-cols-[1.1fr_1fr] gap-16">
          <Reveal>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                {["First Name", "Last Name"].map((f) => (
                  <label key={f} className="block">
                    <span className="eyebrow">{f}</span>
                    <input required className="mt-3 w-full bg-transparent border-b border-[color:var(--color-ink)]/25 focus:border-[color:var(--color-gold)] outline-none py-3 text-sm font-light" />
                  </label>
                ))}
              </div>
              {[
                { label: "Email", type: "email" },
                { label: "Phone (with country code)", type: "tel" },
              ].map((f) => (
                <label key={f.label} className="block">
                  <span className="eyebrow">{f.label}</span>
                  <input type={f.type} required className="mt-3 w-full bg-transparent border-b border-[color:var(--color-ink)]/25 focus:border-[color:var(--color-gold)] outline-none py-3 text-sm font-light" />
                </label>
              ))}
              <label className="block">
                <span className="eyebrow">Enquiry</span>
                <select className="mt-3 w-full bg-transparent border-b border-[color:var(--color-ink)]/25 focus:border-[color:var(--color-gold)] outline-none py-3 text-sm font-light">
                  <option>Bridal Consultation</option>
                  <option>Personal Styling</option>
                  <option>Custom Blouse Commission</option>
                  <option>Wholesale / Press</option>
                  <option>General Enquiry</option>
                </select>
              </label>
              <label className="block">
                <span className="eyebrow">A Note</span>
                <textarea rows={4} className="mt-3 w-full bg-transparent border-b border-[color:var(--color-ink)]/25 focus:border-[color:var(--color-gold)] outline-none py-3 text-sm font-light resize-none" />
              </label>
              <button className="w-full bg-[color:var(--color-ink)] text-[color:var(--color-ivory)] py-5 text-[11px] tracking-[0.32em] uppercase font-light hover:bg-[color:var(--color-gold-deep)] transition-colors">
                Send to the Maison
              </button>
            </form>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="bg-[color:var(--color-warm-white)] p-10 md:p-12 h-full">
              <div className="eyebrow">Flagship Atelier</div>
              <h3 className="font-display text-3xl mt-4">Mumbai · Colaba</h3>
              <div className="gold-rule my-6" />
              <ul className="space-y-5 text-sm font-light text-[color:var(--color-ink)]/80">
                <li className="flex gap-4"><MapPin className="w-4 h-4 text-[color:var(--color-gold-deep)] flex-shrink-0 mt-0.5" strokeWidth={1} /> 12 Colaba Causeway, Mumbai · 400001</li>
                <li className="flex gap-4"><Phone className="w-4 h-4 text-[color:var(--color-gold-deep)] flex-shrink-0 mt-0.5" strokeWidth={1} /> +91 98 200 12 000</li>
                <li className="flex gap-4"><Mail className="w-4 h-4 text-[color:var(--color-gold-deep)] flex-shrink-0 mt-0.5" strokeWidth={1} /> atelier@maisonnoir.co</li>
                <li className="flex gap-4"><Clock className="w-4 h-4 text-[color:var(--color-gold-deep)] flex-shrink-0 mt-0.5" strokeWidth={1} /> Tuesday to Sunday · 11am – 8pm</li>
              </ul>

              <div className="mt-10 pt-10 border-t border-[color:var(--color-border)]">
                <div className="eyebrow">Private Appointment</div>
                <p className="mt-4 text-sm text-[color:var(--color-ink)]/70 font-light leading-relaxed">
                  Bridal appointments span two to three hours, in a private salon with a couture consultant, refreshments, and access to the archive.
                </p>
                <a href="#" className="mt-6 inline-block text-[11px] tracking-[0.32em] uppercase border-b border-[color:var(--color-gold)] pb-1">
                  Book an Appointment
                </a>
              </div>

              <a
                href="https://wa.me/919820012000"
                className="mt-10 flex items-center gap-3 bg-[color:var(--color-emerald)] text-[color:var(--color-ivory)] py-4 px-6 text-[11px] tracking-[0.32em] uppercase font-light hover:opacity-90 transition-opacity"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.2} />
                WhatsApp Concierge
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
