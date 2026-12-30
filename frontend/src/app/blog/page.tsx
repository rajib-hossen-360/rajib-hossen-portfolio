import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { getBlogs } from "@/lib/api";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Blog & Personal Journal",
  description:
    "Personal essays and reflections by Rajib Hossen on starting programming, Computer Science at Bangladesh University, and moving into full-stack engineering.",
};

export default async function BlogPage() {
  const { data: posts, error } = await getBlogs();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <SectionHeader
        index="FOLIO 05 // PERSONAL JOURNAL"
        title="Blog & Reflections"
        subtitle="First-person articles stored in PostgreSQL covering how I started writing code and how I transitioned toward full-stack backend and database architecture."
      />

      {error ? (
        <div className="border border-oxide bg-oxide/10 p-6 text-sm text-ink">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-oxide-ink">
            UNABLE TO LOAD BLOG POSTS
          </p>
          <p className="mt-1">{error}</p>
        </div>
      ) : posts.length === 0 ? (
        <div className="border border-stone bg-paper-alt p-8 text-sm text-ink-muted">
          No published articles found in the database yet.
        </div>
      ) : (
        <div className="space-y-8">
          {posts.map((post) => (
            <article
              key={post.id}
              className="grid overflow-hidden border border-ink/25 bg-paper transition-colors hover:border-ink md:grid-cols-12"
            >
              <Link
                href={`/blog/${post.slug}`}
                className="block border-b border-stone bg-paper-alt md:col-span-5 md:border-r md:border-b-0"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={post.coverImage}
                  alt={`Cover diagram for ${post.title}`}
                  className="h-full w-full object-cover"
                />
              </Link>

              <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-ink-muted">
                    <span className="text-oxide-ink">{post.issueCode}</span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{post.readingTime} min read</span>
                      <span>·</span>
                      <time dateTime={post.publishedAt}>
                        {new Date(post.publishedAt).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </time>
                    </span>
                  </div>

                  <h2 className="font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="hover:text-moss hover:underline"
                    >
                      {post.title}
                    </Link>
                  </h2>

                  <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                    {post.excerpt}
                  </p>

                  {post.topics.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {post.topics.map((topic) => (
                        <span
                          key={topic.id}
                          className="border border-stone bg-paper-alt px-2 py-0.5 font-mono text-[11px] text-ink"
                        >
                          {topic.name}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-6 border-t border-stone pt-4">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.1em] text-moss hover:text-oxide-ink"
                  >
                    <span>Read Full Article</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
