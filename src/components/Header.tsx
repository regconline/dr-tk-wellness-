"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone, CalendarCheck } from "lucide-react";
import Logo from "./Logo";
import { nav, site } from "@/lib/site";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const phone = site.phones[0];

  return (
    <header className={`sticky top-0 z-40 transition-all duration-300 ${scrolled ? "border-b border-slate-200/70 bg-white/85 shadow-[0_6px_24px_-18px_rgba(15,27,45,.4)] backdrop-blur-md" : "bg-white"}`}>
      <div className="hidden border-b border-slate-100 bg-brand-800 text-brand-100 md:block">
        <div className="container-x flex h-9 items-center justify-between text-xs">
          <p>{site.qualification} · {site.registration.mp} · {site.registration.pr}</p>
          <div className="flex items-center gap-5">
            <span>Online &amp; walk-in consultations · Villieria &amp; Vlakfontein</span>
            <a href={`tel:${phone.tel}`} className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-leaf-100">
              <Phone className="h-3.5 w-3.5" aria-hidden />{phone.display}
            </a>
          </div>
        </div>
      </div>
      <div className="container-x flex h-[72px] items-center justify-between gap-6">
        <Logo />
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.filter((n) => n.href !== "/book").map((n) => (
              <li key={n.href}>
                <Link href={n.href} aria-current={isActive(n.href) ? "page" : undefined}
                  className={`relative rounded-full px-4 py-2 text-[15px] font-medium transition-colors ${isActive(n.href) ? "text-brand-700" : "text-slate-600 hover:text-brand-700"}`}>
                  {isActive(n.href) && (
                    <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-brand-50" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                  )}
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/book" className="btn-primary hidden sm:inline-flex"><CalendarCheck className="h-4 w-4" aria-hidden />Book Now</Link>
          <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 text-ink transition hover:bg-brand-50 lg:hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={open ? "x" : "m"} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.18 }}>
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div id="mobile-nav" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden border-t border-slate-100 bg-white lg:hidden">
            <nav aria-label="Mobile" className="container-x py-4">
              <ul className="space-y-1">
                {nav.map((n, i) => (
                  <motion.li key={n.href} initial={{ x: -12, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.04 * i }}>
                    <Link href={n.href} className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-base font-semibold ${isActive(n.href) ? "bg-brand-50 text-brand-700" : "text-ink hover:bg-slate-50"}`}>
                      {n.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-4 grid grid-cols-2 gap-3 pb-2">
                {site.phones.map((p) => (
                  <a key={p.tel} href={`tel:${p.tel}`} className="btn-ghost"><Phone className="h-4 w-4" aria-hidden />{p.display}</a>
                ))}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
