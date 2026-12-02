"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import { site, fullAddress, mapsDirections, mapsEmbed } from "@/lib/site";

export default function LocationsMap({ compact = false }: { compact?: boolean }) {
  const [active, setActive] = useState(site.locations[0].id);
  const loc = site.locations.find((l) => l.id === active)!;

  return (
    <div className="card overflow-hidden">
      <div role="tablist" aria-label="Choose a practice" className="flex gap-1 border-b border-slate-100 bg-slate-50/70 p-1.5">
        {site.locations.map((l) => (
          <button key={l.id} role="tab" id={`tab-${l.id}`} aria-selected={active === l.id} aria-controls={`panel-${l.id}`} onClick={() => setActive(l.id)}
            className={`relative flex-1 rounded-2xl px-4 py-2.5 text-sm font-semibold transition-colors ${active === l.id ? "text-brand-700" : "text-slate-500 hover:text-ink"}`}>
            {active === l.id && <motion.span layoutId="loc-tab" className="absolute inset-0 -z-0 rounded-2xl bg-white shadow-soft" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
            <span className="relative">{l.shortName}</span>
          </button>
        ))}
      </div>
      <div className={`grid ${compact ? "" : "lg:grid-cols-5"}`}>
        <AnimatePresence mode="wait">
          <motion.div key={loc.id} id={`panel-${loc.id}`} role="tabpanel" aria-labelledby={`tab-${loc.id}`}
            initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.22 }}
            className={`space-y-5 p-6 sm:p-7 ${compact ? "" : "lg:col-span-2"}`}>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-leaf-700">{loc.name}</p>
              <p className="mt-2 flex gap-2.5 text-lg font-semibold text-ink"><MapPin className="mt-1 h-5 w-5 shrink-0 text-pulse-500" aria-hidden />{fullAddress(loc)}</p>
            </div>
            <div className="flex gap-2.5 text-sm text-slate-600">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden />
              {loc.hours ? (
                <ul className="space-y-1">{loc.hours.map((h) => <li key={h.days}><span className="font-medium text-ink">{h.days}:</span> {h.hours}</li>)}</ul>
              ) : (
                <p>Operating hours will be published soon. Please call or WhatsApp before visiting to confirm the doctor&rsquo;s availability.</p>
              )}
            </div>
            <div className="flex flex-wrap gap-2.5">
              <a href={mapsDirections(loc.mapQuery)} target="_blank" rel="noopener noreferrer" className="btn-primary"><Navigation className="h-4 w-4" aria-hidden />Get directions</a>
              <a href={`tel:${site.phones[0].tel}`} className="btn-ghost"><Phone className="h-4 w-4" aria-hidden />Call</a>
            </div>
          </motion.div>
        </AnimatePresence>
        <div className={`relative min-h-[300px] bg-brand-50 ${compact ? "" : "lg:col-span-3 lg:min-h-[380px]"}`}>
          <iframe key={loc.id} title={`Map showing ${loc.name}`} src={mapsEmbed(loc.mapQuery)} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full border-0" allowFullScreen />
        </div>
      </div>
    </div>
  );
}
