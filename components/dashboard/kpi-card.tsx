import { cn } from "@/lib/utils"
import type { LucideIcon } from "lucide-react"

type DeltaType = "up" | "down" | "flat"
type ColorVariant = "primary" | "success" | "warning" | "danger"

interface KPICardProps {
  icon: LucideIcon
  iconColor?: ColorVariant
  value: string | number
  valueColor?: ColorVariant
  label: string
  delta?: string
  deltaType?: DeltaType
  footer?: string
  className?: string
}

const colorMap: Record<ColorVariant, { bg: string; text: string }> = {
  primary: { bg: "bg-info-bg", text: "text-primary" },
  success: { bg: "bg-success-bg", text: "text-success" },
  warning: { bg: "bg-warning-bg", text: "text-warning" },
  danger: { bg: "bg-danger-bg", text: "text-danger" },
}

const deltaStyles: Record<DeltaType, string> = {
  up: "bg-danger-bg text-danger",
  down: "bg-success-bg text-success",
  flat: "bg-warning-bg text-warning",
}

export function KPICard({
  icon: Icon,
  iconColor = "primary",
  value,
  valueColor = "primary",
  label,
  delta,
  deltaType = "up",
  footer,
  className,
}: KPICardProps) {
  return (
    <div
      className={cn(
        "bg-card border border-border rounded-xl p-4 shadow-sm transition-all duration-150 cursor-default hover:shadow-md hover:border-primary",
        className
      )}
    >
      <div className="flex items-center justify-between mb-3">
        <div
          className={cn(
            "size-8 rounded-lg flex items-center justify-center",
            colorMap[iconColor].bg
          )}
        >
          <Icon className={cn("size-[15px]", colorMap[iconColor].text)} />
        </div>
        {delta && (
          <span
            className={cn(
              "text-[11px] font-medium font-mono px-1.5 py-0.5 rounded",
              deltaStyles[deltaType]
            )}
          >
            {delta}
          </span>
        )}
      </div>
      <div
        className={cn(
          "text-[26px] font-semibold tracking-tight leading-none mb-1 font-mono",
          colorMap[valueColor].text
        )}
      >
        {value}
      </div>
      <div className="text-xs text-muted-foreground">{label}</div>
      {footer && (
        <div className="mt-2.5 pt-2.5 border-t border-border-secondary text-[11px] text-muted-foreground/70">
          {footer}
        </div>
      )}
    </div>
  )
}

// Stat Card variant (icon on left, stats on right)
interface StatCardProps {
  icon: LucideIcon
  iconColor?: ColorVariant
  value: string | number
  label: string
  delta?: string
  deltaType?: DeltaType
  className?: string
}

export function StatCard({
  icon: Icon,
  iconColor = "primary",
  value,
  label,
  delta,
  deltaType = "up",
  className,
}: StatCardProps) {
  return (
    <div
      className={cn(
        "bg-card border border-border rounded-xl px-4 py-4 shadow-sm flex items-center gap-3.5",
        className
      )}
    >
      <div
        className={cn(
          "size-[42px] rounded-xl flex items-center justify-center flex-shrink-0",
          colorMap[iconColor].bg
        )}
      >
        <Icon className={cn("size-[19px]", colorMap[iconColor].text)} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-[22px] font-bold font-mono tracking-tight leading-none text-foreground">
          {value}
        </div>
        <div className="text-[11.5px] text-muted-foreground mt-0.5">{label}</div>
        {delta && (
          <span
            className={cn(
              "inline-flex mt-1 text-[10.5px] font-mono font-semibold",
              deltaType === "up" && "text-danger",
              deltaType === "down" && "text-success",
              deltaType === "flat" && "text-warning"
            )}
          >
            {delta}
          </span>
        )}
      </div>
    </div>
  )
}

// Hero Card variant (like mule screening)
interface HeroCardProps {
  label: string
  value: string | number
  valueColor?: string
  icon?: LucideIcon
  iconColor?: string
  iconBg?: string
  footer?: React.ReactNode
  accentColor?: "blue" | "red" | "amber" | "green"
  className?: string
}

const accentColors = {
  blue: "#0038C1",
  red: "#DC2626",
  amber: "#F59E0B",
  green: "#28A745",
}

export function HeroCard({
  label,
  value,
  valueColor,
  icon: Icon,
  iconColor,
  iconBg,
  footer,
  accentColor = "blue",
  className,
}: HeroCardProps) {
  return (
    <div
      className={cn(
        "bg-card border border-border rounded-xl p-5 shadow-sm flex flex-col gap-1.5 relative overflow-hidden",
        className
      )}
    >
      {/* Accent corner */}
      <div
        className="absolute top-0 right-0 w-[60px] h-[60px] rounded-bl-[60px] opacity-[0.06]"
        style={{ background: accentColors[accentColor] }}
      />

      <div className="flex items-center justify-between mb-1.5">
        <div className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wide">
          {label}
        </div>
        {Icon && (
          <div
            className="size-8 rounded-lg flex items-center justify-center"
            style={{ background: iconBg || "rgba(0,56,193,0.1)" }}
          >
            <Icon
              className="size-[15px]"
              style={{ color: iconColor || "#0038C1" }}
            />
          </div>
        )}
      </div>
      <div
        className="text-[28px] font-bold font-mono tracking-tight leading-none"
        style={{ color: valueColor || accentColors[accentColor] }}
      >
        {value}
      </div>
      {footer && (
        <div className="text-[11px] text-muted-foreground/70 mt-1">{footer}</div>
      )}
    </div>
  )
}
