import { Activity, Flower2, HeartPulse, ShieldCheck, Stethoscope, Users } from "lucide-react";
import type { BlogCategory } from "@/lib/blog";

const styles: Record<BlogCategory, { bg: string; icon: typeof Activity; fg: string }> = {
  "General Health": { bg: "from-brand-600 to-brand-800", icon: Stethoscope, fg: "text-brand-100" },
  "Men's Health": { bg: "from-brand-800 to-brand-900", icon: ShieldCheck, fg: "text-brand-200" },
  "Women's Health": { bg: "from-leaf-600 to-leaf-700", icon: Flower2, fg: "text-leaf-100" },
  "Chronic Conditions": { bg: "from-brand-500 to-brand-700", icon: HeartPulse, fg: "text-brand-100" },
  "Sexual Health": { bg: "from-leaf-500 to-brand-600", icon: Users, fg: "text-leaf-100" },
  "Preventative Healthcare": { bg: "from-leaf-700 to-brand-800", icon: Activity, fg: "text-leaf-100" },
};

export default function BlogCover({ category, className = "" }: { category: BlogCategory; className?: string }) {
  const s = styles[category];
  const Icon = s.icon;
  return (
    <div role="img" aria-label={`${category} illustration`} className={`relative overflow-hidden bg-gradient-to-br ${s.bg} ${className}`}>
      <svg aria-hidden viewBox="0 0 400 200" preserveAspectRatio="none" className="absolute inset-0 h-full w-full opacity-25">
        <path d="M0 120h120l14-40 18 80 20-110 16 70h212" stroke="white" strokeWidth="3" fill="none" strokeLinejoin="round" />
      </svg>
      <div aria-hidden className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-white/10" />
      <Icon aria-hidden strokeWidth={1.25} className={`absolute bottom-5 right-6 h-16 w-16 ${s.fg}`} />
      <span className="absolute left-5 top-5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur">{category}</span>
    </div>
  );
}
