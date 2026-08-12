import { Link } from "react-router-dom"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { BlogPostMeta } from "@/components/blog/types"

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

export default function BlogPostCard({
  meta,
  variant = "row",
}: {
  meta: BlogPostMeta
  variant?: "row" | "grid"
}) {
  const isGrid = variant === "grid"

  return (
    <article
      className={cn(
        "group",
        isGrid
          ? "flex flex-col overflow-hidden rounded-3xl bg-card ring-1 ring-foreground/5"
          : "flex flex-col-reverse items-start gap-6 border-b border-border py-8 sm:flex-row sm:items-center sm:justify-between"
      )}
    >
      <div className={cn(isGrid ? "flex flex-1 flex-col gap-3 p-6" : "flex-1")}>
        <div className="flex flex-wrap gap-2">
          {meta.categories.map((category) => (
            <Badge key={category} variant="secondary">
              {category}
            </Badge>
          ))}
        </div>
        <h3
          className={cn(
            "mt-3 font-heading font-semibold text-foreground group-hover:text-primary",
            isGrid ? "text-lg" : "text-xl sm:text-2xl"
          )}
        >
          <Link to={`/blog/${meta.slug}`}>{meta.title}</Link>
        </h3>
        {isGrid && (
          <p className="text-sm text-muted-foreground">{meta.excerpt}</p>
        )}
        <p className="mt-2 text-sm text-muted-foreground">
          {meta.author} · {meta.readTime} · Published {formatDate(meta.date)}
        </p>
      </div>
      <Link
        to={`/blog/${meta.slug}`}
        className={cn(
          "block shrink-0 overflow-hidden rounded-2xl bg-muted",
          isGrid ? "aspect-[16/9] w-full" : "aspect-[4/3] w-full sm:w-64"
        )}
      >
        <img
          src={meta.image}
          alt={meta.imageAlt}
          className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
      </Link>
    </article>
  )
}
