import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Privacy Policy (POPIA)",
  description: "How Dr TK Tshwane – Wellness Hub collects, uses and protects personal information submitted through this website, in line with POPIA.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Privacy" title="Privacy Policy" intro="How we handle the personal information you share through this website, in line with the Protection of Personal Information Act (POPIA)." />
      <section className="py-14">
        <div className="container-x prose prose-slate max-w-3xl prose-headings:font-display prose-headings:font-extrabold prose-a:text-brand-600">
          <p><strong>Responsible party:</strong> {site.name}, {site.locations.map((l) => `${l.street}, ${l.area}`).join(" and ")}. Contact: <a href={`mailto:${site.email}`}>{site.email}</a> or {site.phones[0].display}.</p>
          <h2>What we collect</h2>
          <p>When you use the appointment or enquiry forms we collect your name, phone number, email address (if provided), preferred date and time, the service you are interested in and any message you write. Please do not include detailed medical history in website forms — this can be discussed privately during your consultation.</p>
          <h2>Why we collect it</h2>
          <p>We use your information only to respond to your enquiry, arrange or confirm an appointment, and contact you about that request. We do not sell your information or use it for unrelated marketing.</p>
          <h2>How it is processed</h2>
          <p>Form submissions are delivered to the practice email inbox through a secure form-forwarding service (FormSubmit). Messages sent by WhatsApp are handled by WhatsApp under its own privacy terms. Information is accessible only to practice staff who need it to assist you.</p>
          <h2>How long we keep it</h2>
          <p>Enquiry information is kept only as long as needed to deal with your request. If you become a patient, your clinical records are kept as required by the HPCSA and applicable law.</p>
          <h2>Your rights</h2>
          <p>Under POPIA you may ask to see the personal information we hold about you, ask us to correct or delete it, or object to its processing. Contact the practice using the details above. You may also lodge a complaint with the Information Regulator (South Africa) at <a href="https://inforegulator.org.za" target="_blank" rel="noopener noreferrer">inforegulator.org.za</a>.</p>
          <h2>Cookies and third-party services</h2>
          <p>This website does not use advertising cookies. Embedded Google Maps may set cookies according to Google&rsquo;s privacy policy when you view the map.</p>
          <h2>Medical information disclaimer</h2>
          <p>Content on this website is general health education and does not replace a consultation with a doctor. Submitting a form does not create a doctor–patient relationship or confirm an appointment.</p>
          <p className="text-sm text-slate-500">Last updated: {new Date("2026-12-02").toLocaleDateString("en-ZA", { day: "numeric", month: "long", year: "numeric" })}</p>
        </div>
      </section>
    </>
  );
}
