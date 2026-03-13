"use client"

import { cn } from "@/lib/utils"

// Risk Badge
type RiskLevel = "high" | "medium" | "low"

interface RiskBadgeProps {
  level: RiskLevel
  score: number
}

const riskStyles: Record<RiskLevel, string> = {
  high: "bg-danger-bg text-danger",
  medium: "bg-warning-bg text-warning",
  low: "bg-success-bg text-success",
}

export function RiskBadge({ level, score }: RiskBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center text-[11.5px] font-semibold font-mono px-2 py-0.5 rounded-md",
        riskStyles[level]
      )}
    >
      {score}
    </span>
  )
}

// Status Badge
type StatusType = "open" | "progress" | "done" | "escalated"

interface StatusBadgeProps {
  status: StatusType
  label?: string
}

const statusStyles: Record<StatusType, { bg: string; text: string; label: string }> = {
  open: { bg: "bg-info-bg", text: "text-primary", label: "Open" },
  progress: { bg: "bg-warning-bg", text: "text-warning", label: "In Progress" },
  done: { bg: "bg-success-bg", text: "text-success", label: "Closed" },
  escalated: { bg: "bg-danger-bg", text: "text-danger", label: "Escalated" },
}

export function StatusBadge({ status, label }: StatusBadgeProps) {
  const styles = statusStyles[status]
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-[11.5px] font-medium px-2 py-1 rounded-md",
        styles.bg,
        styles.text
      )}
    >
      <span className="size-[5px] rounded-full bg-current flex-shrink-0" />
      {label || styles.label}
    </span>
  )
}

// Row Button
interface RowButtonProps {
  children: React.ReactNode
  onClick?: () => void
}

export function RowButton({ children, onClick }: RowButtonProps) {
  return (
    <button
      onClick={onClick}
      className="px-2.5 py-1 border border-border rounded-md bg-transparent text-muted-foreground font-sans text-[11.5px] cursor-pointer transition-all hover:border-primary hover:text-primary hover:bg-info-bg"
    >
      {children}
    </button>
  )
}

// Table wrapper with standard styling
interface DataTableProps {
  children: React.ReactNode
  className?: string
}

export function DataTable({ children, className }: DataTableProps) {
  return (
    <div className={cn("overflow-x-auto", className)}>
      <table className="w-full border-collapse">{children}</table>
    </div>
  )
}

export function TableHeader({ children }: { children: React.ReactNode }) {
  return (
    <thead>
      <tr className="[&>th]:px-3.5 [&>th]:py-2 [&>th]:text-left [&>th]:text-[11px] [&>th]:font-medium [&>th]:text-muted-foreground/70 [&>th]:bg-secondary [&>th]:border-b [&>th]:border-border [&>th]:whitespace-nowrap [&>th]:tracking-wide">
        {children}
      </tr>
    </thead>
  )
}

export function TableBody({ children }: { children: React.ReactNode }) {
  return (
    <tbody className="[&>tr]:border-b [&>tr]:border-border-secondary [&>tr:last-child]:border-b-0 [&>tr]:transition-colors [&>tr]:cursor-pointer [&>tr:hover]:bg-secondary [&>tr>td]:px-3.5 [&>tr>td]:py-2.5 [&>tr>td]:align-middle [&>tr>td]:whitespace-nowrap">
      {children}
    </tbody>
  )
}

// Cell variants
export function CellId({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-mono text-[11.5px] text-primary">{children}</span>
  )
}

export function CellName({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-[12.5px] font-medium text-foreground">{children}</span>
  )
}

export function CellType({ children }: { children: React.ReactNode }) {
  return <span className="text-xs text-muted-foreground">{children}</span>
}

export function CellTime({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-mono text-[11px] text-muted-foreground/70">
      {children}
    </span>
  )
}
