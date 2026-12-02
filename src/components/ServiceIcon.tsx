import {
  Ribbon, Wind, Users, Microscope, ShieldCheck, Stethoscope, HeartPulse, Thermometer,
  Droplets, HeartHandshake, Flower2, Bandage, FileCheck2, Pill, Send, type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  Ribbon, Wind, Users, Microscope, ShieldCheck, Stethoscope, HeartPulse, Thermometer,
  Droplets, HeartHandshake, Flower2, Bandage, FileCheck2, Pill, Send,
};

export default function ServiceIcon({ name, className }: { name: string; className?: string }) {
  const Icon = map[name] ?? Stethoscope;
  return <Icon className={className} strokeWidth={1.75} aria-hidden />;
}
