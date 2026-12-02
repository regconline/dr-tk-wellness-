import Link from "next/link";
import { Clock } from "lucide-react";
import BlogCover from "./BlogCover";
import type { Post } from "@/lib/blog";

export function formatDate(d: string) {
  return new Date(d).toLocaleDateString("en-ZA", { day: "numeric", month: "long", year: "numeric" });
}

export default function BlogCard({ post }: { post: Post }) {
  return (
    <article className="group card flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
      <Link href={`/blog/${post.slug}`} className="flex h-full flex-col" aria-label={post.title}>
        <BlogCover category={post.category} className="aspect-[16/9]" />
        <div className="flex flex-1 flex-col p-6">
          <p className="flex items-center gap-3 text-xs text-slate-500">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" aria-hidden />{post.readMinutes} min read</span>
          </p>
          <h3 className="mt-3 text-lg font-bold leading-snug group-hover:text-brand-700">{post.title}</h3>
          <p className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-slate-600">{post.excerpt}</p>
          <span className="mt-auto pt-5 text-sm font-semibold text-brand-600">Read article →</span>
        </div>
      </Link>
    </article>
  );
}
