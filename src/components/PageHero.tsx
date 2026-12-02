import Reveal from "./Reveal";
import { EcgStroke } from "./Logo";

export default function PageHero({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro?: string; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-b from-brand-50 via-white to-white">
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-leaf-100/60 blur-3xl" />
      <div className="container-x relative pb-14 pt-14 sm:pb-16 sm:pt-20">
        <Reveal>
          <p className="eyebrow"><EcgStroke className="h-3 w-8" />{eyebrow}</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-[1.08] sm:text-5xl">{title}</h1>
          {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">{intro}</p>}
          {children}
        </Reveal>
      </div>
    </section>
  );
}
