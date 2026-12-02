"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpen } from "lucide-react";
import BlogCard from "@/components/BlogCard";
import { blogCategories, posts, type BlogCategory } from "@/lib/blog";

export default function BlogExplorer() {
  const [cat, setCat] = useState<BlogCategory | "All">("All");
  const list = cat === "All" ? posts : posts.filter((p) => p.category === cat);
  return (
    <>
      <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
        {(["All", ...blogCategories] as const).map((c) => (
          <button key={c} type="button" onClick={() => setCat(c)} aria-pressed={cat === c}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${cat === c ? "bg-brand-600 text-white shadow-soft" : "border border-slate-200 bg-white text-slate-600 hover:border-brand-200 hover:text-brand-700"}`}>
            {c}
          </button>
        ))}
      </div>
      <motion.div layout className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.div key={p.slug} layout initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.25 }}>
              <BlogCard post={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      {list.length === 0 && (
        <div className="card mt-10 flex flex-col items-center p-12 text-center">
          <BookOpen className="h-10 w-10 text-brand-200" aria-hidden />
          <p className="mt-4 font-semibold">No articles in this category yet</p>
          <p className="mt-1 text-sm text-slate-500">New articles are added regularly — check back soon.</p>
          <button type="button" onClick={() => setCat("All")} className="btn-ghost mt-6">Show all articles</button>
        </div>
      )}
    </>
  );
}
