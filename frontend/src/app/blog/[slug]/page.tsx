import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import { getBlogBySlug } from "@/lib/api";

export const dynamic = "force-dynamic";

interface BlogDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const { data: post } = await getBlogBySlug(slug);

  if (!post) {
    return { title: "Article Not Found" };
  }

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      type: "article",
      title: `${post.title} | Rajib Hossen`,
      description: post.excerpt,
      publishedTime: post.publishedAt,
    },
  };
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const { data: post, notFound: isMissing, error } = await getBlogBySlug(slug);

  if (isMissing) {
    notFound();
  }

  if (error || !post) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-moss hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Journal</span>
        </Link>
        <div className="mt-6 border border-oxide bg-oxide/10 p-6 text-sm text-ink">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-oxide-ink">
            BACKEND ERROR
          </p>
          <p className="mt-1">
            {error || "Unable to retrieve this article from PostgreSQL."}
          </p>
        </div>
      </div>
    );
  }

  const paragraphs = post.content
    .split(/\n\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-stone pb-4">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-moss hover:text-oxide-ink hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to All Articles</span>
        </Link>
        <span className="font-mono text-xs uppercase tracking-[0.14em] text-oxide-ink">
          {post.issueCode}
        </span>
      </div>

      <header className="space-y-4 border-b border-stone pb-8">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-ink-muted">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-moss" aria-hidden="true" />
            <span>{post.readingTime} min read</span>
          </span>
          <span>·</span>
          <time dateTime={post.publishedAt}>
            Published{" "}
            {new Date(post.publishedAt).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </time>
          <span>·</span>
          <span>By Rajib Hossen</span>
        </div>

        <h1 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
          {post.title}
        </h1>

        <p className="text-lg leading-relaxed text-ink-muted">{post.excerpt}</p>

        {post.topics.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {post.topics.map((topic) => (
              <span
                key={topic.id}
                className="border border-stone bg-paper-alt px-2.5 py-0.5 font-mono text-xs text-ink"
              >
                {topic.name}
              </span>
            ))}
          </div>
        )}
      </header>

      <div className="my-8 border border-ink/25 bg-paper-alt p-2.5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={post.coverImage}
          alt={`Editorial diagram for ${post.title}`}
          className="aspect-[16/8] w-full border border-stone object-cover"
        />
      </div>

      <div className="mx-auto max-w-[68ch] space-y-6 text-base leading-[1.8] text-ink">
        {paragraphs.map((paragraph, idx) => {
          const isPlaceholder = paragraph.startsWith("[Placeholder:");
          if (isPlaceholder) {
            return (
              <aside
                key={idx}
                className="border border-oxide bg-linen/35 p-4 font-mono text-xs leading-relaxed text-ink"
              >
                <span className="mb-1 block font-medium uppercase tracking-[0.12em] text-oxide-ink">
                  AUTHOR EDITABLE PLACEHOLDER
                </span>
                {paragraph}
              </aside>
            );
          }

          return (
            <p key={idx} className="text-ink/90">
              {paragraph}
            </p>
          );
        })}
      </div>

      <footer className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-stone pt-6">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 border border-ink bg-paper px-4 py-2.5 font-mono text-xs uppercase tracking-[0.1em] text-ink hover:bg-linen/45"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>More Journal Posts</span>
        </Link>
        <Link
          href="/engineering-notes"
          className="inline-flex items-center border border-moss bg-moss px-4 py-2.5 font-mono text-xs uppercase tracking-[0.1em] text-paper hover:bg-moss-dark"
        >
          Inspect Engineering Notes →
        </Link>
      </footer>
    </article>
  );
}
