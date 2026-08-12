import { cn } from "@/lib/utils"
import type { BlogCategory } from "@/components/blog/types"

const categories: (BlogCategory | "All")[] = [
  "All",
  "SEL",
  "Intercultural Communication",
  "Product",
  "Classroom Tips",
]

export default function CategoryTabs({
  active,
  onChange,
}: {
  active: BlogCategory | "All"
  onChange: (category: BlogCategory | "All") => void
}) {
  return (
    <div role="tablist" className="flex flex-wrap gap-2">
      {categories.map((category) => {
        const isActive = category === active
        return (
          <button
            key={category}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(category)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              isActive
                ? "border-transparent bg-primary text-primary-foreground"
                : "border-border bg-background text-muted-foreground hover:text-foreground"
            )}
          >
            {category}
          </button>
        )
      })}
    </div>
  )
}
