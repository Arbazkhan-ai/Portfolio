"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, Clock, Search, Tag } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import blogsData from "@/data/blogs.json";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  image?: string;
  content: string;
  date: string;
  readTime: string;
  category: string;
  tags: string[];
}

const posts: BlogPost[] = blogsData;

export default function BlogsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(posts.map((p) => p.category)));
    return ["All", ...unique];
  }, []);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory =
        selectedCategory === "All" || post.category === selectedCategory;
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <main className="min-h-screen bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] selection:bg-[var(--color-accent-blue)] selection:text-[var(--color-text-primary)]">
      <div className="grid-bg" />
      <div className="radial-glow-bg" />
      <div className="noise-overlay" />

      <Navbar />

      <section className="relative z-10 pt-32 pb-24 px-6 container mx-auto max-w-6xl">
        {/* Back Link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-accent-blue)] transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Portfolio
        </Link>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-12"
        >
          <span className="inline-block px-3 py-1 text-xs font-mono uppercase tracking-widest rounded-full bg-[var(--color-accent-blue)]/10 text-[var(--color-accent-blue)] border border-[var(--color-accent-blue)]/20 mb-4">
            Writing & Notes
          </span>
          <h1 className="text-4xl md:text-5xl font-bold font-display tracking-tight mb-4">
            Engineering{" "}
            <span className="bg-gradient-to-r from-[var(--color-accent-blue)] to-[var(--color-accent-violet)] bg-clip-text text-transparent">
              Blogs
            </span>
          </h1>
          <p className="text-[var(--color-text-secondary)] max-w-2xl text-base md:text-lg">
            Thoughts on AI engineering, production LLM systems, and building fast, interactive web applications.
          </p>
        </motion.div>

        {/* Search & Category Filters */}
        <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between mb-10">
          <div className="relative w-full md:max-w-sm">
            <Search className="w-4 h-4 text-[var(--color-text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles or tags..."
              className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl bg-[var(--glass-bg)] border border-black/10 focus:outline-none focus:border-[var(--color-accent-blue)] transition-colors"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 text-xs font-medium rounded-xl transition-all cursor-pointer ${
                    isActive
                      ? "bg-gradient-to-r from-[var(--color-accent-blue)] to-[var(--color-accent-violet)] text-white shadow-md shadow-blue-500/20"
                      : "bg-[var(--glass-bg)] border border-black/10 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:border-black/20"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Blog Grid */}
        {filteredPosts.length === 0 ? (
          <div className="text-center py-20 rounded-2xl border border-black/10 bg-[var(--glass-bg)]">
            <p className="text-[var(--color-text-secondary)] text-base">
              No blog posts match your current filter.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post, idx) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
              >
                <Link
                  href={`/blogs/${post.id}`}
                  className="group h-full rounded-2xl border border-black/10 bg-[var(--glass-bg)] backdrop-blur-md p-6 flex flex-col justify-between hover:border-[var(--color-accent-blue)]/50 hover:-translate-y-1 transition-all duration-300 shadow-sm hover:shadow-xl"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-[var(--color-text-muted)] font-mono mb-4">
                      <span className="px-2.5 py-1 rounded-md bg-[var(--color-accent-blue)]/10 text-[var(--color-accent-blue)] font-medium">
                        {post.category}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {post.readTime}
                      </span>
                    </div>

                    {post.image && (
                      <div className="mb-4 flex items-center gap-3">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-12 h-12 rounded-full object-cover border border-black/10"
                        />
                        <span className="text-xs font-mono text-[var(--color-text-secondary)]">
                          Arbaz Khan
                        </span>
                      </div>
                    )}

                    <h2 className="text-xl font-bold font-display mb-3 group-hover:text-[var(--color-accent-blue)] transition-colors">
                      {post.title}
                    </h2>

                    <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-6">
                      {post.excerpt}
                    </p>
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-md bg-black/[0.04] text-[var(--color-text-secondary)]"
                        >
                          <Tag className="w-2.5 h-2.5" />
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="pt-4 border-t border-black/[0.06] flex items-center justify-between text-xs text-[var(--color-text-muted)] font-mono">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        {post.date}
                      </span>
                      <span className="text-[var(--color-accent-blue)] font-medium group-hover:underline">
                        Read article →
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
