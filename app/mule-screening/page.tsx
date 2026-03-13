"use client"

import { useState, useRef } from "react"
import { DashboardLayout, Content } from "@/components/dashboard/layout"
import { Topbar } from "@/components/dashboard/topbar"
import { Select, TabBar, Tabs, TimePills } from "@/components/dashboard/filters"
import { KPICard, StatCard } from "@/components/dashboard/kpi-card"
import { DashboardCard, ScoreCard } from "@/components/dashboard/card"
import { MiniBar, DonutChart, TrendChart, ChartLegend, HorizontalBar, LineChart } from "@/components/dashboard/charts"
import {
  DataTable,
  TableHeader,
  TableBody,
  CellId,
  CellName,
  CellType,
  CellTime,
  RiskBadge,
  StatusBadge,
  RowButton,
} from "@/components/dashboard/data-table"
import { Banner } from "@/components/dashboard/banner"
import { ActivityFeed } from "@/components/dashboard/feed"
import { Configuration, getDefaultAgents, getDefaultValidationRules, getDefaultToggleSettings } from "@/components/dashboard/configuration"
import { Monitoring, getMonitoringKPIs, getMonitoringTitle } from "@/components/dashboard/monitoring"
import { AlertTriangle, Users, Search, Shield, TrendingUp, Activity, CheckCircle, Clock, Plus, Settings, X, Upload } from "lucide-react"

// Screening Data
const screeningData = [
  { id: "SCR-78234", subject: "John D. Smith", subjectType: "Individual", screeningType: "Onboarding", matchScore: 87, riskLevel: "high" as const, status: "escalated" as const, timestamp: "14:32", matches: 3 },
  { id: "SCR-78233", subject: "Global Trade Corp", subjectType: "Business", screeningType: "Periodic", matchScore: 72, riskLevel: "medium" as const, status: "progress" as const, timestamp: "14:28", matches: 2 },
  { id: "SCR-78232", subject: "Maria Garcia", subjectType: "Individual", screeningType: "Transaction", matchScore: 45, riskLevel: "low" as const, status: "done" as const, timestamp: "14:15", matches: 0 },
  { id: "SCR-78231", subject: "Tech Solutions Ltd", subjectType: "Business", screeningType: "Onboarding", matchScore: 91, riskLevel: "high" as const, status: "escalated" as const, timestamp: "14:02", matches: 4 },
  { id: "SCR-78230", subject: "Ahmed Hassan", subjectType: "Individual", screeningType: "Real-time", matchScore: 68, riskLevel: "medium" as const, status: "progress" as const, timestamp: "13:45", matches: 1 },
  { id: "SCR-78229", subject: "Pacific Trading Co", subjectType: "Business", screeningType: "Batch", matchScore: 23, riskLevel: "low" as const, status: "done" as const, timestamp: "13:30", matches: 0 },
  { id: "SCR-78228", subject: "Elena Petrova", subjectType: "Individual", screeningType: "Periodic", matchScore: 84, riskLevel: "high" as const, status: "open" as const, timestamp: "13:18", matches: 2 },
]

// Activity Feed Data
const activityFeed = [
  { id: "1", title: "High-risk match detected", subtitle: "SCR-78234 · PEP match found", time: "14:32", color: "#dc2626" },
  { id: "2", title: "Sanctions alert", subtitle: "SCR-78231 · OFAC list match", time: "14:02", color: "#f59e0b" },
  { id: "3", title: "Screening cleared", subtitle: "SCR-78232 · No matches found", time: "14:15", color: "#059669" },
  { id: "4", title: "Batch processing complete", subtitle: "186 subjects screened", time: "12:00", color: "#1e5fd4" },
]

// Monitoring Data
const monitoringData = [
  { id: "MON-5521", subject: "VIP Client Pool", metric: "Screening Volume", current: "847", threshold: "500", status: "breach" as const, time: "15:42" },
  { id: "MON-5520", subject: "Real-time Queue", metric: "Response Time", current: "2.4s", threshold: "1.5s", status: "warning" as const, time: "14:28" },
  { id: "MON-5519", subject: "Batch Processing", metric: "Queue Depth", current: "124", threshold: "200", status: "normal" as const, time: "12:15" },
  { id: "MON-5518", subject: "Watchlist Updates", metric: "Sync Status", current: "Current", threshold: "24hr", status: "normal" as const, time: "11:02" },
]

// Add Case Modal
function AddCaseModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [formData, setFormData] = useState({
    subjectName: "",
    subjectType: "Individual",
    screeningType: "Onboarding",
    priority: "Medium",
    notes: "",
    documents: [] as File[],
  })

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Submitting screening:", formData)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-card border border-border rounded-2xl w-full max-w-lg mx-4 shadow-2xl" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <div>
            <h2 className="text-lg font-semibold text-foreground">New Screening Case</h2>
            <p className="text-sm text-muted-foreground">Create a new screening request</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-secondary rounded-lg transition-colors">
            <X className="size-5 text-muted-foreground" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-foreground">Subject Name</label>
              <input
                type="text"
                value={formData.subjectName}
                onChange={e => setFormData(prev => ({ ...prev, subjectName: e.target.value }))}
                className="px-3 py-2 text-sm bg-secondary border border-border rounded-lg outline-none focus:border-primary"
                placeholder="Enter subject name"
                required
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-foreground">Subject Type</label>
              <select
                value={formData.subjectType}
                onChange={e => setFormData(prev => ({ ...prev, subjectType: e.target.value }))}
                className="px-3 py-2 text-sm bg-secondary border border-border rounded-lg outline-none focus:border-primary"
              >
                <option>Individual</option>
                <option>Business</option>
                <option>Vessel</option>
                <option>Aircraft</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-foreground">Screening Type</label>
              <select
                value={formData.screeningType}
                onChange={e => setFormData(prev => ({ ...prev, screeningType: e.target.value }))}
                className="px-3 py-2 text-sm bg-secondary border border-border rounded-lg outline-none focus:border-primary"
              >
                <option>Onboarding</option>
                <option>Periodic</option>
                <option>Transaction</option>
                <option>Real-time</option>
                <option>Manual</option>
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-foreground">Priority</label>
              <select
                value={formData.priority}
                onChange={e => setFormData(prev => ({ ...prev, priority: e.target.value }))}
                className="px-3 py-2 text-sm bg-secondary border border-border rounded-lg outline-none focus:border-primary"
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
                <option>Urgent</option>
              </select>
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-foreground">Notes</label>
            <textarea
              value={formData.notes}
              onChange={e => setFormData(prev => ({ ...prev, notes: e.target.value }))}
              className="px-3 py-2 text-sm bg-secondary border border-border rounded-lg outline-none focus:border-primary min-h-[80px] resize-none"
              placeholder="Additional notes..."
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-foreground">Supporting Documents</label>
            <input ref={fileInputRef} type="file" className="hidden" multiple onChange={e => {
              if (e.target.files) setFormData(prev => ({ ...prev, documents: [...prev.documents, ...Array.from(e.target.files!)] }))
            }} />
            <button type="button" onClick={() => fileInputRef.current?.click()} className="flex items-center justify-center gap-2 px-4 py-3 border-2 border-dashed border-border rounded-lg text-sm text-muted-foreground hover:border-primary hover:text-primary transition-colors">
              <Upload className="size-4" />
              Click to upload files
            </button>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 border border-border rounded-lg text-sm font-medium hover:bg-secondary transition-colors">
              Cancel
            </button>
            <button type="submit" className="flex-1 px-4 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
              Create Screening
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

// Dashboard Segment
function DashboardSegment() {
  const [screeningTab, setScreeningTab] = useState("All")
  const [timePeriod, setTimePeriod] = useState("7D")

  return (
    <Content>
      {/* KPI Row */}
      <div className="grid grid-cols-4 gap-3">
        <KPICard
          icon={Search}
          iconColor="primary"
          value="12,847"
          valueColor="primary"
          label="Total Screenings"
          delta="↑ 8.3%"
          deltaType="up"
          footer="This month · all methods"
        />
        <KPICard
          icon={AlertTriangle}
          iconColor="danger"
          value="342"
          valueColor="danger"
          label="Flagged Matches"
          delta="↑ 12.1%"
          deltaType="up"
          footer="Requires review"
        />
        <KPICard
          icon={Activity}
          iconColor="warning"
          value="2.66%"
          valueColor="warning"
          label="Match Rate"
          delta="↓ 0.4%"
          deltaType="down"
          footer="Avg. match rate"
        />
        <KPICard
          icon={TrendingUp}
          iconColor="success"
          value="1.2s"
          valueColor="success"
          label="Avg. Response"
          delta="↓ 15%"
          deltaType="down"
          footer="Real-time screening"
        />
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-3">
        <StatCard icon={Users} iconColor="primary" value="8,234" label="Subjects Screened" delta="↑ 12% vs last month" deltaType="up" />
        <StatCard icon={Shield} iconColor="warning" value="4" label="Watchlists Active" delta="OFAC, UN, EU, PEP" deltaType="flat" />
        <StatCard icon={CheckCircle} iconColor="success" value="96.4%" label="Auto-Clear Rate" delta="↑ 2.1% improvement" deltaType="down" />
      </div>

      {/* Chart + Right Panels */}
      <div className="grid grid-cols-[1fr_280px] gap-3.5">
        <DashboardCard
          title="Screening Trend"
          subtitle="Volume by method · weekly"
          action={<TimePills options={["7D", "30D", "90D"]} value={timePeriod} onChange={setTimePeriod} />}
          noPadding
        >
          <TrendChart height={200} />
          <div className="flex items-center justify-between px-4 pb-3 text-[11px] text-muted-foreground/70 font-mono">
            <ChartLegend items={[{ color: "#0038C1", label: "Real-time" }, { color: "#F59E0B", label: "Batch" }, { color: "#DC2626", label: "Manual" }]} />
            <span>Last 7 days</span>
          </div>
        </DashboardCard>

        <div className="flex flex-col gap-3.5">
          <ScoreCard label="Clear Rate" sublabel="Auto-cleared screenings" score={96} total="of 12,847 screenings" color="var(--success)" />
          <DashboardCard title="Match Distribution" action={<span className="text-xs text-primary cursor-pointer font-medium hover:underline">All</span>} noPadding className="flex-1">
            <div className="flex flex-col">
              <MiniBar label="PEP Matches" value={34} color="#dc2626" displayValue="116" />
              <MiniBar label="Sanctions" value={28} color="#d97706" displayValue="96" />
              <MiniBar label="Adverse Media" value={22} color="#1e5fd4" displayValue="75" />
              <MiniBar label="Watchlist" value={16} color="#059669" displayValue="55" />
            </div>
          </DashboardCard>
        </div>
      </div>

      {/* Row 3: Breakdown + Donut */}
      <div className="grid grid-cols-[1fr_320px] gap-3.5">
        <DashboardCard title="Risk Level Breakdown" subtitle="This week · by screening result" noPadding>
          <div className="p-4 flex flex-col gap-3">
            <HorizontalBar label="High Risk" value={58} max={100} color="#dc2626" displayValue="58" />
            <HorizontalBar label="Medium Risk" value={142} max={200} color="#d97706" displayValue="142" />
            <HorizontalBar label="Low Risk" value={325} max={400} color="#059669" displayValue="325" />
          </div>
        </DashboardCard>

        <DashboardCard title="Screening by Type" subtitle="Distribution of methods" className="flex flex-col items-center justify-center">
          <DonutChart value={68} total={100} color="var(--primary)" size={120} strokeWidth={14} label="68%" sublabel="Real-time" />
          <div className="mt-4 flex gap-4 text-xs">
            <div className="flex items-center gap-1.5"><div className="size-2 rounded-full bg-primary" /><span className="text-muted-foreground">Real-time 68%</span></div>
            <div className="flex items-center gap-1.5"><div className="size-2 rounded-full bg-warning" /><span className="text-muted-foreground">Batch 24%</span></div>
            <div className="flex items-center gap-1.5"><div className="size-2 rounded-full bg-muted-foreground" /><span className="text-muted-foreground">Manual 8%</span></div>
          </div>
        </DashboardCard>
      </div>

      {/* Screening Results Table */}
      <DashboardCard
        title="Recent Screenings"
        subtitle="Live · sorted by match score"
        action={<div className="flex gap-1.5"><RowButton>Filter</RowButton><RowButton>Export</RowButton></div>}
        noPadding
      >
        <Tabs
          tabs={[{ label: "All", count: 342 }, { label: "Flagged", count: 89 }, { label: "Pending", count: 42 }, { label: "Cleared", count: 211 }]}
          value={screeningTab}
          onChange={setScreeningTab}
        />
        <DataTable>
          <TableHeader>
            <th>Screening ID</th>
            <th>Subject</th>
            <th>Type</th>
            <th>Method</th>
            <th>Match Score</th>
            <th>Risk</th>
            <th>Status</th>
            <th>Time</th>
            <th></th>
          </TableHeader>
          <TableBody>
            {screeningData.map((row) => (
              <tr key={row.id}>
                <td><CellId>{row.id}</CellId></td>
                <td>
                  <div className="flex flex-col">
                    <CellName>{row.subject}</CellName>
                    <span className="text-[10px] text-muted-foreground">{row.matches} match{row.matches !== 1 ? 'es' : ''}</span>
                  </div>
                </td>
                <td>
                  <span className={`inline-flex px-1.5 py-0.5 rounded text-[10px] font-medium ${row.subjectType === 'Individual' ? 'bg-info-bg text-primary' : 'bg-warning-bg text-warning'}`}>
                    {row.subjectType}
                  </span>
                </td>
                <td><CellType>{row.screeningType}</CellType></td>
                <td>
                  <div className="flex items-center gap-2">
                    <div className="w-12 h-1 bg-border rounded overflow-hidden">
                      <div className={`h-full rounded ${row.matchScore >= 80 ? 'bg-danger' : row.matchScore >= 60 ? 'bg-warning' : 'bg-success'}`} style={{ width: `${row.matchScore}%` }} />
                    </div>
                    <span className="text-[11px] font-mono font-medium">{row.matchScore}%</span>
                  </div>
                </td>
                <td><RiskBadge level={row.riskLevel} score={row.matchScore} /></td>
                <td><StatusBadge status={row.status} /></td>
                <td><CellTime>{row.timestamp}</CellTime></td>
                <td><RowButton>Review</RowButton></td>
              </tr>
            ))}
          </TableBody>
        </DataTable>
      </DashboardCard>
    </Content>
  )
}

// Cases Segment
function CasesSegment({ onAddCase }: { onAddCase: () => void }) {
  const [caseTab, setCaseTab] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")

  const allCases = [
    ...screeningData,
    { id: "SCR-78225", subject: "Robert Chen", subjectType: "Individual", screeningType: "Manual", matchScore: 56, riskLevel: "medium" as const, status: "progress" as const, timestamp: "Yesterday", matches: 1 },
    { id: "SCR-78220", subject: "Alpha Industries", subjectType: "Business", screeningType: "Periodic", matchScore: 78, riskLevel: "high" as const, status: "escalated" as const, timestamp: "Yesterday", matches: 3 },
  ]

  return (
    <Content>
      <DashboardCard
        title="All Screening Cases"
        subtitle="Manage screening requests and results"
        action={
          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder="Search cases..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-8 px-3 text-sm bg-secondary border border-border rounded-lg outline-none focus:border-primary w-64"
            />
            <RowButton>Filter</RowButton>
            <RowButton>Export</RowButton>
          </div>
        }
        noPadding
      >
        <Tabs
          tabs={[
            { label: "All", count: allCases.length },
            { label: "Flagged", count: 4 },
            { label: "Pending", count: 3 },
            { label: "Cleared", count: 2 },
          ]}
          value={caseTab}
          onChange={setCaseTab}
        />
        <DataTable>
          <TableHeader>
            <th>Screening ID</th>
            <th>Subject</th>
            <th>Type</th>
            <th>Method</th>
            <th>Match Score</th>
            <th>Risk</th>
            <th>Status</th>
            <th>Time</th>
            <th></th>
          </TableHeader>
          <TableBody>
            {allCases.map((row) => (
              <tr key={row.id}>
                <td><CellId>{row.id}</CellId></td>
                <td>
                  <div className="flex flex-col">
                    <CellName>{row.subject}</CellName>
                    <span className="text-[10px] text-muted-foreground">{row.matches} match{row.matches !== 1 ? 'es' : ''}</span>
                  </div>
                </td>
                <td>
                  <span className={`inline-flex px-1.5 py-0.5 rounded text-[10px] font-medium ${row.subjectType === 'Individual' ? 'bg-info-bg text-primary' : 'bg-warning-bg text-warning'}`}>
                    {row.subjectType}
                  </span>
                </td>
                <td><CellType>{row.screeningType}</CellType></td>
                <td>
                  <div className="flex items-center gap-2">
                    <div className="w-12 h-1 bg-border rounded overflow-hidden">
                      <div className={`h-full rounded ${row.matchScore >= 80 ? 'bg-danger' : row.matchScore >= 60 ? 'bg-warning' : 'bg-success'}`} style={{ width: `${row.matchScore}%` }} />
                    </div>
                    <span className="text-[11px] font-mono font-medium">{row.matchScore}%</span>
                  </div>
                </td>
                <td><RiskBadge level={row.riskLevel} score={row.matchScore} /></td>
                <td><StatusBadge status={row.status} /></td>
                <td><CellTime>{row.timestamp}</CellTime></td>
                <td><RowButton>Review</RowButton></td>
              </tr>
            ))}
          </TableBody>
        </DataTable>
      </DashboardCard>
    </Content>
  )
}

// Monitoring Segment
function MonitoringSegment({ period, setPeriod }: { period: string; setPeriod: (v: string) => void }) {
  const [monitorTab, setMonitorTab] = useState("All")

  return (
    <Content>
      {/* KPI Row */}
      <div className="grid grid-cols-4 gap-3">
        <KPICard icon={Shield} iconColor="primary" value="4" valueColor="primary" label="Watchlists Active" delta="100%" deltaType="flat" footer="OFAC, UN, EU, PEP" />
        <KPICard icon={AlertTriangle} iconColor="danger" value="12" valueColor="danger" label="System Alerts" delta="↑ 3" deltaType="up" footer="Requires attention" />
        <KPICard icon={Clock} iconColor="warning" value="1.8s" valueColor="warning" label="Avg Response" delta="↓ 12%" deltaType="down" footer="Real-time screening" />
        <KPICard icon={CheckCircle} iconColor="success" value="99.9%" valueColor="success" label="Uptime" delta="→ 0%" deltaType="flat" footer="System availability" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-[1fr_320px] gap-3.5">
        <DashboardCard
          title="System Performance"
          subtitle="Response time trends"
          action={<Select options={[{ label: "Weekly", value: "Weekly" }, { label: "Monthly", value: "Monthly" }]} value="Weekly" onChange={() => {}} className="h-7 text-[11.5px]" />}
          noPadding
        >
          <TrendChart height={200} />
          <div className="flex items-center justify-between px-4 pb-3 text-[11px] text-muted-foreground/70 font-mono">
            <ChartLegend items={[{ color: "#0038C1", label: "Avg Response" }, { color: "#F59E0B", label: "Peak Load" }, { color: "#DC2626", label: "Errors" }]} />
            <span>Mon — Sun</span>
          </div>
        </DashboardCard>

        <div className="flex flex-col gap-3.5">
          <ScoreCard label="System Health" sublabel="All services operational" score={99} total="uptime this month" color="var(--success)" />
          <DashboardCard title="Watchlist Status" action={<span className="text-xs text-primary cursor-pointer font-medium hover:underline">Manage</span>} noPadding className="flex-1">
            <div className="flex flex-col">
              <MiniBar label="OFAC" value={100} color="#059669" displayValue="Current" />
              <MiniBar label="UN Sanctions" value={100} color="#059669" displayValue="Current" />
              <MiniBar label="EU Sanctions" value={100} color="#059669" displayValue="Current" />
              <MiniBar label="PEP Lists" value={95} color="#d97706" displayValue="Updating" />
            </div>
          </DashboardCard>
        </div>
      </div>

      {/* Monitoring Table */}
      <DashboardCard
        title="System Monitoring"
        subtitle="Real-time system metrics"
        action={<div className="flex gap-1.5"><RowButton>Filter</RowButton><RowButton>Export</RowButton></div>}
        noPadding
      >
        <Tabs
          tabs={[{ label: "All", count: monitoringData.length }, { label: "Breaches", count: 1 }, { label: "Warnings", count: 1 }, { label: "Normal", count: 2 }]}
          value={monitorTab}
          onChange={setMonitorTab}
        />
        <DataTable>
          <TableHeader>
            <th>Monitor ID</th>
            <th>Subject</th>
            <th>Metric</th>
            <th>Current</th>
            <th>Threshold</th>
            <th>Status</th>
            <th>Time</th>
            <th></th>
          </TableHeader>
          <TableBody>
            {monitoringData.map((row) => (
              <tr key={row.id}>
                <td><CellId>{row.id}</CellId></td>
                <td><CellName>{row.subject}</CellName></td>
                <td><CellType>{row.metric}</CellType></td>
                <td><span className="font-mono text-xs font-medium">{row.current}</span></td>
                <td><span className="font-mono text-xs text-muted-foreground">{row.threshold}</span></td>
                <td>
                  <span className={`inline-flex px-2 py-0.5 rounded text-[10px] font-semibold ${
                    row.status === "breach" ? "bg-danger-bg text-danger" :
                    row.status === "warning" ? "bg-warning-bg text-warning" : "bg-success-bg text-success"
                  }`}>
                    {row.status === "breach" ? "Breach" : row.status === "warning" ? "Warning" : "Normal"}
                  </span>
                </td>
                <td><CellTime>{row.time}</CellTime></td>
                <td><RowButton>View</RowButton></td>
              </tr>
            ))}
          </TableBody>
        </DataTable>
      </DashboardCard>
    </Content>
  )
}

// Configuration Segment
function ConfigurationSegment() {
  return (
    <Content>
      <Configuration
        title="Configuration"
        subtitle="Manage mule screening settings and thresholds"
        agents={getDefaultAgents("card")}
        validationRules={getDefaultValidationRules("card")}
        toggleSettings={getDefaultToggleSettings("card")}
        onSave={(data) => console.log("Saved:", data)}
      />
    </Content>
  )
}

export default function MuleScreeningPage() {
  const [activeTab, setActiveTab] = useState("Dashboard")
  const [period, setPeriod] = useState("Last 7 Days")
  const [showAddCaseModal, setShowAddCaseModal] = useState(false)

  return (
    <DashboardLayout>
      <Topbar title="Mule Screening" subtitle="Real-time and batch screening against global watchlists">
        <TabBar
          tabs={["Dashboard", "Cases", "Monitoring", "Configuration"]}
          value={activeTab}
          onChange={setActiveTab}
        />
        <Select
          options={[
            { label: "Today", value: "Today" },
            { label: "Last 7 Days", value: "Last 7 Days" },
            { label: "Last 30 Days", value: "Last 30 Days" },
          ]}
          value={period}
          onChange={setPeriod}
        />
        <button className="p-2 rounded-lg hover:bg-secondary transition-colors relative">
          <Settings className="size-4 text-muted-foreground" />
          <span className="absolute -top-0.5 -right-0.5 size-4 bg-danger text-[10px] text-white rounded-full flex items-center justify-center font-medium">2</span>
        </button>
        {activeTab === "Cases" && (
          <button
            onClick={() => setShowAddCaseModal(true)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium text-sm hover:bg-primary/90 transition-colors"
          >
            <Plus className="size-4" />
            New Case
          </button>
        )}
      </Topbar>

      <Banner
        icon={Search}
        title="Mule Screening Dashboard"
        subtitle="Real-time screening against global watchlists and sanctions"
        gradient="bg-brand"
      />

      {activeTab === "Dashboard" && <DashboardSegment />}
      {activeTab === "Cases" && <CasesSegment onAddCase={() => setShowAddCaseModal(true)} />}
      {activeTab === "Monitoring" && <MonitoringSegment period={period} setPeriod={setPeriod} />}
      {activeTab === "Configuration" && <ConfigurationSegment />}

      <AddCaseModal isOpen={showAddCaseModal} onClose={() => setShowAddCaseModal(false)} />
    </DashboardLayout>
  )
}
