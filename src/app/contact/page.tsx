import { Clock, Mail, MapPin, Navigation, Phone } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import EnquiryForm from "@/components/EnquiryForm";
import LocationsMap from "@/components/LocationsMap";
import { WhatsAppGlyph } from "@/components/WhatsAppFloat";
import { site, fullAddress, mapsDirections, whatsappLink } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact & Directions",
  description: "Contact Wellness Hub: call +27 61 459 9227 or +27 73 858 7282, WhatsApp or email. Practices at 484 Frates Road, Villieria, Pretoria and 411 Busy Corner, Vlakfontein.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Get in touch" intro="Call, WhatsApp or email the practice, or send an enquiry below. Directions to both practices are at the bottom of the page." />

      <section className="py-14 sm:py-16">
        <div className="container-x grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {site.phones.map((p, i) => (
            <Reveal key={p.tel} delay={i * 0.05}>
              <a href={`tel:${p.tel}`} className="card group flex h-full flex-col p-6 transition hover:-translate-y-1 hover:shadow-lift">
                <Phone className="h-6 w-6 text-brand-600" aria-hidden />
                <span className="mt-4 text-sm text-slate-500">{p.label}</span>
                <span className="mt-1 text-lg font-bold text-ink group-hover:text-brand-700">{p.display}</span>
              </a>
            </Reveal>
          ))}
          <Reveal delay={0.1}>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="card group flex h-full flex-col p-6 transition hover:-translate-y-1 hover:shadow-lift">
              <WhatsAppGlyph className="h-6 w-6 text-leaf-600" />
              <span className="mt-4 text-sm text-slate-500">WhatsApp</span>
              <span className="mt-1 text-lg font-bold text-ink group-hover:text-leaf-700">Start a chat</span>
            </a>
          </Reveal>
          <Reveal delay={0.15}>
            <a href={`mailto:${site.email}`} className="card group flex h-full flex-col p-6 transition hover:-translate-y-1 hover:shadow-lift">
              <Mail className="h-6 w-6 text-brand-600" aria-hidden />
              <span className="mt-4 text-sm text-slate-500">Email</span>
              <span className="mt-1 break-all text-[15px] font-bold text-ink group-hover:text-brand-700">{site.email}</span>
            </a>
          </Reveal>
        </div>
      </section>

      <section className="pb-16">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <h2 className="mb-6 text-2xl font-extrabold">Send an enquiry</h2>
            <EnquiryForm mode="contact" />
          </Reveal>
          <div className="space-y-5 lg:col-span-5">
            <h2 className="text-2xl font-extrabold">Our practices</h2>
            {site.locations.map((l, i) => (
              <Reveal key={l.id} delay={i * 0.06} className="card scroll-mt-28 p-6" id={l.id}>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-leaf-700">{l.name}</p>
                <p className="mt-3 flex gap-2.5 font-semibold"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-pulse-500" aria-hidden />{fullAddress(l)}</p>
                <div className="mt-3 flex gap-2.5 text-sm text-slate-600">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden />
                  {l.hours ? (
                    <ul>{l.hours.map((h) => <li key={h.days}><span className="font-medium text-ink">{h.days}:</span> {h.hours}</li>)}</ul>
                  ) : (
                    <span>Hours to be confirmed — please call ahead.</span>
                  )}
                </div>
                <a href={mapsDirections(l.mapQuery)} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-5"><Navigation className="h-4 w-4" aria-hidden />Get directions</a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="container-x">
          <h2 className="mb-6 text-2xl font-extrabold">Find us on the map</h2>
          <LocationsMap />
        </div>
      </section>
    </>
  );
}
