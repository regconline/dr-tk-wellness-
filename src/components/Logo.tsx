import Link from "next/link";

export function Mark({ className = "h-11 w-auto" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/images/wellness-hub-mark.svg" alt="" aria-hidden className={className} width={96} height={150} />
  );
}

export function EcgStroke({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 24" className={className} fill="none" aria-hidden>
      <path d="M0 14h40l5-9 6 17 6-20 5 12h58" stroke="#E12A2A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label="Dr TK Tshwane – Wellness Hub, home">
      <Mark className="h-11 w-auto transition-transform duration-300 group-hover:-rotate-6" />
      <span className="leading-none">
        <span className={`block font-display text-[19px] font-extrabold ${light ? "text-white" : "text-brand-600"}`}>
          Wellness <span className={light ? "text-leaf-100" : "text-brand-600"}>Hub</span>
        </span>
        <span className={`mt-1 flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] ${light ? "text-brand-100" : "text-slate-500"}`}>
          Dr TK Tshwane
          <EcgStroke className="h-2.5 w-10" />
        </span>
      </span>
    </Link>
  );
}
