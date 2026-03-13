import { cn } from "@/lib/utils"

interface DashboardCardProps {
  title?: string
  subtitle?: string
  action?: React.ReactNode
  children: React.ReactNode
  className?: string
  bodyClassName?: string
  noPadding?: boolean
}

export function DashboardCard({
  title,
  subtitle,
  action,
  children,
  className,
  bodyClassName,
  noPadding = false,
}: DashboardCardProps) {
  return (
    <div
      className={cn(
        "bg-card border border-border rounded-xl overflow-hidden shadow-sm transition-colors",
        className
      )}
    >
      {(title || action) && (
        <div className="px-4 py-3.5 border-b border-border flex items-center justify-between">
          <div>
            {title && (
              <div className="text-[13px] font-semibold text-foreground">
                {title}
              </div>
            )}
            {subtitle && (
              <div className="text-[11.5px] text-muted-foreground mt-0.5">
                {subtitle}
              </div>
            )}
          </div>
          {action}
        </div>
      )}
      <div className={cn(!noPadding && "p-4", bodyClassName)}>{children}</div>
    </div>
  )
}

// Score Card (like AI Resolution Rate)
interface ScoreCardProps {
  label: string
  sublabel?: string
  score: number
  scoreLabel?: string
  total?: string
  color?: string
  className?: string
}

export function ScoreCard({
  label,
  sublabel,
  score,
  scoreLabel,
  total,
  color = "var(--success)",
  className,
}: ScoreCardProps) {
  const circumference = 2 * Math.PI * 26
  const offset = circumference - (score / 100) * circumference

  return (
    <div
      className={cn(
        "bg-card border border-border rounded-xl p-4 shadow-sm transition-colors",
        className
      )}
    >
      <div className="flex items-center justify-between mb-3.5">
        <div>
          <div className="text-xs font-semibold text-foreground">{label}</div>
          {sublabel && (
            <div className="text-[11px] text-muted-foreground">{sublabel}</div>
          )}
        </div>
      </div>
      <div className="flex items-center gap-3.5">
        <svg viewBox="0 0 64 64" width="64" height="64" className="flex-shrink-0">
          <circle
            cx="32"
            cy="32"
            r="26"
            fill="none"
            stroke="var(--border)"
            strokeWidth="6"
          />
          <circle
            cx="32"
            cy="32"
            r="26"
            fill="none"
            stroke={color}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            transform="rotate(-90 32 32)"
            className="transition-all duration-700"
          />
        </svg>
        <div>
          <div
            className="text-[32px] font-semibold font-mono tracking-tight leading-none"
            style={{ color }}
          >
            {score}%
          </div>
          {total && (
            <div className="text-[11px] text-muted-foreground mt-0.5">
              {total}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
