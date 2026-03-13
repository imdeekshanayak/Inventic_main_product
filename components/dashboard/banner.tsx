import { cn } from "@/lib/utils"
import type { LucideIcon } from "lucide-react"

interface BannerProps {
  icon: LucideIcon
  title: string
  subtitle: string
  stats?: { label: string; value: string }[]
  gradient?: string
  className?: string
}

export function Banner({
  icon: Icon,
  title,
  subtitle,
  stats,
  gradient = "bg-brand",
  className,
}: BannerProps) {
  return (
    <div
      className={cn(
        "px-5 py-3.5 flex items-center justify-between flex-shrink-0",
        gradient,
        className
      )}
    >
      <div className="flex items-center gap-3.5">
        <div className="size-9 bg-white/15 rounded-lg flex items-center justify-center flex-shrink-0">
          <Icon className="size-[18px] text-white" />
        </div>
        <div>
          <div className="text-sm font-bold text-white tracking-tight">
            {title}
          </div>
          <div className="text-[11.5px] text-white/65 mt-0.5">{subtitle}</div>
        </div>
      </div>
      {stats && stats.length > 0 && (
        <div className="flex gap-5 mr-1">
          {stats.map((stat, i) => (
            <div key={stat.label} className="flex items-center gap-5">
              {i > 0 && <div className="w-px h-8 bg-white/15" />}
              <div className="text-center">
                <div className="text-lg font-bold font-mono text-white">
                  {stat.value}
                </div>
                <div className="text-[10.5px] text-white/60">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
