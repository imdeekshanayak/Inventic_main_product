"use client"

import { cn } from "@/lib/utils"

// Time Pills / Segmented Control
interface TimePillsProps {
  options: string[]
  value: string
  onChange: (value: string) => void
  className?: string
}

export function TimePills({ options, value, onChange, className }: TimePillsProps) {
  return (
    <div
      className={cn(
        "flex gap-1 bg-secondary border border-border rounded-lg p-0.5",
        className
      )}
    >
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onChange(option)}
          className={cn(
            "px-3 py-1 border-none bg-transparent rounded-md font-sans text-xs text-muted-foreground cursor-pointer transition-all",
            value === option
              ? "bg-card text-foreground shadow-sm font-medium"
              : "hover:text-foreground"
          )}
        >
          {option}
        </button>
      ))}
    </div>
  )
}

// Tab Bar (horizontal segment like mo-tab-bar)
interface TabBarProps {
  tabs: string[]
  value: string
  onChange: (value: string) => void
  className?: string
}

export function TabBar({ tabs, value, onChange, className }: TabBarProps) {
  return (
    <div
      className={cn(
        "flex items-center border border-border rounded-lg overflow-hidden bg-secondary",
        className
      )}
    >
      {tabs.map((tab, i) => (
        <button
          key={tab}
          onClick={() => onChange(tab)}
          className={cn(
            "px-3.5 py-1.5 border-none bg-transparent font-sans text-xs text-muted-foreground cursor-pointer transition-all whitespace-nowrap",
            i < tabs.length - 1 && "border-r border-border",
            value === tab
              ? "bg-primary text-primary-foreground font-medium"
              : "hover:text-foreground hover:bg-card"
          )}
        >
          {tab}
        </button>
      ))}
    </div>
  )
}

// Select Dropdown
interface SelectProps {
  options: { label: string; value: string }[]
  value: string
  onChange: (value: string) => void
  className?: string
}

export function Select({ options, value, onChange, className }: SelectProps) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={cn(
        "h-8 px-2.5 pr-6 bg-secondary border border-border rounded-md text-foreground font-sans text-[12.5px] cursor-pointer appearance-none outline-none transition-colors hover:border-primary",
        "bg-[url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' fill='none'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%236b7280' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E\")] bg-no-repeat bg-[right_8px_center]",
        className
      )}
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  )
}

// Tabs (underline style like case queue tabs)
interface TabsProps {
  tabs: { label: string; count?: number }[]
  value: string
  onChange: (value: string) => void
  className?: string
}

export function Tabs({ tabs, value, onChange, className }: TabsProps) {
  return (
    <div
      className={cn(
        "flex gap-0 border-b border-border px-1 bg-secondary",
        className
      )}
    >
      {tabs.map((tab) => (
        <button
          key={tab.label}
          onClick={() => onChange(tab.label)}
          className={cn(
            "px-3 py-2 text-xs font-medium text-muted-foreground cursor-pointer border-b-2 border-transparent transition-all whitespace-nowrap flex items-center gap-1.5 bg-transparent",
            value === tab.label
              ? "text-primary border-primary"
              : "hover:text-foreground"
          )}
        >
          {tab.label}
          {tab.count !== undefined && (
            <span
              className={cn(
                "text-[10px] font-semibold font-mono px-1.5 py-0.5 rounded",
                value === tab.label
                  ? "bg-info-bg text-primary"
                  : "bg-secondary text-muted-foreground"
              )}
            >
              {tab.count}
            </span>
          )}
        </button>
      ))}
    </div>
  )
}
