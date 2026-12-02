import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Mark, EcgStroke } from "./Logo";
import { nav, site, fullAddress, mapsDirections } from "@/lib/site";
import { services } from "@/lib/services";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-brand-900 text-brand-100">
      <div aria-hidden className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-500 via-leaf-500 to-brand-500" />
      <div className="container-x grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="flex items-center gap-3">
            <span className="rounded-2xl bg-white p-2"><Mark className="h-10 w-auto" /></span>
            <div>
              <p className="font-display text-xl font-extrabold text-white">Wellness Hub</p>
              <p className="text-sm italic text-brand-200">&ldquo;{site.tagline}&rdquo;</p>
            </div>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-brand-200">
            {site.doctor}, {site.qualification}. General practice offering online and walk-in consultations in Villieria and Vlakfontein.
          </p>
          <p className="mt-3 text-xs text-brand-200/80">HPCSA {site.registration.mp} · Practice no. {site.registration.pr}</p>
          <EcgStroke className="mt-6 h-5 w-28 opacity-80" />
        </div>

        <nav aria-label="Footer" className="md:col-span-2">
          <p className="text-sm font-semibold text-white">Explore</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {nav.map((n) => <li key={n.href}><Link href={n.href} className="hover:text-white">{n.label}</Link></li>)}
            <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
          </ul>
        </nav>

        <div className="md:col-span-3">
          <p className="text-sm font-semibold text-white">Popular services</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {services.filter((s) => s.featured).map((s) => (
              <li key={s.slug}><Link href={`/services#${s.slug}`} className="hover:text-white">{s.title}</Link></li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <p className="text-sm font-semibold text-white">Contact</p>
          <ul className="mt-4 space-y-3 text-sm">
            {site.phones.map((p) => (
              <li key={p.tel}><a href={`tel:${p.tel}`} className="inline-flex items-center gap-2 hover:text-white"><Phone className="h-4 w-4 text-leaf-500" aria-hidden />{p.display}</a></li>
            ))}
            <li><a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 break-all hover:text-white"><Mail className="h-4 w-4 shrink-0 text-leaf-500" aria-hidden />{site.email}</a></li>
            {site.locations.map((l) => (
              <li key={l.id}>
                <a href={mapsDirections(l.mapQuery)} target="_blank" rel="noopener noreferrer" className="inline-flex gap-2 hover:text-white">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-leaf-500" aria-hidden />
                  <span><span className="font-semibold text-white">{l.shortName}:</span> {fullAddress(l)}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-xs text-brand-200/80 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {site.name}. All rights reserved.</p>
          <p>Information on this website is for general education and does not replace a consultation. In an emergency, call 10177 or 112.</p>
        </div>
      </div>
    </footer>
  );
}
