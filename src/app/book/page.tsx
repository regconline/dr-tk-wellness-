import { Suspense } from "react";
import { CalendarCheck, Clock, Phone, ShieldCheck } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import EnquiryForm from "@/components/EnquiryForm";
import BookingClient from "./BookingClient";
import { WhatsAppGlyph } from "@/components/WhatsAppFloat";
import { site, whatsappLink } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Book an Appointment",
  description: "Request an appointment with Dr TK Tshwane at Wellness Hub in Villieria or Vlakfontein, or book an online consultation. The practice will contact you to confirm.",
  path: "/book",
});

export default function BookPage() {
  return (
    <>
      <PageHero eyebrow="Book now" title="Request an appointment"
        intro="Tell us when suits you and the practice will contact you to confirm. Prefer to chat? Book on WhatsApp instead." />
      <section className="py-14 sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <Suspense fallback={<EnquiryForm mode="booking" />}>
              <BookingClient />
            </Suspense>
          </Reveal>
          <aside className="space-y-5 lg:col-span-4">
            <Reveal delay={0.06} className="card overflow-hidden">
              <div className="bg-leaf-600 p-6 text-white">
                <WhatsAppGlyph className="h-8 w-8" />
                <h2 className="mt-3 text-xl font-bold text-white">Book on WhatsApp</h2>
                <p className="mt-1 text-sm text-leaf-100">Quick, and you can send photos of referral letters or scripts.</p>
              </div>
              <div className="p-6">
                <a href={whatsappLink("Hello Wellness Hub, I would like to book an appointment with Dr TK Tshwane.")} target="_blank" rel="noopener noreferrer" className="btn-wa w-full">
                  <WhatsAppGlyph className="h-4 w-4" />{site.phones[0].display}
                </a>
              </div>
            </Reveal>
            <Reveal delay={0.1} className="card space-y-4 p-6">
              <h2 className="text-lg font-bold">How booking works</h2>
              <ol className="space-y-4 text-sm text-slate-600">
                <li className="flex gap-3"><CalendarCheck className="h-5 w-5 shrink-0 text-brand-600" aria-hidden />Send your request with a preferred date and time.</li>
                <li className="flex gap-3"><Phone className="h-5 w-5 shrink-0 text-brand-600" aria-hidden />The practice contacts you to confirm. Your appointment is only booked once confirmed.</li>
                <li className="flex gap-3"><Clock className="h-5 w-5 shrink-0 text-brand-600" aria-hidden />Walk-ins remain welcome at both practices.</li>
                <li className="flex gap-3"><ShieldCheck className="h-5 w-5 shrink-0 text-brand-600" aria-hidden />Your details are used only to respond to your request.</li>
              </ol>
            </Reveal>
            <Reveal delay={0.14} className="rounded-3xl border border-red-100 bg-red-50 p-6 text-sm text-red-900">
              <p className="font-semibold">Medical emergency?</p>
              <p className="mt-1">Do not use this form. Call <a href="tel:10177" className="font-semibold underline">10177</a> or <a href="tel:112" className="font-semibold underline">112</a>, or go to your nearest emergency unit.</p>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}
