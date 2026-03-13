"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  LayoutGrid,
  AlertTriangle,
  Users,
  Monitor,
  User,
  ChevronRight,
  ChevronLeft,
  Activity,
} from "lucide-react"

interface NavItem {
  label: string
  href?: string
  icon: React.ReactNode
  children?: { label: string; href: string }[]
}

interface NavGroup {
  label: string
  items: NavItem[]
}

const navigation: NavGroup[] = [
  {
    label: "Overview",
    items: [
      {
        label: "Dashboard",
        href: "/",
        icon: <LayoutGrid className="size-[15px]" />,
      },
    ],
  },
  {
    label: "Transaction Fraud",
    items: [
      {
        label: "Transaction Fraud",
        icon: <AlertTriangle className="size-[15px]" />,
        children: [
          { label: "Merchant Fraud", href: "/merchant-fraud" },
          { label: "Card Fraud", href: "/card-fraud" },
          { label: "Merchant Onboarding", href: "/merchant-onboarding" },
          { label: "Prioritization", href: "/merchant-prioritization" },
        ],
      },
    ],
  },
  {
    label: "AML & Money Mule",
    items: [
      {
        label: "AML & Money Mule",
        icon: <Users className="size-[15px]" />,
        children: [
          { label: "AML Investigation", href: "/aml-investigation" },
          { label: "Mule Screening", href: "/mule-screening" },
          { label: "Mule Investigation", href: "/mule-investigation" },
        ],
      },
    ],
  },
  {
    label: "Platform",
    items: [
      {
        label: "Solution Catalogue",
        href: "/solution-catalogue",
        icon: <Monitor className="size-[15px]" />,
      },
      {
        label: "Account",
        href: "/account",
        icon: <User className="size-[15px]" />,
      },
    ],
  },
]

export function Sidebar() {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)
  const [openSections, setOpenSections] = useState<string[]>(["Transaction Fraud", "AML & Money Mule"])
  const [hoveredItem, setHoveredItem] = useState<string | null>(null)

  useEffect(() => {
    navigation.forEach((group) => {
      group.items.forEach((item) => {
        if (item.children?.some((child) => pathname === child.href)) {
          if (!openSections.includes(item.label)) {
            setOpenSections((prev) => [...prev, item.label])
          }
        }
      })
    })
  }, [pathname])

  const toggleSection = (label: string) => {
    setOpenSections((prev) =>
      prev.includes(label) ? prev.filter((l) => l !== label) : [...prev, label]
    )
  }

  const isActive = (href?: string, children?: { href: string }[]) => {
    if (href && pathname === href) return true
    if (children?.some((child) => pathname === child.href)) return true
    return false
  }

  const isChildActive = (href: string) => pathname === href

  return (
    <aside
      className={cn(
        "h-screen bg-sidebar-bg flex flex-col flex-shrink-0 fixed left-0 top-0 z-50 transition-all duration-300",
        collapsed ? "w-[60px]" : "w-[220px]"
      )}
    >
      {/* Logo */}
      <div
        className={cn(
          "h-14 flex items-center gap-3 border-b border-sidebar-border",
          collapsed ? "justify-center px-2" : "px-4"
        )}
      >
        <div className="size-8 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
          <Activity className="size-4 text-white" />
        </div>
        {!collapsed && (
          <span className="text-[15px] font-semibold text-white tracking-tight">
            Inventic
          </span>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-3 overflow-y-auto scrollbar-hidden">
        {navigation.map((group) => (
          <div key={group.label} className="mb-1">
            {!collapsed && (
              <div className="px-4 pt-4 pb-2 text-[10px] font-semibold text-white/30 uppercase tracking-wider">
                {group.label}
              </div>
            )}
            {group.items.map((item) => (
              <div key={item.label} className="relative">
                {item.href && !item.children ? (
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 px-4 py-2.5 mx-2 rounded-md cursor-pointer text-[13px] font-medium transition-colors relative",
                      collapsed && "justify-center px-2",
                      isActive(item.href)
                        ? "text-white bg-sidebar-accent"
                        : "text-sidebar-foreground hover:text-sidebar-foreground-active hover:bg-white/5"
                    )}
                    onMouseEnter={() => setHoveredItem(item.label)}
                    onMouseLeave={() => setHoveredItem(null)}
                  >
                    {isActive(item.href) && (
                      <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-4 bg-primary rounded-r" />
                    )}
                    {item.icon}
                    {!collapsed && <span>{item.label}</span>}
                    {collapsed && hoveredItem === item.label && (
                      <div className="absolute left-full ml-2 bg-card text-foreground text-xs px-2 py-1 rounded shadow-lg whitespace-nowrap z-50">
                        {item.label}
                      </div>
                    )}
                  </Link>
                ) : (
                  <>
                    <button
                      onClick={() => toggleSection(item.label)}
                      className={cn(
                        "w-full flex items-center gap-3 px-4 py-2.5 mx-2 rounded-md cursor-pointer text-[13px] font-medium transition-colors relative",
                        collapsed && "justify-center px-2 mx-2",
                        isActive(undefined, item.children)
                          ? "text-white bg-sidebar-accent"
                          : "text-sidebar-foreground hover:text-sidebar-foreground-active hover:bg-white/5"
                      )}
                      style={{ width: collapsed ? "auto" : "calc(100% - 16px)" }}
                      onMouseEnter={() => setHoveredItem(item.label)}
                      onMouseLeave={() => setHoveredItem(null)}
                    >
                      {isActive(undefined, item.children) && (
                        <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-4 bg-primary rounded-r" />
                      )}
                      {item.icon}
                      {!collapsed && (
                        <>
                          <span className="flex-1 text-left">{item.label}</span>
                          <ChevronRight
                            className={cn(
                              "size-3.5 text-white/30 transition-transform",
                              openSections.includes(item.label) && "rotate-90"
                            )}
                          />
                        </>
                      )}
                      {collapsed && hoveredItem === item.label && (
                        <div className="absolute left-full ml-2 bg-card text-foreground rounded shadow-lg z-50 min-w-[160px]">
                          <div className="px-3 py-2 text-xs font-semibold border-b border-border">
                            {item.label}
                          </div>
                          {item.children?.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className={cn(
                                "block px-3 py-2 text-xs hover:bg-muted transition-colors",
                                isChildActive(child.href)
                                  ? "text-primary font-medium"
                                  : "text-muted-foreground"
                              )}
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </button>
                    {!collapsed && item.children && (
                      <div
                        className={cn(
                          "overflow-hidden transition-all duration-200",
                          openSections.includes(item.label)
                            ? "max-h-[200px] opacity-100"
                            : "max-h-0 opacity-0"
                        )}
                      >
                        <div className="ml-6 pl-4 border-l border-white/10 my-1">
                          {item.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className={cn(
                                "block py-2 px-3 text-[12px] rounded cursor-pointer transition-colors",
                                isChildActive(child.href)
                                  ? "text-white bg-white/5"
                                  : "text-white/40 hover:text-white/80"
                              )}
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            ))}
          </div>
        ))}
      </nav>

      {/* Collapse Button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-20 size-6 bg-card border border-border rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors shadow-sm"
      >
        {collapsed ? (
          <ChevronRight className="size-3" />
        ) : (
          <ChevronLeft className="size-3" />
        )}
      </button>

      {/* User Footer */}
      <div className="p-3 border-t border-sidebar-border">
        <div
          className={cn(
            "flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-colors hover:bg-white/5",
            collapsed && "justify-center"
          )}
        >
          <div className="size-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center flex-shrink-0">
            <span className="text-xs font-semibold text-white">JD</span>
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <div className="text-[13px] font-medium text-white truncate">
                John Doe
              </div>
              <div className="text-[11px] text-white/40 truncate">
                Admin
              </div>
            </div>
          )}
        </div>
      </div>
    </aside>
  )
}
