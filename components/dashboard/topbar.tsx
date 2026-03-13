"use client"

import { Bell, Plus, Sun, Moon } from "lucide-react"
import { useTheme } from "@/hooks/use-theme"
import { cn } from "@/lib/utils"

interface TopbarProps {
  title: string
  subtitle?: string
  children?: React.ReactNode
  showNewCase?: boolean
  newCaseLabel?: string
}

export function Topbar({
  title,
  subtitle,
  children,
  showNewCase = false,
  newCaseLabel = "New Case",
}: TopbarProps) {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="h-[52px] bg-card border-b border-border flex items-center px-5 gap-2.5 sticky top-0 z-40 transition-colors">
      <div className="flex-1 min-w-0">
        <h1 className="text-sm font-semibold text-foreground truncate">{title}</h1>
        {subtitle && (
          <p className="text-[11.5px] text-muted-foreground truncate">{subtitle}</p>
        )}
      </div>

      {children}

      {/* Theme Toggle */}
      <button
        onClick={toggleTheme}
        className="w-[52px] h-7 bg-secondary border border-border rounded-full flex items-center p-0.5 cursor-pointer transition-all hover:border-primary flex-shrink-0"
        aria-label="Toggle theme"
      >
        <div
          className={cn(
            "size-5 rounded-full bg-primary flex items-center justify-center transition-transform duration-200",
            theme === "dark" && "translate-x-6"
          )}
        >
          {theme === "light" ? (
            <Sun className="size-[11px] text-primary-foreground" />
          ) : (
            <Moon className="size-[11px] text-primary-foreground" />
          )}
        </div>
      </button>

      {/* Notifications */}
      <button className="size-8 border border-border rounded-md flex items-center justify-center cursor-pointer bg-secondary transition-all hover:border-primary hover:bg-info-bg relative flex-shrink-0">
        <Bell className="size-3.5 text-muted-foreground" />
        <span className="absolute -top-1 -right-1 size-[15px] bg-danger rounded-full text-[9px] font-bold text-white flex items-center justify-center border-2 border-card">
          3
        </span>
      </button>

      {/* New Case Button */}
      {showNewCase && (
        <button className="h-8 px-3.5 bg-primary text-primary-foreground border-none rounded-md font-sans text-[12.5px] font-medium cursor-pointer flex items-center gap-1.5 transition-opacity hover:opacity-90 flex-shrink-0">
          <Plus className="size-3" />
          {newCaseLabel}
        </button>
      )}
    </header>
  )
}
