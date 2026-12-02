"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CircleCheck, Loader2, Send } from "lucide-react";
import Link from "next/link";
import { site, whatsappLink } from "@/lib/site";
import { services } from "@/lib/services";
import { WhatsAppGlyph } from "./WhatsAppFloat";

type Mode = "booking" | "contact";
type Values = Record<string, string>;
type Errors = Partial<Record<string, string>>;

const timeSlots = ["Morning", "Midday", "Afternoon", "Any time"];

const phoneOk = (v: string) => /^(\+?27|0)[\s-]?\d{2}[\s-]?\d{3}[\s-]?\d{4}$/.test(v.replace(/[()]/g, "").trim());
const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

export default function EnquiryForm({ mode, initialService, initialType }: { mode: Mode; initialService?: string; initialType?: string }) {
  const startedAt = useRef<number>(Date.now());
  const today = useMemo(() => new Date().toISOString().slice(0, 10), []);
  const initialTitle = services.find((s) => s.slug === initialService)?.title ?? "";

  const [values, setValues] = useState<Values>({
    name: "", phone: "", email: "", date: "", time: "", service: initialTitle,
    location: initialType === "online" ? "Online consultation" : "", message: "", consent: "", company: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  useEffect(() => { startedAt.current = Date.now(); }, []);

  const set = (k: string, v: string) => {
    setValues((s) => ({ ...s, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  function validate(v: Values): Errors {
    const e: Errors = {};
    if (v.name.trim().length < 2) e.name = "Please enter your full name.";
    if (!phoneOk(v.phone)) e.phone = "Enter a valid South African number, e.g. 061 459 9227.";
    if (mode === "contact" || v.email.trim()) { if (!emailOk(v.email)) e.email = "Enter a valid email address."; }
    if (mode === "booking") {
      if (!v.date) e.date = "Choose a preferred date.";
      else if (v.date < today) e.date = "The date can’t be in the past.";
      if (!v.time) e.time = "Choose a preferred time of day.";
      if (!v.service) e.service = "Select the service you need.";
      if (!v.location) e.location = "Choose a practice or online consultation.";
    } else if (v.message.trim().length < 10) e.message = "Please tell us a little more (at least 10 characters).";
    if (!v.consent) e.consent = "Please confirm you agree to us using your details to respond.";
    return e;
  }

  const summary = () => {
    const lines = mode === "booking"
      ? [`Appointment request – ${site.shortName}`, `Name: ${values.name}`, `Phone: ${values.phone}`, values.email && `Email: ${values.email}`,
         `Service: ${values.service}`, `Practice: ${values.location}`, `Preferred date: ${values.date}`, `Preferred time: ${values.time}`, values.message && `Message: ${values.message}`]
      : [`Enquiry – ${site.shortName}`, `Name: ${values.name}`, `Phone: ${values.phone}`, `Email: ${values.email}`, `Message: ${values.message}`];
    return lines.filter(Boolean).join("\n");
  };

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validate(values);
    setErrors(e);
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0];
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    // Spam protection: honeypot field and minimum fill time
    if (values.company || Date.now() - startedAt.current < 2500) { setStatus("sent"); return; }

    setStatus("sending");
    try {
      const payload: Record<string, string> = {
        _subject: mode === "booking" ? `New appointment request: ${values.name}` : `New website enquiry: ${values.name}`,
        _template: "table",
        _captcha: "false",
        _honey: "",
        "Request type": mode === "booking" ? "Appointment request" : "General enquiry",
        Name: values.name, Phone: values.phone, Email: values.email || "—",
        ...(mode === "booking" ? { Service: values.service, Practice: values.location, "Preferred date": values.date, "Preferred time": values.time } : {}),
        Message: values.message || "—",
        "POPIA consent": "Yes",
      };
      const res = await fetch(`https://formsubmit.co/ajax/${site.email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || String(data.success) !== "true") throw new Error(data.message || "Submission failed");
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  const err = (k: string) => errors[k] && (
    <p id={`e-${k}`} className="mt-1.5 flex items-center gap-1.5 text-sm text-pulse-600"><AlertCircle className="h-4 w-4" aria-hidden />{errors[k]}</p>
  );
  const aria = (k: string) => ({ id: `f-${k}`, "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `e-${k}` : undefined });
  const cls = (k: string) => `field ${errors[k] ? "field-error" : ""}`;

  return (
    <AnimatePresence mode="wait">
      {status === "sent" ? (
        <motion.div key="ok" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} role="status" aria-live="polite"
          className="card flex flex-col items-center p-10 text-center">
          <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
            className="grid h-16 w-16 place-items-center rounded-full bg-leaf-50 text-leaf-600"><CircleCheck className="h-9 w-9" aria-hidden /></motion.span>
          <h2 className="mt-6 text-2xl font-extrabold">{mode === "booking" ? "Request received" : "Message sent"}</h2>
          <p className="mt-3 max-w-md text-slate-600">
            {mode === "booking"
              ? "Thank you. Your appointment is not yet confirmed — the practice will contact you by phone or WhatsApp to confirm a date and time."
              : "Thank you for getting in touch. The practice will reply as soon as possible."}
          </p>
          <p className="mt-4 text-sm text-slate-500">If your concern is urgent, please call <a className="font-semibold text-brand-600" href={`tel:${site.phones[0].tel}`}>{site.phones[0].display}</a>. In an emergency, call 10177 or 112.</p>
          <Link href="/" className="btn-ghost mt-8">Back to home</Link>
        </motion.div>
      ) : (
        <motion.form key="form" onSubmit={onSubmit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="card space-y-5 p-6 sm:p-8" aria-label={mode === "booking" ? "Appointment request form" : "Enquiry form"}>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="f-name" className="field-label">Full name <span className="text-pulse-500">*</span></label>
              <input {...aria("name")} className={cls("name")} autoComplete="name" value={values.name} onChange={(e) => set("name", e.target.value)} placeholder="e.g. Thabo Mokoena" />
              {err("name")}
            </div>
            <div>
              <label htmlFor="f-phone" className="field-label">Phone number <span className="text-pulse-500">*</span></label>
              <input {...aria("phone")} className={cls("phone")} type="tel" inputMode="tel" autoComplete="tel" value={values.phone} onChange={(e) => set("phone", e.target.value)} placeholder="061 459 9227" />
              {err("phone")}
            </div>
            <div>
              <label htmlFor="f-email" className="field-label">Email {mode === "contact" ? <span className="text-pulse-500">*</span> : <span className="font-normal text-slate-400">(optional)</span>}</label>
              <input {...aria("email")} className={cls("email")} type="email" autoComplete="email" value={values.email} onChange={(e) => set("email", e.target.value)} placeholder="you@example.com" />
              {err("email")}
            </div>

            {mode === "booking" && (
              <>
                <div>
                  <label htmlFor="f-service" className="field-label">Service required <span className="text-pulse-500">*</span></label>
                  <select {...aria("service")} className={cls("service")} value={values.service} onChange={(e) => set("service", e.target.value)}>
                    <option value="">Select a service…</option>
                    {services.map((s) => <option key={s.slug} value={s.title}>{s.title}</option>)}
                    <option value="Other / not sure">Other / not sure</option>
                  </select>
                  {err("service")}
                </div>
                <div>
                  <label htmlFor="f-location" className="field-label">Practice <span className="text-pulse-500">*</span></label>
                  <select {...aria("location")} className={cls("location")} value={values.location} onChange={(e) => set("location", e.target.value)}>
                    <option value="">Choose…</option>
                    {site.locations.map((l) => <option key={l.id} value={`${l.shortName} practice`}>{l.shortName} practice</option>)}
                    <option value="Online consultation">Online consultation</option>
                  </select>
                  {err("location")}
                </div>
                <div>
                  <label htmlFor="f-date" className="field-label">Preferred date <span className="text-pulse-500">*</span></label>
                  <input {...aria("date")} className={cls("date")} type="date" min={today} value={values.date} onChange={(e) => set("date", e.target.value)} />
                  {err("date")}
                </div>
                <fieldset>
                  <legend className="field-label">Preferred time <span className="text-pulse-500">*</span></legend>
                  <div id="f-time" tabIndex={-1} className="grid grid-cols-2 gap-2" aria-describedby={errors.time ? "e-time" : undefined}>
                    {timeSlots.map((t) => (
                      <label key={t} className={`cursor-pointer rounded-xl border px-3 py-2.5 text-center text-sm font-medium transition ${values.time === t ? "border-brand-500 bg-brand-50 text-brand-700" : "border-slate-300 text-slate-600 hover:border-brand-200"}`}>
                        <input type="radio" name="time" value={t} className="sr-only" checked={values.time === t} onChange={() => set("time", t)} />{t}
                      </label>
                    ))}
                  </div>
                  {err("time")}
                </fieldset>
              </>
            )}

            <div className="sm:col-span-2">
              <label htmlFor="f-message" className="field-label">{mode === "booking" ? <>Additional message <span className="font-normal text-slate-400">(optional)</span></> : <>Your message <span className="text-pulse-500">*</span></>}</label>
              <textarea {...aria("message")} className={`${cls("message")} min-h-[120px]`} value={values.message} onChange={(e) => set("message", e.target.value)} maxLength={1200}
                placeholder={mode === "booking" ? "Anything the practice should know? Please don’t include detailed medical history." : "How can we help?"} />
              {err("message")}
            </div>

            {/* Honeypot — hidden from people, visible to bots */}
            <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
              <label htmlFor="f-company">Company</label>
              <input id="f-company" tabIndex={-1} autoComplete="off" value={values.company} onChange={(e) => set("company", e.target.value)} />
            </div>

            <div className="sm:col-span-2">
              <label className="flex cursor-pointer gap-3 text-sm text-slate-600">
                <input id="f-consent" type="checkbox" className="mt-0.5 h-5 w-5 shrink-0 rounded border-slate-300 accent-brand-600" checked={!!values.consent}
                  onChange={(e) => set("consent", e.target.checked ? "yes" : "")} aria-invalid={!!errors.consent} aria-describedby={errors.consent ? "e-consent" : undefined} />
                <span>I agree that Wellness Hub may use these details to respond to my {mode === "booking" ? "request" : "enquiry"}, as described in the <Link href="/privacy" className="font-semibold text-brand-600 underline-offset-2 hover:underline">privacy policy</Link>. <span className="text-pulse-500">*</span></span>
              </label>
              {err("consent")}
            </div>
          </div>

          <AnimatePresence>
            {status === "failed" && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} role="alert"
                className="overflow-hidden rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
                <p className="font-semibold">We couldn&rsquo;t send your {mode === "booking" ? "request" : "message"} right now.</p>
                <p className="mt-1">Please try again, or send the same details to the practice on WhatsApp.</p>
                <a href={whatsappLink(summary())} target="_blank" rel="noopener noreferrer" className="btn-wa mt-3"><WhatsAppGlyph className="h-4 w-4" />Send on WhatsApp</a>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex flex-col-reverse items-stretch gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-slate-500">Fields marked <span className="text-pulse-500">*</span> are required.</p>
            <button type="submit" className="btn-primary px-7 py-3.5 text-[15px]" disabled={status === "sending"}>
              {status === "sending" ? <><Loader2 className="h-5 w-5 animate-spin" aria-hidden />Sending…</> : <><Send className="h-5 w-5" aria-hidden />{mode === "booking" ? "Request appointment" : "Send message"}</>}
            </button>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
