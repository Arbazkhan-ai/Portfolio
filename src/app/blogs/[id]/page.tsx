import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, Calendar, Clock, Tag } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import blogsData from "@/data/blogs.json";
import profileData from "@/data/profile.json";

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

export async function generateStaticParams() {
  return posts.map((post) => ({ id: post.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const post = posts.find((p) => p.id === id);

  if (!post) {
    return { title: "Blog Not Found | Arbaz Khan" };
  }

  return {
    title: `${post.title} | Arbaz Khan`,
    description: post.excerpt,
    keywords: post.tags,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      images: post.image ? [post.image] : [profileData.avatar],
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = posts.find((p) => p.id === id);

  if (!post) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] selection:bg-[var(--color-accent-blue)] selection:text-[var(--color-text-primary)]">
      <div className="grid-bg" />
      <div className="radial-glow-bg" />
      <div className="noise-overlay" />

      <Navbar />

      <article className="relative z-10 pt-32 pb-24 px-6 container mx-auto max-w-3xl">
        <Link
          href="/blogs"
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-accent-blue)] transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to All Blogs
        </Link>

        <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[var(--color-text-muted)] mb-5">
          <span className="px-2.5 py-1 rounded-md bg-[var(--color-accent-blue)]/10 text-[var(--color-accent-blue)] font-medium">
            {post.category}
          </span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            {post.date}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {post.readTime}
          </span>
        </div>

        <h1 className="text-3xl md:text-5xl font-bold font-display tracking-tight mb-6">
          {post.title}
        </h1>

        {/* Author Card with Image & Socials */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl border border-black/10 bg-[var(--glass-bg)] backdrop-blur-md mb-8">
          <div className="flex items-center gap-3.5">
            <img
              src={post.image || profileData.avatar}
              alt={profileData.name}
              className="w-12 h-12 rounded-full object-cover border border-black/10"
            />
            <div>
              <p className="font-semibold text-sm text-[var(--color-text-primary)]">
                {profileData.name}
              </p>
              <p className="text-xs text-[var(--color-text-secondary)]">
                {profileData.title}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
            {profileData.github && (
              <a
                href={profileData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg border border-black/10 hover:border-[var(--color-accent-blue)] hover:text-[var(--color-accent-blue)] transition-colors"
              >
                GitHub
              </a>
            )}
            {profileData.linkedin && (
              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg border border-black/10 hover:border-[var(--color-accent-blue)] hover:text-[var(--color-accent-blue)] transition-colors"
              >
                LinkedIn
              </a>
            )}
            {profileData.instagram && (
              <a
                href={profileData.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg border border-black/10 hover:border-[var(--color-accent-blue)] hover:text-[var(--color-accent-blue)] transition-colors"
              >
                Instagram
              </a>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-8">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-md bg-black/[0.04] text-[var(--color-text-secondary)]"
            >
              <Tag className="w-3 h-3" />
              {tag}
            </span>
          ))}
        </div>

        <div className="rounded-2xl border border-black/10 bg-[var(--glass-bg)] backdrop-blur-md p-6 md:p-8">
          <div className="space-y-4 text-[var(--color-text-secondary)] leading-relaxed whitespace-pre-line text-base md:text-lg">
            {post.content}
          </div>
        </div>
      </article>
    </main>
  );
}
