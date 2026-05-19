"use client"
import { ChevronLeft } from "lucide-react"
import { cn } from "@/lib/utils"

export function BackHeader({
  onBack,
  title,
  subtitle,
  className,
}: {
  onBack: () => void
  title: string
  subtitle?: string
  className?: string
}) {
  return (
    <div className={cn("flex items-center gap-3 mb-6", className)}>
      <button
        onClick={onBack}
        className="h-8 w-8 rounded-md border bg-background hover:bg-accent flex items-center justify-center transition-colors"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>
      <div className="min-w-0">
        <h1 className="text-lg font-semibold truncate">{title}</h1>
        {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
      </div>
    </div>
  )
}

export function Breadcrumb({ items, onClick }: { items: { label: string; key?: string }[]; onClick?: (key: string) => void }) {
  return (
    <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-4">
      {items.map((it, i) => (
        <span key={i} className="flex items-center gap-1.5">
          {i > 0 && <span className="text-muted-foreground/40">/</span>}
          {it.key && onClick ? (
            <button onClick={() => onClick(it.key!)} className="hover:text-foreground transition-colors">
              {it.label}
            </button>
          ) : (
            <span className={i === items.length - 1 ? "text-foreground font-medium" : ""}>{it.label}</span>
          )}
        </span>
      ))}
    </div>
  )
}
