import { ReactNode } from "react";

interface SectionWrapperProps {
  title: string;
  eyebrow?: string;
  children: ReactNode;
}

export function SectionWrapper({ title, eyebrow, children }: SectionWrapperProps) {
  return (
    <section className="py-28 md:py-40 px-6 md:px-10">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            {eyebrow ? <div className="eyebrow">{eyebrow}</div> : null}
            <h2 className="font-display text-4xl md:text-5xl mt-4 max-w-xl">{title}</h2>
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}
