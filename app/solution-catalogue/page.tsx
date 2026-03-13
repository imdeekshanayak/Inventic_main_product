"use client"

import { useState, useMemo } from "react"
import { DashboardLayout, Content } from "@/components/dashboard/layout"
import { Topbar } from "@/components/dashboard/topbar"
import { DashboardCard } from "@/components/dashboard/card"
import { cn } from "@/lib/utils"
import { 
  Search, 
  ArrowRight, 
  FileText, 
  ShieldCheck, 
  UserCircle, 
  BarChart3, 
  Bug, 
  Mic, 
  Globe, 
  FileInput, 
  Compass, 
  MessageSquare, 
  Store, 
  Upload, 
  Mail, 
  ClipboardList, 
  Briefcase,
  Newspaper,
  Layers,
  Sparkles,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Zap,
  TrendingUp,
  Users,
  Bot,
} from "lucide-react"

// Icon mapping for agents
const iconMap: Record<string, React.ElementType> = {
  "dispute-management": Newspaper,
  "document-analysis": FileText,
  "identity-fraud": ShieldCheck,
  "corporate-client": UserCircle,
  "business-analysis": BarChart3,
  "transaction-analysis": BarChart3,
  "error-debugging": Bug,
  "financial-documents-analysis": FileText,
  "voice-ai-agent": Mic,
  "web-qa": Globe,
  "document-parser": FileInput,
  "merchant-website-agent": Compass,
  "merchant-review-analysis": MessageSquare,
  "merchant-profile-analysis": UserCircle,
  "document-ingestion": Upload,
  "merchant-analysis": Store,
  "quality-assurance": ShieldCheck,
  "email-support": Mail,
  "form-analysis": ClipboardList,
  "resume-screening": Briefcase,
}

interface Agent {
  id: string
  route: string
  title: string
  description: string
  category: string
  status?: "new" | "popular" | "updated"
  usageCount?: number
}

const agents: Agent[] = [
  {
    id: "dispute-management",
    route: "/dispute-management",
    title: "Dispute Management",
    description: "Manage and resolve transaction disputes efficiently with AI-powered analysis",
    category: "fraud",
    status: "popular",
    usageCount: 1284,
  },
  {
    id: "document-analysis",
    route: "/document-analysis",
    title: "Retail Underwriting",
    description: "Automated retail underwriting and document analysis solution",
    category: "document-analysis",
    usageCount: 956,
  },
  {
    id: "identity-fraud",
    route: "/identity-fraud",
    title: "Identity Fraud Detection",
    description: "Detect and prevent identity theft and fraudulent applications in real-time",
    category: "fraud",
    status: "new",
    usageCount: 432,
  },
  {
    id: "corporate-client",
    route: "/corporate-client",
    title: "KYC - New Client Onboarding",
    description: "Streamline Know Your Customer processes for corporate clients",
    category: "document-analysis",
    status: "popular",
    usageCount: 2103,
  },
  {
    id: "business-analysis",
    route: "/business-analysis",
    title: "Business Analysis",
    description: "Gather requirements and analyze business needs with intelligent insights",
    category: "document-analysis",
    usageCount: 678,
  },
  {
    id: "transaction-analysis",
    route: "/transaction-analysis",
    title: "Transaction Analysis",
    description: "Analyze transaction patterns, detect anomalies, and assess risk levels",
    category: "fraud",
    status: "updated",
    usageCount: 1567,
  },
  {
    id: "error-debugging",
    route: "/project-etl",
    title: "Project ETL",
    description: "Analyze system logs and debug errors efficiently with smart diagnostics",
    category: "it",
    usageCount: 234,
  },
  {
    id: "financial-documents-analysis",
    route: "/financial-documents-analysis",
    title: "Financial Documents Analyzer",
    description: "Extract and analyze data from financial statements, invoices, and reports",
    category: "document-analysis",
    usageCount: 891,
  },
  {
    id: "voice-ai-agent",
    route: "/voice-ai-agent",
    title: "Voice AI Agent",
    description: "Voice-based AI agent for orders and customer interactions",
    category: "customer-support",
    status: "new",
    usageCount: 156,
  },
  {
    id: "web-qa",
    route: "/web-qa",
    title: "Web QA",
    description: "Answer questions and extract insights from web content and documentation",
    category: "others",
    usageCount: 423,
  },
  {
    id: "document-parser",
    route: "/document-parser",
    title: "Documents Parser",
    description: "Parse and structure unstructured documents with high accuracy",
    category: "document-analysis",
    usageCount: 1045,
  },
  {
    id: "merchant-website-agent",
    route: "/merchant-website-agent",
    title: "Merchant Website Analysis",
    description: "Crawl and analyze merchant websites to extract business information",
    category: "merchants",
    usageCount: 567,
  },
  {
    id: "merchant-review-analysis",
    route: "/merchant-review-analysis",
    title: "Merchant Review Analysis",
    description: "Analyze customer reviews and feedback to identify sentiment and trends",
    category: "merchants",
    status: "updated",
    usageCount: 789,
  },
  {
    id: "merchant-profile-analysis",
    route: "/merchant-profile-analysis",
    title: "Merchant Profile Analysis",
    description: "Comprehensive merchant profile evaluation including compliance status",
    category: "merchants",
    usageCount: 634,
  },
  {
    id: "document-ingestion",
    route: "/document-ingestion",
    title: "Document Ingestion",
    description: "Upload and ingest documents to create a searchable knowledge base",
    category: "document-analysis",
    usageCount: 512,
  },
  {
    id: "merchant-analysis",
    route: "/merchant-analysis",
    title: "Merchant Risk Analysis",
    description: "Comprehensive merchant risk profiling and ongoing monitoring",
    category: "merchants",
    status: "popular",
    usageCount: 1876,
  },
  {
    id: "quality-assurance",
    route: "/quality-assurance",
    title: "Quality Assurance",
    description: "Manage QA processes and ensure product standards are met",
    category: "customer-support",
    usageCount: 345,
  },
  {
    id: "email-support",
    route: "/email-support",
    title: "Email Support",
    description: "Automated email handling and intelligent support assistant",
    category: "customer-support",
    usageCount: 923,
  },
  {
    id: "form-analysis",
    route: "/form-analysis",
    title: "Form Analysis",
    description: "Intelligent form processing with validation and data extraction",
    category: "document-analysis",
    usageCount: 456,
  },
  {
    id: "resume-screening",
    route: "/resume-screening",
    title: "Resume Screening",
    description: "Automated resume analysis and candidate screening",
    category: "customer-support",
    usageCount: 678,
  },
]

const categories = [
  { id: "all", label: "All Solutions", icon: Layers },
  { id: "fraud", label: "Fraud Detection", icon: ShieldCheck },
  { id: "merchants", label: "Merchants", icon: Store },
  { id: "document-analysis", label: "Document Analysis", icon: FileText },
  { id: "it", label: "IT Operations", icon: Bug },
  { id: "customer-support", label: "Customer Support", icon: Users },
  { id: "others", label: "Others", icon: Globe },
]

// Status badge component
function StatusBadge({ status }: { status: "new" | "popular" | "updated" }) {
  const config = {
    new: { label: "New", bg: "bg-success-bg", text: "text-success", icon: Sparkles },
    popular: { label: "Popular", bg: "bg-warning-bg", text: "text-warning", icon: TrendingUp },
    updated: { label: "Updated", bg: "bg-info-bg", text: "text-info", icon: Zap },
  }
  const { label, bg, text, icon: Icon } = config[status]
  
  return (
    <span className={cn("inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide", bg, text)}>
      <Icon className="w-3 h-3" />
      {label}
    </span>
  )
}

// Solution card with enhanced interactivity
function SolutionCard({ agent, view }: { agent: Agent; view: "grid" | "list" }) {
  const IconComponent = iconMap[agent.id] || FileText
  
  if (view === "list") {
    return (
      <a
        href={agent.route}
        className="group flex items-center gap-4 bg-card border border-border rounded-xl p-4 transition-all duration-200 hover:shadow-md hover:border-primary/30"
      >
        <div className="w-12 h-12 rounded-xl bg-info-bg flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
          <IconComponent className="w-5 h-5 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <h3 className="text-sm font-semibold text-foreground truncate">
              {agent.title}
            </h3>
            {agent.status && <StatusBadge status={agent.status} />}
          </div>
          <p className="text-xs text-muted-foreground line-clamp-1">
            {agent.description}
          </p>
        </div>
        <div className="flex items-center gap-4 shrink-0">
          {agent.usageCount && (
            <div className="text-right hidden sm:block">
              <div className="text-xs font-semibold text-foreground">{agent.usageCount.toLocaleString()}</div>
              <div className="text-[10px] text-muted-foreground">uses</div>
            </div>
          )}
          <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center transition-all duration-200 group-hover:bg-primary group-hover:text-primary-foreground">
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>
      </a>
    )
  }
  
  return (
    <a
      href={agent.route}
      className="group flex flex-col bg-card border border-border rounded-xl overflow-hidden transition-all duration-200 hover:shadow-md hover:border-primary/30 hover:-translate-y-0.5"
    >
      {/* Card Header with gradient accent */}
      <div className="h-1.5 bg-gradient-to-r from-primary/60 via-primary to-primary/60 opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
      
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-start justify-between mb-3">
          <div className="w-12 h-12 rounded-xl bg-info-bg flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
            <IconComponent className="w-5 h-5 text-primary" />
          </div>
          {agent.status && <StatusBadge status={agent.status} />}
        </div>
        
        <h3 className="text-base font-semibold text-foreground mb-1.5 line-clamp-1 group-hover:text-primary transition-colors">
          {agent.title}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2 flex-1">
          {agent.description}
        </p>
        
        {/* Footer with usage stats */}
        <div className="flex items-center justify-between mt-4 pt-3 border-t border-border-secondary">
          {agent.usageCount && (
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Bot className="w-3.5 h-3.5" />
              <span>{agent.usageCount.toLocaleString()} uses</span>
            </div>
          )}
          <div className="flex items-center gap-1 text-xs font-medium text-primary opacity-0 translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0">
            Open <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>
    </a>
  )
}

// Empty state
function EmptyState({ searchQuery, onClear }: { searchQuery: string; onClear: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4">
      <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center mb-4">
        <Search className="w-7 h-7 text-muted-foreground" />
      </div>
      <h3 className="text-lg font-semibold text-foreground mb-1">No solutions found</h3>
      <p className="text-sm text-muted-foreground text-center max-w-sm mb-4">
        {searchQuery 
          ? `No results for "${searchQuery}". Try adjusting your search or browse all categories.`
          : "Try selecting a different category or searching for a solution."
        }
      </p>
      {searchQuery && (
        <button
          onClick={onClear}
          className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium transition-all hover:bg-primary/90"
        >
          Clear Search
        </button>
      )}
    </div>
  )
}

// Category pill button
function CategoryPill({ 
  category, 
  isActive, 
  count, 
  onClick 
}: { 
  category: typeof categories[0]
  isActive: boolean
  count: number
  onClick: () => void 
}) {
  const Icon = category.icon
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all whitespace-nowrap border",
        isActive 
          ? "bg-primary text-primary-foreground border-primary shadow-sm" 
          : "bg-card text-muted-foreground border-border hover:border-primary/30 hover:text-foreground hover:bg-secondary"
      )}
    >
      <Icon className="w-4 h-4" />
      <span>{category.label}</span>
      <span className={cn(
        "px-2 py-0.5 rounded-full text-[11px] font-semibold",
        isActive ? "bg-primary-foreground/20 text-primary-foreground" : "bg-secondary text-muted-foreground"
      )}>
        {count}
      </span>
    </button>
  )
}

// View toggle
function ViewToggle({ view, onChange }: { view: "grid" | "list"; onChange: (v: "grid" | "list") => void }) {
  return (
    <div className="flex border border-border rounded-lg overflow-hidden bg-secondary">
      <button
        onClick={() => onChange("grid")}
        className={cn(
          "px-3 py-1.5 text-xs font-medium transition-all",
          view === "grid" 
            ? "bg-primary text-primary-foreground" 
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        Grid
      </button>
      <button
        onClick={() => onChange("list")}
        className={cn(
          "px-3 py-1.5 text-xs font-medium transition-all border-l border-border",
          view === "list" 
            ? "bg-primary text-primary-foreground" 
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        List
      </button>
    </div>
  )
}

export default function SolutionCataloguePage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [showAll, setShowAll] = useState(false)
  const [view, setView] = useState<"grid" | "list">("grid")

  const filteredAgents = useMemo(() => {
    return agents.filter(agent => {
      const matchesSearch = agent.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           agent.description.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesCategory = selectedCategory === "all" || agent.category === selectedCategory
      return matchesSearch && matchesCategory
    })
  }, [searchQuery, selectedCategory])

  const displayedAgents = showAll ? filteredAgents : filteredAgents.slice(0, 9)
  const shouldShowButton = filteredAgents.length > 9

  const getCategoryCount = (catId: string) => {
    if (catId === "all") return agents.length
    return agents.filter(a => a.category === catId).length
  }

  // Stats for header
  const totalSolutions = agents.length
  const popularCount = agents.filter(a => a.status === "popular").length
  const newCount = agents.filter(a => a.status === "new").length

  return (
    <DashboardLayout>
      <Topbar title="Solution Catalogue" subtitle="AI-powered tools for your workflow" />
      <Content>
        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-card border border-border rounded-xl p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-info-bg flex items-center justify-center">
              <Layers className="w-5 h-5 text-primary" />
            </div>
            <div>
              <div className="text-xl font-semibold text-foreground">{totalSolutions}</div>
              <div className="text-xs text-muted-foreground">Total Solutions</div>
            </div>
          </div>
          <div className="bg-card border border-border rounded-xl p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-warning-bg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-warning" />
            </div>
            <div>
              <div className="text-xl font-semibold text-foreground">{popularCount}</div>
              <div className="text-xs text-muted-foreground">Most Popular</div>
            </div>
          </div>
          <div className="bg-card border border-border rounded-xl p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-success-bg flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-success" />
            </div>
            <div>
              <div className="text-xl font-semibold text-foreground">{newCount}</div>
              <div className="text-xs text-muted-foreground">New This Month</div>
            </div>
          </div>
        </div>

        {/* Search + View Toggle */}
        <div className="flex items-center gap-3 mb-5">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search solutions..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value)
                setShowAll(false)
              }}
              className="w-full h-10 pl-10 pr-4 bg-card border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <span className="sr-only">Clear</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
          <ViewToggle view={view} onChange={setView} />
        </div>

        {/* Category Pills */}
        <div className="flex gap-2 mb-6 pb-5 border-b border-border overflow-x-auto scrollbar-hide">
          {categories.map(category => (
            <CategoryPill
              key={category.id}
              category={category}
              isActive={selectedCategory === category.id}
              count={getCategoryCount(category.id)}
              onClick={() => {
                setSelectedCategory(category.id)
                setShowAll(false)
              }}
            />
          ))}
        </div>

        {/* Results count */}
        {filteredAgents.length > 0 && (
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-muted-foreground">
              Showing <span className="font-medium text-foreground">{displayedAgents.length}</span> of <span className="font-medium text-foreground">{filteredAgents.length}</span> solutions
              {searchQuery && <span> for &quot;{searchQuery}&quot;</span>}
            </p>
          </div>
        )}

        {/* Solutions Grid/List */}
        {filteredAgents.length > 0 ? (
          <>
            <div className={cn(
              view === "grid" 
                ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
                : "flex flex-col gap-3"
            )}>
              {displayedAgents.map(agent => (
                <SolutionCard key={agent.id} agent={agent} view={view} />
              ))}
            </div>

            {/* Show All / Show Less Button */}
            {shouldShowButton && (
              <div className="flex justify-center mt-8">
                <button
                  onClick={() => setShowAll(!showAll)}
                  className="group flex items-center gap-2 px-6 py-2.5 bg-secondary border border-border text-foreground rounded-xl text-sm font-medium transition-all hover:border-primary/30 hover:bg-card"
                >
                  {showAll ? (
                    <>
                      Show Less
                      <ChevronUp className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
                    </>
                  ) : (
                    <>
                      Show All ({filteredAgents.length})
                      <ChevronDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
                    </>
                  )}
                </button>
              </div>
            )}
          </>
        ) : (
          <EmptyState 
            searchQuery={searchQuery} 
            onClear={() => {
              setSearchQuery("")
              setSelectedCategory("all")
            }} 
          />
        )}
      </Content>
    </DashboardLayout>
  )
}
