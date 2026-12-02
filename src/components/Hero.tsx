"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { BadgeCheck, CalendarCheck, MapPin, Video } from "lucide-react";
import { WhatsAppGlyph } from "./WhatsAppFloat";
import { site, whatsappLink } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(1200px_500px_at_80%_-10%,#DCE7F8_0%,transparent_60%),radial-gradient(800px_400px_at_0%_110%,#D8EFDC_0%,transparent_55%)]">
      <div className="container-x grid items-center gap-14 pb-16 pt-12 sm:pt-16 lg:grid-cols-12 lg:pb-24 lg:pt-20">
        <div className="lg:col-span-7">
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease }}
            className="inline-flex items-center gap-2 rounded-full border border-leaf-100 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-leaf-700 shadow-soft">
            <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-leaf-500 opacity-60 motion-reduce:hidden" /><span className="relative h-2 w-2 rounded-full bg-leaf-500" /></span>
            Online &amp; walk-in consultations · Villieria &amp; Vlakfontein
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.08, ease }}
            className="mt-6 text-[2.7rem] font-extrabold leading-[1.02] sm:text-6xl lg:text-[4.1rem]">
            Your Health.<br />
            <span className="relative inline-block text-brand-600">
              Our Priority.
              <svg aria-hidden viewBox="0 0 300 24" className="absolute -bottom-3 left-0 w-full" fill="none">
                <motion.path d="M0 14h110l10-10 12 18 12-20 10 12h146" stroke="#E12A2A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
                  initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.4, delay: 0.5, ease: "easeInOut" }} />
              </svg>
            </span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.16, ease }}
            className="mt-8 max-w-xl text-lg leading-relaxed text-slate-600">
            {site.doctor} and the Wellness Hub team offer accessible, patient-centred general practice care — from screening and chronic care to minor procedures — at our Villieria and Vlakfontein practices, in person or online.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.24, ease }} className="mt-8 flex flex-wrap gap-3">
            <Link href="/book" className="btn-primary px-6 py-3.5 text-[15px]"><CalendarCheck className="h-5 w-5" aria-hidden />Book an Appointment</Link>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-wa px-6 py-3.5 text-[15px]"><WhatsAppGlyph className="h-5 w-5" />WhatsApp Us</a>
          </motion.div>
          <motion.ul initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-600">
            <li className="flex items-center gap-2"><BadgeCheck className="h-4 w-4 text-leaf-600" aria-hidden />{site.qualification}</li>
            <li className="flex items-center gap-2"><BadgeCheck className="h-4 w-4 text-leaf-600" aria-hidden />HPCSA {site.registration.mp}</li>
            <li className="flex items-center gap-2"><BadgeCheck className="h-4 w-4 text-leaf-600" aria-hidden />Practice no. {site.registration.pr}</li>
          </motion.ul>
        </div>

        <div className="relative mx-auto w-full max-w-[320px] sm:max-w-[420px] lg:col-span-5">
          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.1, ease }} className="relative">
            {/* capsule frame echoing the Wellness Hub pill mark */}
            <div aria-hidden className="absolute -inset-3 rounded-[999px] bg-gradient-to-b from-brand-600 from-50% to-leaf-600 to-50%" />
            <div aria-hidden className="absolute -inset-3 rounded-[999px] ring-1 ring-inset ring-white/40" />
            <div className="relative aspect-[3/4.4] overflow-hidden rounded-[999px] border-[6px] border-white bg-brand-50">
              <Image src="/images/dr-tk-tshwane.jpg" alt="Dr TK Tshwane, general practitioner at Wellness Hub, in blue scrubs with a stethoscope" fill priority
                sizes="(max-width: 1024px) 80vw, 420px" className="object-cover object-[50%_20%]" />
            </div>
            <span aria-hidden className="absolute -top-1 right-8 grid h-14 w-14 place-items-center rounded-full bg-white shadow-lift">
              <svg viewBox="0 0 24 24" className="h-7 w-7"><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" fill="#E12A2A" /></svg>
            </span>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.6, ease }}
            className="absolute -left-4 bottom-24 flex items-center gap-3 rounded-2xl bg-white/95 p-3.5 pr-5 shadow-lift backdrop-blur sm:-left-12">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-leaf-50 text-leaf-700"><MapPin className="h-5 w-5" aria-hidden /></span>
            <span className="text-sm leading-tight"><span className="block font-bold text-ink">Two practices</span><span className="text-slate-500">Villieria · Vlakfontein</span></span>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.75, ease }}
            className="absolute -right-3 bottom-6 flex items-center gap-3 rounded-2xl bg-white/95 p-3.5 pr-5 shadow-lift backdrop-blur sm:-right-8">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600"><Video className="h-5 w-5" aria-hidden /></span>
            <span className="text-sm leading-tight"><span className="block font-bold text-ink">Online consults</span><span className="text-slate-500">See the doctor from home</span></span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
