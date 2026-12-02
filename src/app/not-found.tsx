import Link from "next/link";
import { EcgStroke } from "@/components/Logo";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <EcgStroke className="h-8 w-40" />
      <p className="mt-6 text-sm font-semibold text-leaf-700">404</p>
      <h1 className="mt-2 text-4xl font-extrabold">We couldn&rsquo;t find that page</h1>
      <p className="mt-3 max-w-md text-slate-600">The page may have moved. Head back home or request an appointment.</p>
      <div className="mt-8 flex gap-3"><Link href="/" className="btn-primary">Go home</Link><Link href="/book" className="btn-ghost">Book now</Link></div>
    </section>
  );
}
