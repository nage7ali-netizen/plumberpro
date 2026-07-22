import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { blogPosts } from "@/lib/data";
import { FadeIn, StaggerGroup, StaggerItem } from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "Blog — Plumbing Tips & Guides",
  description:
    "Practical plumbing guides for homeowners: pricing breakdowns, maintenance tips, and what to ask before hiring a plumber.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <FadeIn className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-bold uppercase tracking-wider text-primary">Blog</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          Plumbing tips & guides
        </h1>
        <p className="mt-4 text-ink-soft">
          Straightforward advice on pricing, maintenance, and hiring — written
          for homeowners, not plumbers.
        </p>
      </FadeIn>

      <StaggerGroup className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {blogPosts.map((post) => (
          <StaggerItem key={post.id}>
            <Link
              href={`/blog/${post.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-card border border-line bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
            >
              <div className="relative h-44 w-full overflow-hidden">
                <Image
                  src={post.coverImageUrl}
                  alt={post.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="text-xs font-bold uppercase tracking-wider text-primary">{post.category}</span>
                <h2 className="mt-2 text-lg font-bold leading-snug text-ink">{post.title}</h2>
                <p className="mt-2 flex-1 text-sm text-ink-soft">{post.excerpt}</p>
                <p className="mt-4 text-xs text-ink-soft">
                  {new Date(post.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                  {" · "}
                  {post.readMinutes} min read
                </p>
              </div>
            </Link>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </div>
  );
}
