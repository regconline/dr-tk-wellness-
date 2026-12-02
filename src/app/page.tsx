import Link from "next/link";
import { ArrowRight, Building2, CalendarCheck, Clock, FileText, HandHeart, Lock, MapPin, MessageCircle, Phone, Stethoscope, Video } from "lucide-react";
import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import ServiceCard from "@/components/ServiceCard";
import LocationsMap from "@/components/LocationsMap";
import BlogCard from "@/components/BlogCard";
import { EcgStroke } from "@/components/Logo";
import { WhatsAppGlyph } from "@/components/WhatsAppFloat";
import { services } from "@/lib/services";
import { posts } from "@/lib/blog";
import { site, fullAddress, mapsDirections, whatsappLink } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "GP in Villieria & Vlakfontein, Pretoria",
  description:
    "Dr TK Tshwane – Wellness Hub offers online and walk-in GP consultations in Villieria and Vlakfontein: HIV and TB screening, family planning, chronic care, IV drips, Pap smears, medical certificates and more.",
  path: "/",
});

const reasons = [
  { icon: HandHeart, title: "Patient-centred care", text: "We take time to listen, explain your options in plain language and agree on a plan together." },
  { icon: Lock, title: "Confidential and respectful", text: "Sensitive concerns — sexual health, HIV, family planning — are handled privately and without judgement." },
  { icon: Building2, title: "Two convenient practices", text: "Visit us in Villieria or Vlakfontein, whichever is closer to home or work." },
  { icon: Stethoscope, title: "Broad general practice", text: "Screening, chronic care, minor procedures and documents under one roof, with referral when you need a specialist." },
];

export default function Home() {
  const featured = services.filter((s) => s.featured);
  return (
    <>
      <Hero />

      {/* Locations strip */}
      <section aria-label="Our practices" className="relative z-10 -mt-4">
        <div className="container-x grid gap-4 md:grid-cols-2">
          {site.locations.map((l, i) => (
            <Reveal key={l.id} delay={i * 0.08}>
              <div className="card flex items-center justify-between gap-4 p-5 sm:p-6">
                <div className="flex items-start gap-4">
                  <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl ${i ? "bg-leaf-50 text-leaf-700" : "bg-brand-50 text-brand-600"}`}><MapPin className="h-6 w-6" aria-hidden /></span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">{l.shortName} practice</p>
                    <p className="mt-1 font-semibold text-ink">{fullAddress(l)}</p>
                  </div>
                </div>
                <a href={mapsDirections(l.mapQuery)} target="_blank" rel="noopener noreferrer" aria-label={`Directions to ${l.name}`}
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-slate-200 text-brand-600 transition hover:border-brand-500 hover:bg-brand-50">
                  <ArrowRight className="h-5 w-5 -rotate-45" aria-hidden />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="section">
        <div className="container-x">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow"><EcgStroke className="h-3 w-8" />Our services</p>
              <h2 className="mt-3 max-w-xl text-3xl font-extrabold sm:text-4xl">Everyday healthcare, done properly</h2>
            </div>
            <Link href="/services" className="btn-ghost self-start md:self-auto">View all 15 services <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((s, i) => <ServiceCard key={s.slug} s={s} index={i} />)}
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="section bg-gradient-to-b from-brand-50/70 to-white">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow"><EcgStroke className="h-3 w-8" />Why Wellness Hub</p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">A practice that makes healthcare feel approachable</h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              Our tagline — <em>&ldquo;{site.tagline}&rdquo;</em> — reflects how we work: sound clinical medicine, delivered in a way that fits real lives, with online and walk-in options.
            </p>
            <div className="mt-8 rounded-3xl bg-brand-700 p-6 text-white">
              <p className="text-sm text-brand-100">Registered practitioner</p>
              <p className="mt-1 font-display text-xl font-bold">{site.doctor}, {site.qualification}</p>
              <p className="mt-3 text-sm text-brand-100">HPCSA {site.registration.mp} · Practice no. {site.registration.pr}</p>
              <Link href="/about" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-white underline-offset-4 hover:underline">Meet the doctor <ArrowRight className="h-4 w-4" aria-hidden /></Link>
            </div>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {reasons.map((r, i) => (
              <Reveal key={r.title} delay={i * 0.07} className="card p-6 sm:p-7">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-white text-leaf-700 ring-1 ring-leaf-100"><r.icon className="h-5 w-5" aria-hidden /></span>
                <h3 className="mt-5 text-lg font-bold">{r.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{r.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Online & walk-in */}
      <section className="section">
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center">Two ways to be seen</p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Online or walk-in — your choice</h2>
          </Reveal>
          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            <Reveal className="card relative overflow-hidden p-7 sm:p-9">
              <span aria-hidden className="absolute right-0 top-0 h-32 w-32 rounded-bl-[80px] bg-brand-50" />
              <Building2 className="relative h-9 w-9 text-brand-600" aria-hidden />
              <h3 className="mt-5 text-2xl font-bold">Walk-in consultations</h3>
              <p className="mt-3 text-slate-600">Come to either practice without an appointment. Patients are seen in order of arrival, with urgent cases prioritised.</p>
              <ul className="mt-6 space-y-3 text-[15px]">
                {["Bring your ID and medical aid card, if you have one", "Bring a list of any medication you take", "Booking ahead helps reduce your waiting time"].map((t) => (
                  <li key={t} className="flex gap-3"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-leaf-600" aria-hidden />{t}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.08} className="card relative overflow-hidden bg-brand-700 p-7 text-white sm:p-9">
              <span aria-hidden className="absolute right-0 top-0 h-32 w-32 rounded-bl-[80px] bg-white/10" />
              <Video className="relative h-9 w-9 text-leaf-100" aria-hidden />
              <h3 className="mt-5 text-2xl font-bold text-white">Online consultations</h3>
              <p className="mt-3 text-brand-100">Suitable for follow-ups, results, script queries and many minor concerns. If you need to be examined, we will ask you to come in.</p>
              <ol className="mt-6 space-y-3 text-[15px]">
                {[
                  { i: MessageCircle, t: "Request a slot via the booking form or WhatsApp" },
                  { i: CalendarCheck, t: "The practice confirms your time and how to join" },
                  { i: FileText, t: "Consult with the doctor; documents sent if appropriate" },
                ].map(({ i: I, t }) => (
                  <li key={t} className="flex gap-3"><I className="mt-0.5 h-4 w-4 shrink-0 text-leaf-100" aria-hidden />{t}</li>
                ))}
              </ol>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/book?type=online" className="btn bg-white text-brand-700 hover:bg-brand-50">Request online consult</Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Blog */}
      <section className="section bg-slate-50/70">
        <div className="container-x">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow"><EcgStroke className="h-3 w-8" />Health education</p>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">From the Wellness Hub blog</h2>
            </div>
            <Link href="/blog" className="btn-ghost self-start md:self-auto">All articles <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {posts.slice(0, 3).map((p, i) => <Reveal key={p.slug} delay={i * 0.07}><BlogCard post={p} /></Reveal>)}
          </div>
        </div>
      </section>

      {/* Contact & map */}
      <section className="section">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <p className="eyebrow"><EcgStroke className="h-3 w-8" />Visit or contact us</p>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">We&rsquo;re here for you</h2>
              <p className="mt-4 text-slate-600">Walk in, or book online. Call, WhatsApp or email the practice with any question.</p>
              <ul className="mt-8 space-y-3">
                {site.phones.map((p) => (
                  <li key={p.tel}>
                    <a href={`tel:${p.tel}`} className="flex items-center gap-3 rounded-2xl border border-slate-200 p-4 font-semibold transition hover:border-brand-500 hover:bg-brand-50">
                      <Phone className="h-5 w-5 text-brand-600" aria-hidden />{p.display}<span className="ml-auto text-xs font-medium text-slate-500">{p.label}</span>
                    </a>
                  </li>
                ))}
                <li>
                  <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-2xl border border-slate-200 p-4 font-semibold transition hover:border-leaf-500 hover:bg-leaf-50">
                    <WhatsAppGlyph className="h-5 w-5 text-leaf-600" />WhatsApp the practice
                  </a>
                </li>
              </ul>
            </Reveal>
            <Reveal delay={0.08} className="lg:col-span-8"><LocationsMap /></Reveal>
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section className="pb-20">
        <div className="container-x">
          <Reveal className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-600 to-brand-800 px-7 py-12 text-center text-white sm:px-14 sm:py-16">
            <svg aria-hidden viewBox="0 0 1200 120" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-14 w-full opacity-20">
              <path d="M0 70h420l24-50 30 90 32-100 26 60h668" stroke="white" strokeWidth="3" fill="none" />
            </svg>
            <h2 className="relative text-3xl font-extrabold text-white sm:text-4xl">Ready to see the doctor?</h2>
            <p className="relative mx-auto mt-4 max-w-xl text-brand-100">Request an appointment online — the practice will contact you to confirm a time.</p>
            <div className="relative mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/book" className="btn bg-white px-6 py-3.5 text-brand-700 hover:bg-brand-50"><CalendarCheck className="h-5 w-5" aria-hidden />Book an Appointment</Link>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-wa px-6 py-3.5"><WhatsAppGlyph className="h-5 w-5" />WhatsApp</a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
