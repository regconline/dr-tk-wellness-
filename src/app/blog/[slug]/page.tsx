import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarCheck, Clock } from "lucide-react";
import BlogCover from "@/components/BlogCover";
import BlogCard, { formatDate } from "@/components/BlogCard";
import JsonLd from "@/components/JsonLd";
import { getPost, posts } from "@/lib/blog";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const m = pageMeta({ title: post.title, description: post.excerpt, path: `/blog/${post.slug}` });
  return { ...m, keywords: post.keywords, openGraph: { ...m.openGraph, type: "article", publishedTime: post.date } };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <article>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "MedicalWebPage", headline: post.title, description: post.excerpt,
        datePublished: post.date, author: { "@type": "Physician", name: site.doctor }, publisher: { "@type": "MedicalClinic", name: site.name },
        about: post.category, mainEntityOfPage: `${site.url}/blog/${post.slug}`,
      }} />
      <header className="border-b border-slate-100 bg-gradient-to-b from-brand-50 to-white">
        <div className="container-x max-w-3xl pb-10 pt-10 sm:pt-14">
          <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-800"><ArrowLeft className="h-4 w-4" aria-hidden />All articles</Link>
          <p className="mt-6 text-sm font-semibold text-leaf-700">{post.category}</p>
          <h1 className="mt-2 text-3xl font-extrabold leading-tight sm:text-[2.6rem]">{post.title}</h1>
          <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-500">
            <span>By {site.doctor}</span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span className="inline-flex items-center gap-1"><Clock className="h-4 w-4" aria-hidden />{post.readMinutes} min read</span>
          </p>
        </div>
      </header>
      <div className="container-x max-w-3xl py-10">
        <BlogCover category={post.category} className="aspect-[21/9] rounded-3xl" />
        <div className="prose prose-lg mt-10 max-w-none prose-headings:font-display prose-headings:font-extrabold prose-h2:mt-10 prose-a:text-brand-600 prose-strong:text-ink prose-li:marker:text-leaf-600"
          dangerouslySetInnerHTML={{ __html: post.body }} />
        <aside className="mt-12 rounded-3xl border border-brand-100 bg-brand-50/70 p-6 text-sm text-slate-600">
          This article is general health information and does not replace a consultation. If you are worried about your health, please see a doctor. In an emergency, call 10177 or 112.
        </aside>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-brand-700 p-7 text-white">
          <p className="font-display text-xl font-bold text-white">Have a question about this topic?</p>
          <Link href="/book" className="btn bg-white text-brand-700 hover:bg-brand-50"><CalendarCheck className="h-4 w-4" aria-hidden />Book a consultation</Link>
        </div>
      </div>
      <section className="border-t border-slate-100 bg-slate-50/70 py-16">
        <div className="container-x">
          <h2 className="text-2xl font-extrabold">More articles</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">{related.map((p) => <BlogCard key={p.slug} post={p} />)}</div>
        </div>
      </section>
    </article>
  );
}
