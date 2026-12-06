import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Arbaz Khan | AI Engineer & System Architect — Blogs",
  description:
    "Official blog and profile of Arbaz Khan, AI Engineer and System Architect specializing in Deep Learning, Autonomous Systems, Agentic AI, and full-stack engineering.",
  keywords: [
    "Arbaz Khan",
    "Arbaz Khan AI Engineer",
    "Arbaz Khan System Architect",
    "Arbazkhan-ai",
    "Deep Learning",
    "Autonomous Systems",
    "AI Engineering Blog",
  ],
  openGraph: {
    title: "Arbaz Khan | AI Engineer & System Architect — Blogs",
    description:
      "Official blog and profile of Arbaz Khan, AI Engineer and System Architect solving complex problems with Deep Learning and Autonomous Systems.",
    type: "website",
  },
};

export default function BlogsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Arbaz Khan",
    jobTitle: "AI Engineer & System Architect",
    description:
      "Solving complex problems with Deep Learning and Autonomous Systems.",
    image: "/uploads/profile_(1).png",
    sameAs: [
      "https://github.com/Arbazkhan-ai",
      "https://www.linkedin.com/in/arbaz-khan-3az",
      "https://www.instagram.com/arbazkhan_ai",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      {children}
    </>
  );
}
