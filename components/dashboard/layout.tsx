"use client"

import { useState, createContext, useContext } from "react"
import { Sidebar } from "./sidebar"
import { cn } from "@/lib/utils"

interface DashboardContextValue {
  sidebarCollapsed: boolean
  setSidebarCollapsed: (collapsed: boolean) => void
}

const DashboardContext = createContext<DashboardContextValue>({
  sidebarCollapsed: false,
  setSidebarCollapsed: () => {},
})

export const useDashboard = () => useContext(DashboardContext)

interface DashboardLayoutProps {
  children: React.ReactNode
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  return (
    <DashboardContext.Provider value={{ sidebarCollapsed, setSidebarCollapsed }}>
      <div className="flex min-h-screen bg-background">
        <Sidebar />
        <main
          className={cn(
            "flex-1 flex flex-col min-h-screen transition-[margin-left] duration-200 ease-out",
            sidebarCollapsed ? "ml-[60px]" : "ml-[220px]"
          )}
        >
          {children}
        </main>
      </div>
    </DashboardContext.Provider>
  )
}

// Content wrapper with scroll
interface ContentProps {
  children: React.ReactNode
  className?: string
}

export function Content({ children, className }: ContentProps) {
  return (
    <div
      className={cn(
        "px-5 py-4 flex-1 overflow-y-auto max-h-[calc(100vh-52px)] flex flex-col gap-3.5",
        "[&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-thumb]:bg-border [&::-webkit-scrollbar-thumb]:rounded",
        className
      )}
    >
      {children}
    </div>
  )
}
