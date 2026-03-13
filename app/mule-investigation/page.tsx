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
import { AlertTriangle, Users, FileSearch, Shield, Clock, Network, GitBranch, Scale, Plus, Settings, X, Upload, TrendingUp, CheckCircle } from "lucide-react"

// Investigation Data
const investigationData = [
  { id: "MUL-4521", subject: "Network Alpha", subjectType: "Network", muleType: "Money Mule", accountsLinked: 12, totalFlow: "$847,230", risk: 94, status: "escalated" as const, analyst: "James Wilson", time: "15:42" },
  { id: "MUL-4520", subject: "Rodriguez, Carlos", subjectType: "Individual", muleType: "Structuring", accountsLinked: 3, totalFlow: "$156,890", risk: 78, status: "progress" as const, analyst: "Sarah Chen", time: "14:28" },
  { id: "MUL-4519", subject: "Quick Cash LLC", subjectType: "Business", muleType: "Layering", accountsLinked: 8, totalFlow: "$523,400", risk: 86, status: "open" as const, analyst: "Unassigned", time: "12:15" },
  { id: "MUL-4518", subject: "Network Beta", subjectType: "Network", muleType: "Smurfing", accountsLinked: 24, totalFlow: "$1,234,500", risk: 97, status: "escalated" as const, analyst: "Michael Brown", time: "11:02" },
  { id: "MUL-4517", subject: "Petrov, Alexei", subjectType: "Individual", muleType: "Money Mule", accountsLinked: 2, totalFlow: "$45,670", risk: 62, status: "progress" as const, analyst: "Emily Davis", time: "10:45" },
  { id: "MUL-4516", subject: "Global Transfers Inc", subjectType: "Business", muleType: "Layering", accountsLinked: 15, totalFlow: "$892,340", risk: 91, status: "escalated" as const, analyst: "James Wilson", time: "09:30" },
]

// Activity Feed Data
const activityFeed = [
  { id: "1", title: "Network Alpha escalated", subtitle: "12 linked accounts · $847K total flow", time: "15:42", color: "#dc2626" },
  { id: "2", title: "New mule pattern detected", subtitle: "AI flagged structuring behavior", time: "14:28", color: "#f59e0b" },
  { id: "3", title: "MUL-4515 closed", subtitle: "False positive · cleared by Sarah Chen", time: "12:18", color: "#059669" },
  { id: "4", title: "Batch analysis completed", subtitle: "186 accounts scanned · 8 flagged", time: "09:00", color: "#1e5fd4" },
]

// Monitoring Data
const monitoringData = [
  { id: "MON-6521", subject: "High-Risk Network", metric: "Account Velocity", current: "24/day", threshold: "10/day", status: "breach" as const, time: "15:42" },
  { id: "MON-6520", subject: "Suspicious Pattern", metric: "Transaction Volume", current: "$847K", threshold: "$500K", status: "warning" as const, time: "14:28" },
  { id: "MON-6519", subject: "New Mule Cluster", metric: "Link Count", current: "8", threshold: "15", status: "normal" as const, time: "12:15" },
  { id: "MON-6518", subject: "Geographic Spread", metric: "Country Count", current: "4", threshold: "5", status: "normal" as const, time: "11:02" },
]

// Add Case Modal
function AddCaseModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [formData, setFormData] = useState({
    subjectName: "",
    subjectType: "Individual",
    muleType: "Money Mule",
    priority: "Medium",
    description: "",
    documents: [] as File[],
  })

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Submitting investigation:", formData)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-card border border-border rounded-2xl w-full max-w-lg mx-4 shadow-2xl" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <div>
            <h2 className="text-lg font-semibold text-foreground">New Mule Investigation</h2>
            <p className="text-sm text-muted-foreground">Create a new investigation case</p>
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
                <option>Network</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-foreground">Mule Type</label>
              <select
                value={formData.muleType}
                onChange={e => setFormData(prev => ({ ...prev, muleType: e.target.value }))}
                className="px-3 py-2 text-sm bg-secondary border border-border rounded-lg outline-none focus:border-primary"
              >
                <option>Money Mule</option>
                <option>Structuring</option>
                <option>Layering</option>
                <option>Smurfing</option>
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
                <option>Critical</option>
              </select>
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-foreground">Description</label>
            <textarea
              value={formData.description}
              onChange={e => setFormData(prev => ({ ...prev, description: e.target.value }))}
              className="px-3 py-2 text-sm bg-secondary border border-border rounded-lg outline-none focus:border-primary min-h-[80px] resize-none"
              placeholder="Describe the suspicious activity..."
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
              Create Investigation
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

// Dashboard Segment
function DashboardSegment() {
  const [investigationTab, setInvestigationTab] = useState("All")
  const [timePeriod, setTimePeriod] = useState("7D")

  return (
    <Content>
      {/* KPI Row */}
      <div className="grid grid-cols-4 gap-3">
        <KPICard
          icon={FileSearch}
          iconColor="primary"
          value="47"
          valueColor="primary"
          label="Active Investigations"
          delta="↑ 15%"
          deltaType="up"
          footer="12 high-risk · needs attention"
        />
        <KPICard
          icon={Network}
          iconColor="danger"
          value="8"
          valueColor="danger"
          label="Networks Identified"
          delta="↑ 3"
          deltaType="up"
          footer="142 linked accounts total"
        />
        <KPICard
          icon={Scale}
          iconColor="warning"
          value="$4.2M"
          valueColor="warning"
          label="Total Flow Under Review"
          delta="↑ 28%"
          deltaType="up"
          footer="Suspicious transactions"
        />
        <KPICard
          icon={Clock}
          iconColor="success"
          value="4.2d"
          valueColor="success"
          label="Avg. Resolution Time"
          delta="↓ 18%"
          deltaType="down"
          footer="Improved from 5.1 days"
        />
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-3">
        <StatCard icon={TrendingUp} iconColor="primary" value="142" label="Linked Accounts" delta="↑ 24% vs last month" deltaType="up" />
        <StatCard icon={Users} iconColor="warning" value="12" label="Analysts Active" delta="2 on high-risk cases" deltaType="flat" />
        <StatCard icon={CheckCircle} iconColor="success" value="78%" label="Resolution Rate" delta="↑ 5% improvement" deltaType="down" />
      </div>

      {/* Chart + Right Panels */}
      <div className="grid grid-cols-[1fr_280px] gap-3.5">
        <DashboardCard
          title="Investigation Trend"
          subtitle="New cases · weekly"
          action={<TimePills options={["7D", "30D", "90D"]} value={timePeriod} onChange={setTimePeriod} />}
          noPadding
        >
          <TrendChart height={200} />
          <div className="flex items-center justify-between px-4 pb-3 text-[11px] text-muted-foreground/70 font-mono">
            <ChartLegend items={[{ color: "#0038C1", label: "Networks" }, { color: "#F59E0B", label: "Individuals" }, { color: "#DC2626", label: "Businesses" }]} />
            <span>Last 7 days</span>
          </div>
        </DashboardCard>

        <div className="flex flex-col gap-3.5">
          <ScoreCard label="Resolution Rate" sublabel="Cases closed this month" score={78} total="of 47 investigations" color="var(--success)" />
          <DashboardCard title="By Mule Type" action={<span className="text-xs text-primary cursor-pointer font-medium hover:underline">All</span>} noPadding className="flex-1">
            <div className="flex flex-col">
              <MiniBar label="Money Mule" value={42} color="#dc2626" displayValue="18" />
              <MiniBar label="Structuring" value={28} color="#d97706" displayValue="12" />
              <MiniBar label="Layering" value={22} color="#1e5fd4" displayValue="9" />
              <MiniBar label="Smurfing" value={18} color="#059669" displayValue="8" />
            </div>
          </DashboardCard>
        </div>
      </div>

      {/* Network Analysis + Donut */}
      <div className="grid grid-cols-[1fr_320px] gap-3.5">
        <DashboardCard title="Network Size Distribution" subtitle="Accounts linked per network" noPadding>
          <div className="p-4 flex flex-col gap-3">
            <HorizontalBar label="Network Gamma" value={24} max={30} color="#dc2626" displayValue="24 accounts" />
            <HorizontalBar label="Network Beta" value={18} max={30} color="#d97706" displayValue="18 accounts" />
            <HorizontalBar label="Network Alpha" value={12} max={30} color="#1e5fd4" displayValue="12 accounts" />
            <HorizontalBar label="Network Delta" value={8} max={30} color="#059669" displayValue="8 accounts" />
          </div>
        </DashboardCard>

        <DashboardCard title="Subject Types" subtitle="Distribution of investigations" className="flex flex-col items-center justify-center">
          <DonutChart value={45} total={100} color="var(--primary)" size={120} strokeWidth={14} label="45%" sublabel="Networks" />
          <div className="mt-4 flex gap-4 text-xs">
            <div className="flex items-center gap-1.5"><div className="size-2 rounded-full bg-primary" /><span className="text-muted-foreground">Networks 45%</span></div>
            <div className="flex items-center gap-1.5"><div className="size-2 rounded-full bg-warning" /><span className="text-muted-foreground">Individuals 32%</span></div>
            <div className="flex items-center gap-1.5"><div className="size-2 rounded-full bg-danger" /><span className="text-muted-foreground">Businesses 23%</span></div>
          </div>
        </DashboardCard>
      </div>

      {/* Table + Feed */}
      <div className="grid grid-cols-[1.5fr_1fr] gap-3.5">
        <DashboardCard
          title="Active Investigations"
          subtitle="Live · sorted by risk"
          action={<div className="flex gap-1.5"><RowButton>Filter</RowButton><RowButton>Export</RowButton></div>}
          noPadding
        >
          <Tabs
            tabs={[{ label: "All", count: 47 }, { label: "Networks", count: 8 }, { label: "High Risk", count: 12 }, { label: "Escalated", count: 6 }]}
            value={investigationTab}
            onChange={setInvestigationTab}
          />
          <DataTable>
            <TableHeader>
              <th>Case ID</th>
              <th>Subject</th>
              <th>Type</th>
              <th>Linked</th>
              <th>Risk</th>
              <th>Status</th>
              <th></th>
            </TableHeader>
            <TableBody>
              {investigationData.slice(0, 4).map((row) => (
                <tr key={row.id}>
                  <td><CellId>{row.id}</CellId></td>
                  <td>
                    <div className="flex flex-col">
                      <CellName>{row.subject}</CellName>
                      <span className="text-[10px] text-muted-foreground">{row.subjectType}</span>
                    </div>
                  </td>
                  <td><CellType>{row.muleType}</CellType></td>
                  <td><span className="font-mono text-xs">{row.accountsLinked}</span></td>
                  <td><RiskBadge level={row.risk >= 80 ? "high" : row.risk >= 50 ? "medium" : "low"} score={row.risk} /></td>
                  <td><StatusBadge status={row.status} /></td>
                  <td><RowButton>Review</RowButton></td>
                </tr>
              ))}
            </TableBody>
          </DataTable>
        </DashboardCard>

        <DashboardCard title="Recent Activity" subtitle="Investigation updates" action={<span className="text-xs text-primary cursor-pointer font-medium hover:underline">View All</span>} noPadding>
          <ActivityFeed items={activityFeed} />
        </DashboardCard>
      </div>
    </Content>
  )
}

// Cases Segment
function CasesSegment({ onAddCase }: { onAddCase: () => void }) {
  const [caseTab, setCaseTab] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")

  const allCases = [
    ...investigationData,
    { id: "MUL-4514", subject: "Chen, Wei", subjectType: "Individual", muleType: "Structuring", accountsLinked: 4, totalFlow: "$234,560", risk: 72, status: "progress" as const, analyst: "Sarah Chen", time: "Yesterday" },
    { id: "MUL-4512", subject: "Network Gamma", subjectType: "Network", muleType: "Smurfing", accountsLinked: 24, totalFlow: "$2.1M", risk: 98, status: "escalated" as const, analyst: "Michael Brown", time: "2 days ago" },
  ]

  return (
    <Content>
      <DashboardCard
        title="All Investigations"
        subtitle="Manage mule investigation cases"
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
            { label: "Networks", count: 3 },
            { label: "In Progress", count: 3 },
            { label: "Escalated", count: 4 },
            { label: "Closed", count: 0 },
          ]}
          value={caseTab}
          onChange={setCaseTab}
        />
        <DataTable>
          <TableHeader>
            <th>Case ID</th>
            <th>Subject</th>
            <th>Type</th>
            <th>Linked</th>
            <th>Flow</th>
            <th>Risk</th>
            <th>Status</th>
            <th>Analyst</th>
            <th></th>
          </TableHeader>
          <TableBody>
            {allCases.map((row) => (
              <tr key={row.id}>
                <td><CellId>{row.id}</CellId></td>
                <td>
                  <div className="flex flex-col">
                    <CellName>{row.subject}</CellName>
                    <span className="text-[10px] text-muted-foreground">{row.subjectType}</span>
                  </div>
                </td>
                <td><CellType>{row.muleType}</CellType></td>
                <td><span className="font-mono text-xs">{row.accountsLinked}</span></td>
                <td><span className="font-mono text-xs font-medium">{row.totalFlow}</span></td>
                <td><RiskBadge level={row.risk >= 80 ? "high" : row.risk >= 50 ? "medium" : "low"} score={row.risk} /></td>
                <td><StatusBadge status={row.status} /></td>
                <td><CellType>{row.analyst}</CellType></td>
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
        <KPICard icon={Shield} iconColor="primary" value="8" valueColor="primary" label="Networks Tracked" delta="↑ 3" deltaType="up" footer="Active monitoring" />
        <KPICard icon={AlertTriangle} iconColor="danger" value="15" valueColor="danger" label="Pattern Alerts" delta="↑ 5" deltaType="up" footer="Requires attention" />
        <KPICard icon={Clock} iconColor="warning" value="142" valueColor="warning" label="Linked Accounts" delta="↑ 24" deltaType="up" footer="Under surveillance" />
        <KPICard icon={CheckCircle} iconColor="success" value="94%" valueColor="success" label="Detection Rate" delta="↑ 3%" deltaType="down" footer="AI-powered detection" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-[1fr_320px] gap-3.5">
        <DashboardCard
          title="Network Activity"
          subtitle="Transaction patterns over time"
          action={<Select options={[{ label: "Weekly", value: "Weekly" }, { label: "Monthly", value: "Monthly" }]} value="Weekly" onChange={() => {}} className="h-7 text-[11.5px]" />}
          noPadding
        >
          <TrendChart height={200} />
          <div className="flex items-center justify-between px-4 pb-3 text-[11px] text-muted-foreground/70 font-mono">
            <ChartLegend items={[{ color: "#0038C1", label: "Transactions" }, { color: "#F59E0B", label: "Flagged" }, { color: "#DC2626", label: "Blocked" }]} />
            <span>Mon — Sun</span>
          </div>
        </DashboardCard>

        <div className="flex flex-col gap-3.5">
          <ScoreCard label="Network Health" sublabel="All monitors operational" score={94} total="detection accuracy" color="var(--success)" />
          <DashboardCard title="Alert Types" action={<span className="text-xs text-primary cursor-pointer font-medium hover:underline">All</span>} noPadding className="flex-1">
            <div className="flex flex-col">
              <MiniBar label="Velocity Spike" value={45} color="#dc2626" displayValue="7" />
              <MiniBar label="Pattern Match" value={35} color="#d97706" displayValue="5" />
              <MiniBar label="New Link" value={20} color="#1e5fd4" displayValue="3" />
            </div>
          </DashboardCard>
        </div>
      </div>

      {/* Monitoring Table */}
      <DashboardCard
        title="Network Monitoring Alerts"
        subtitle="Real-time network analysis"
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
        subtitle="Manage mule investigation settings and thresholds"
        agents={getDefaultAgents("merchant")}
        validationRules={getDefaultValidationRules("merchant")}
        toggleSettings={getDefaultToggleSettings("merchant")}
        onSave={(data) => console.log("Saved:", data)}
      />
    </Content>
  )
}

export default function MuleInvestigationPage() {
  const [activeTab, setActiveTab] = useState("Dashboard")
  const [period, setPeriod] = useState("Last 7 Days")
  const [showAddCaseModal, setShowAddCaseModal] = useState(false)

  return (
    <DashboardLayout>
      <Topbar title="Mule Investigation" subtitle="Network analysis and mule account tracking">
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
          <span className="absolute -top-0.5 -right-0.5 size-4 bg-danger text-[10px] text-white rounded-full flex items-center justify-center font-medium">4</span>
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
        icon={Network}
        title="Mule Investigation Dashboard"
        subtitle="Network analysis and mule account tracking"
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
