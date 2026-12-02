import PageHero from "@/components/PageHero";
import BlogExplorer from "./BlogExplorer";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Health Blog",
  description: "Practical health education from Dr TK Tshwane – Wellness Hub: blood pressure, prostate health, Pap smears, STIs, flu and diarrhoea, and preventative check-ups.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <PageHero eyebrow="Blog" title="Health education you can use"
        intro="Clear, practical articles on common health questions. They are general information — for advice about your own health, please book a consultation." />
      <section className="py-14 sm:py-20">
        <div className="container-x"><BlogExplorer /></div>
      </section>
    </>
  );
}
