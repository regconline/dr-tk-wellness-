"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import ServiceIcon from "./ServiceIcon";
import type { Service } from "@/lib/services";

export default function ServiceCard({ s, index = 0, showDetails = false }: { s: Service; index?: number; showDetails?: boolean }) {
  const tone = index % 3 === 1 ? "leaf" : "brand";
  return (
    <motion.article id={s.slug}
      initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      className="group card relative flex scroll-mt-32 flex-col overflow-hidden p-6 transition-shadow duration-300 hover:shadow-lift sm:p-7">
      <span aria-hidden className={`absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100 ${tone === "leaf" ? "bg-leaf-500" : "bg-brand-500"}`} />
      <span className={`grid h-12 w-12 place-items-center rounded-2xl ${tone === "leaf" ? "bg-leaf-50 text-leaf-700" : "bg-brand-50 text-brand-600"}`}>
        <ServiceIcon name={s.icon} className="h-6 w-6" />
      </span>
      <h3 className="mt-5 text-lg font-bold leading-snug">{s.title}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{s.summary}</p>
      {showDetails && (
        <ul className="mt-4 space-y-2 text-sm text-slate-600">
          {s.details.map((d) => (
            <li key={d} className="flex gap-2"><span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-leaf-500" />{d}</li>
          ))}
        </ul>
      )}
      <div className="mt-auto pt-6">
        <Link href={`/book?service=${s.slug}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-800" aria-label={`Request an appointment for ${s.title}`}>
          Request appointment <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
        </Link>
      </div>
    </motion.article>
  );
}
