import Link from "next/link";
import { allPosts } from "content-collections";
import { DATA } from "@/data/resume";
import { ArrowUpRight, BookOpen } from "lucide-react";

export default function ResearchSection() {
  const posts = [...allPosts].sort((a, b) =>
    new Date(a.publishedAt) > new Date(b.publishedAt) ? -1 : 1
  );

  return (
    <div className="flex min-h-0 flex-col gap-y-4">
      <div className="flex items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-xl font-bold tracking-tight">
            Research &amp; Field Notes
          </h2>
          <p className="text-sm text-muted-foreground">
            Technical write-ups, lab documentation, and forensic investigation notes.
          </p>
        </div>
        <Link
          href="/blog"
          className="inline-flex items-center gap-1 text-xs font-mono text-primary hover:underline underline-offset-4 shrink-0"
        >
          View Archive
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>

      {posts.length > 0 ? (
        <ul className="divide-y divide-border rounded-lg border border-border bg-card/40">
          {posts.slice(0, 4).map((post) => {
            const slug = post._meta.path.replace(/\.mdx$/, "");
            return (
              <li key={slug}>
                <Link
                  href={`/blog/${slug}`}
                  className="flex items-center justify-between gap-4 px-4 py-3 text-sm hover:bg-muted/30 transition-colors"
                >
                  <span className="font-medium text-foreground">{post.title}</span>
                  <time className="font-mono text-xs text-muted-foreground tabular-nums shrink-0">
                    {post.publishedAt}
                  </time>
                </Link>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="rounded-xl border border-dashed border-border bg-card/40 p-6 space-y-4">
          <div className="flex items-start gap-3">
            <BookOpen
              className="size-5 text-primary shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="space-y-1">
              <p className="text-sm font-medium text-foreground">
                Field notes are being prepared
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                No articles published yet. Upcoming write-ups will document
                practical investigations and lab builds across:
              </p>
            </div>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pl-8 text-xs font-mono text-muted-foreground">
            {DATA.researchTopics.map((topic) => (
              <li key={topic} className="flex items-center gap-2">
                <span className="text-primary" aria-hidden="true">
                  &gt;
                </span>
                <span>{topic}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
