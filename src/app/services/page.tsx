import Link from "next/link";
import { CalendarCheck, Info } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ServiceCard from "@/components/ServiceCard";
import { WhatsAppGlyph } from "@/components/WhatsAppFloat";
import { categories, services } from "@/lib/services";
import { whatsappLink } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Medical Services",
  description: "HIV and TB screening, family planning, STI/UTI and prostate screening, chronic care, IV drip therapy, Pap smears, wound care, medical certificates, PDPs, script renewals and referrals at Wellness Hub, Villieria & Vlakfontein.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Services" title="Comprehensive general practice care"
        intro="Fifteen services across screening, acute and chronic care, minor procedures and documents — available at both our Villieria and Vlakfontein practices.">
        <nav aria-label="Service categories" className="mt-8 flex flex-wrap gap-2">
          {categories.map((c) => (
            <a key={c.name} href={`#${c.name.toLowerCase().replace(/[^a-z]+/g, "-")}`} className="rounded-full border border-brand-200 bg-white px-4 py-2 text-sm font-semibold text-brand-700 transition hover:border-brand-500 hover:bg-brand-50">
              {c.name}
            </a>
          ))}
        </nav>
      </PageHero>

      {categories.map((c, ci) => {
        const list = services.filter((s) => s.category === c.name);
        return (
          <section key={c.name} id={c.name.toLowerCase().replace(/[^a-z]+/g, "-")} className={`scroll-mt-28 py-16 sm:py-20 ${ci % 2 ? "bg-slate-50/70" : ""}`}>
            <div className="container-x">
              <Reveal className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-sm font-semibold text-leaf-700">{String(ci + 1).padStart(2, "0")} · {list.length} services</p>
                  <h2 className="mt-2 text-3xl font-extrabold">{c.name}</h2>
                </div>
                <p className="max-w-md text-slate-600">{c.blurb}</p>
              </Reveal>
              <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {list.map((s, i) => <ServiceCard key={s.slug} s={s} index={i} showDetails />)}
              </div>
            </div>
          </section>
        );
      })}

      <section className="pb-20 pt-4">
        <div className="container-x">
          <Reveal className="card flex flex-col gap-6 p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">
            <div className="flex gap-4">
              <Info className="mt-1 h-6 w-6 shrink-0 text-brand-600" aria-hidden />
              <div>
                <h2 className="text-xl font-bold">Not sure which service you need?</h2>
                <p className="mt-1 text-slate-600">Book a general consultation or send us a WhatsApp — the team will guide you. All treatment follows a clinical assessment.</p>
              </div>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Link href="/book" className="btn-primary"><CalendarCheck className="h-4 w-4" aria-hidden />Book</Link>
              <a href={whatsappLink("Hello Wellness Hub, I'm not sure which service I need. Can you help?")} target="_blank" rel="noopener noreferrer" className="btn-wa"><WhatsAppGlyph className="h-4 w-4" />Ask on WhatsApp</a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
