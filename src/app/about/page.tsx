import Image from "next/image";
import Link from "next/link";
import { Award, BadgeCheck, CalendarCheck, Heart, Lock, MessageCircle, Scale, Users } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { EcgStroke } from "@/components/Logo";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Dr TK Tshwane",
  description: "Meet Dr TK Tshwane, MBChB (SMU), general practitioner at Wellness Hub in Villieria and Vlakfontein. HPCSA MP1001647, practice number PR1299298.",
  path: "/about",
});

/**
 * Biography — edit these paragraphs to update the doctor's bio.
 * Keep content factual: qualifications, experience and approach only.
 */
const biography = [
  `${site.doctor} is a general practitioner who qualified with an ${site.qualification} from Sefako Makgatho Health Sciences University. Dr Tshwane leads Wellness Hub, a general practice with rooms in Villieria and Vlakfontein.`,
  "The practice covers the full range of everyday primary care — screening, sexual and reproductive health, chronic conditions such as hypertension and diabetes, minor procedures and the documents patients need for work and medication.",
  "Wellness Hub was set up to make healthcare easier to access. That is why the practice offers both walk-in and online consultations, and why it shares practical health education with the community.",
];

const values = [
  { icon: Heart, title: "Compassion", text: "Every patient is treated with warmth, patience and dignity." },
  { icon: Lock, title: "Confidentiality", text: "Your information and your conversations with the doctor stay private." },
  { icon: Scale, title: "Integrity", text: "Honest advice, evidence-based care and no unnecessary treatment." },
  { icon: Users, title: "Accessibility", text: "Walk-in and online options so care fits around your life." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About" title="Meet Dr TK Tshwane" intro="General practitioner and founder of Wellness Hub — where health meets creativity." />

      <section className="section">
        <div className="container-x grid items-start gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm">
              <div aria-hidden className="absolute -bottom-4 -right-4 h-full w-full rounded-[2.5rem] bg-gradient-to-br from-brand-100 to-leaf-100" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-brand-50 shadow-lift">
                <Image src="/images/dr-tk-tshwane.jpg" alt="Portrait of Dr TK Tshwane in scrubs with a stethoscope" fill sizes="(max-width:1024px) 90vw, 400px" className="object-cover object-[50%_20%]" />
              </div>
            </div>
            <dl className="card mx-auto mt-10 max-w-sm divide-y divide-slate-100">
              {[
                { k: "Qualification", v: site.qualification, i: Award },
                { k: "HPCSA registration", v: site.registration.mp, i: BadgeCheck },
                { k: "Practice number", v: site.registration.pr, i: BadgeCheck },
              ].map(({ k, v, i: I }) => (
                <div key={k} className="flex items-center gap-4 px-6 py-4">
                  <I className="h-5 w-5 text-leaf-600" aria-hidden />
                  <dt className="text-sm text-slate-500">{k}</dt>
                  <dd className="ml-auto font-semibold text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow"><EcgStroke className="h-3 w-8" />Biography</p>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Primary care you can rely on</h2>
              <div className="mt-6 space-y-5 text-lg leading-relaxed text-slate-600">
                {biography.map((p) => <p key={p}>{p}</p>)}
              </div>
            </Reveal>

            <Reveal delay={0.05} className="mt-14">
              <h2 className="text-2xl font-extrabold">Our approach to patient care</h2>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {[
                  "We listen first, and explain your diagnosis and options in plain language.",
                  "Decisions about your care are made with you, not for you.",
                  "Sensitive concerns are handled privately and without judgement.",
                  "We refer promptly when a specialist is the right next step.",
                ].map((t) => (
                  <li key={t} className="flex gap-3 rounded-2xl bg-brand-50/70 p-5 text-[15px] text-slate-700">
                    <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" aria-hidden />{t}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section bg-gradient-to-b from-leaf-50/70 to-white">
        <div className="container-x">
          <Reveal className="grid gap-8 rounded-[2rem] bg-brand-700 p-8 text-white sm:p-12 lg:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-leaf-100">Our mission</p>
              <p className="mt-4 font-display text-2xl font-bold leading-snug text-white sm:text-3xl">
                To provide accessible, patient-centred primary healthcare that treats every person with respect — in our rooms and online.
              </p>
            </div>
            <div className="lg:border-l lg:border-white/15 lg:pl-10">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-leaf-100">Our vision</p>
              <p className="mt-4 text-lg leading-relaxed text-brand-100">
                A community where people see a doctor early, understand their health, and feel welcome to ask questions — because healthcare works best when it is approachable.
              </p>
            </div>
          </Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.06} className="card p-6">
                <v.icon className="h-7 w-7 text-leaf-600" aria-hidden />
                <h3 className="mt-4 text-lg font-bold">{v.title}</h3>
                <p className="mt-2 text-[15px] text-slate-600">{v.text}</p>
              </Reveal>
            ))}
          </div>
          <div className="mt-14 text-center">
            <Link href="/book" className="btn-primary px-6 py-3.5"><CalendarCheck className="h-5 w-5" aria-hidden />Book an Appointment</Link>
          </div>
        </div>
      </section>
    </>
  );
}
