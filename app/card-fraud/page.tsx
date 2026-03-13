"use client"

import { useState } from "react"
import { DashboardLayout, Content } from "@/components/dashboard/layout"
import { Topbar } from "@/components/dashboard/topbar"
import { Select, Tabs, TabBar } from "@/components/dashboard/filters"
import { DashboardCard } from "@/components/dashboard/card"
import { HorizontalBar, TrendChart, ChartLegend, DonutChart, Sparkline } from "@/components/dashboard/charts"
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
import { Configuration, getDefaultAgents, getDefaultValidationRules, getDefaultToggleSettings } from "@/components/dashboard/configuration"
import { Monitoring, getMonitoringKPIs, getMonitoringTitle } from "@/components/dashboard/monitoring"
import { FileText, Activity, X, Upload, Plus, Settings, Clock, ChevronDown, ChevronUp, Check, Save } from "lucide-react"

// Main tabs
const mainTabs = ["Dashboard", "Cases", "Monitoring", "Configuration"]

// Cases table data
const casesTableData = [
  { no: 1, alertId: "CF-9204", customerId: "CUST-00142", customerName: "Visa ••4821", status: "open" as const },
  { no: 2, alertId: "CF-9203", customerId: "CUST-00389", customerName: "MC ••2210", status: "progress" as const },
  { no: 3, alertId: "CF-9201", customerId: "CUST-00711", customerName: "Amex ••6612", status: "escalated" as const },
  { no: 4, alertId: "CF-9198", customerId: "CUST-01024", customerName: "Visa ••9901", status: "done" as const },
  { no: 5, alertId: "CF-9195", customerId: "CUST-01388", customerName: "MC ••3344", status: "open" as const },
]

// Agents config
const agentsConfig = [
  { id: "agent-1", name: "Card Transaction Analysis Agent", description: "Monitors card transaction patterns and anomalies", enabled: true, checksEnabled: 7, totalChecks: 7 },
  { id: "agent-2", name: "Card Velocity Check Agent", description: "Checks transaction frequency and velocity patterns", enabled: true, checksEnabled: 5, totalChecks: 5 },
  { id: "agent-3", name: "Merchant Category Analysis Agent", description: "Analyzes merchant category code patterns", enabled: true, checksEnabled: 4, totalChecks: 4 },
  { id: "agent-4", name: "Geographic Risk Assessment Agent", description: "Evaluates geographic risk factors and patterns", enabled: true, checksEnabled: 6, totalChecks: 6 },
  { id: "agent-5", name: "Card BIN Analysis Agent", description: "Validates card BIN and issuer information", enabled: false, checksEnabled: 0, totalChecks: 3 },
  { id: "agent-6", name: "Device Fingerprint Agent", description: "Analyzes device and browser fingerprints", enabled: true, checksEnabled: 4, totalChecks: 4 },
]

// Validation rules
const validationRules = [
  { id: "rule-1", name: "Transaction Amount Threshold", description: "Flag transactions above threshold", value: "$10,000", enabled: true },
  { id: "rule-2", name: "Velocity Check Window", description: "Time window for velocity checks", value: "1 hour", enabled: true },
  { id: "rule-3", name: "Cross-border Flag", description: "Flag cross-border transactions", value: "Enabled", enabled: true },
  { id: "rule-4", name: "High-risk MCC Alert", description: "Alert on high-risk merchant categories", value: "7995, 5967, 5122", enabled: true },
  { id: "rule-5", name: "New Card Window", description: "Enhanced monitoring for new cards", value: "30 days", enabled: false },
]

const caseQueueData = [
  {
    id: "CF-9204",
    customer: "CUST-00142 · Visa ••4821",
    category: "Genuine Fraud",
    risk: 96,
    status: "escalated" as const,
    agent: "Agent Alpha",
    time: "14:44",
  },
  {
    id: "CF-9203",
    customer: "CUST-00389 · MC ••2210",
    category: "False Positive",
    risk: 62,
    status: "progress" as const,
    agent: "Agent Beta",
    time: "14:11",
  },
  {
    id: "CF-9201",
    customer: "MerchantX · POS ••8834",
    category: "Genuine Fraud",
    risk: 88,
    status: "open" as const,
    agent: "Agent Gamma",
    time: "13:52",
  },
  {
    id: "CF-9198",
    customer: "CUST-00711 · Amex ••6612",
    category: "Inconclusive",
    risk: 47,
    status: "progress" as const,
    agent: "Agent Delta",
    time: "12:18",
  },
  {
    id: "CF-9195",
    customer: "CUST-01024 · Visa ••9901",
    category: "False Positive",
    risk: 24,
    status: "done" as const,
    agent: "Agent Epsilon",
    time: "10:45",
  },
]

// Alert modal tabs
const alertModalTabs = ["Historical Transactions", "Historical Alerts", "Profile Information", "Current Alerts"]

// Config tabs
const configTabs = ["Checks & Agents", "Validations & Thresholds", "Instructions"]

// Alerts over time data for monitoring
const alertsOverTimeData = Array.from({ length: 24 }, (_, i) => ({
  hour: `${i.toString().padStart(2, '0')}:00`,
  value: Math.floor(Math.random() * 50) + 10
}))

// Add Case Modal Component
function AddCaseModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [activeTab, setActiveTab] = useState(alertModalTabs[0])
  const [dragActive, setDragActive] = useState(false)

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-card rounded-xl shadow-xl w-full max-w-2xl mx-4 max-h-[85vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h2 className="text-lg font-semibold text-foreground">Add Alerts</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-secondary transition-colors">
            <X className="size-5 text-muted-foreground" />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-6 pt-4 border-b border-border">
          <div className="flex gap-6">
            {alertModalTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tab
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === "Historical Transactions" && (
            <div
              className={`border-2 border-dashed rounded-xl p-10 text-center transition-colors ${
                dragActive ? "border-primary bg-primary/5" : "border-border"
              }`}
              onDragOver={(e) => { e.preventDefault(); setDragActive(true) }}
              onDragLeave={() => setDragActive(false)}
              onDrop={(e) => { e.preventDefault(); setDragActive(false) }}
            >
              <h3 className="text-base font-semibold text-foreground mb-2">
                Upload Historical Transactions (Multiple CSV Files)
              </h3>
              <button className="mt-4 px-5 py-2.5 bg-primary text-primary-foreground rounded-lg font-medium text-sm hover:bg-primary/90 transition-colors inline-flex items-center gap-2">
                <Upload className="size-4" />
                Upload Files
              </button>
            </div>
          )}
          {activeTab === "Historical Alerts" && (
            <div className="border-2 border-dashed border-border rounded-xl p-10 text-center">
              <h3 className="text-base font-semibold text-foreground mb-2">
                Upload Historical Alerts (CSV/JSON)
              </h3>
              <button className="mt-4 px-5 py-2.5 bg-primary text-primary-foreground rounded-lg font-medium text-sm hover:bg-primary/90 transition-colors inline-flex items-center gap-2">
                <Upload className="size-4" />
                Upload Files
              </button>
            </div>
          )}
          {activeTab === "Profile Information" && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Card Number</label>
                <input type="text" placeholder="Enter card number" className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Customer ID</label>
                <input type="text" placeholder="Enter customer ID" className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Notes</label>
                <textarea placeholder="Additional notes..." rows={4} className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none" />
              </div>
            </div>
          )}
          {activeTab === "Current Alerts" && (
            <div className="border-2 border-dashed border-border rounded-xl p-10 text-center">
              <h3 className="text-base font-semibold text-foreground mb-2">
                Upload Current Alerts Data
              </h3>
              <button className="mt-4 px-5 py-2.5 bg-primary text-primary-foreground rounded-lg font-medium text-sm hover:bg-primary/90 transition-colors inline-flex items-center gap-2">
                <Upload className="size-4" />
                Upload Files
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-border bg-secondary/30">
          <button onClick={onClose} className="px-4 py-2 text-sm font-medium text-foreground border border-border rounded-lg hover:bg-secondary transition-colors">
            Cancel
          </button>
          <button className="px-4 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
            Upload
          </button>
        </div>
      </div>
    </div>
  )
}

// Agent Card Component
function AgentCard({ agent, onToggle }: { agent: typeof agentsConfig[0]; onToggle: (id: string) => void }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="border border-border rounded-xl overflow-hidden bg-card">
      <div className="flex items-center gap-4 px-5 py-4">
        <button
          onClick={() => onToggle(agent.id)}
          className={`relative w-11 h-6 rounded-full transition-colors ${
            agent.enabled ? "bg-primary" : "bg-muted"
          }`}
        >
          <span className={`absolute top-1 size-4 rounded-full bg-white shadow transition-all ${
            agent.enabled ? "left-6" : "left-1"
          }`} />
        </button>
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-semibold text-foreground">{agent.name}</h4>
          <p className="text-xs text-muted-foreground mt-0.5">{agent.description}</p>
        </div>
        <span className="px-3 py-1.5 text-xs font-medium bg-info-bg text-primary rounded-lg whitespace-nowrap">
          {agent.checksEnabled} / {agent.totalChecks} checks
        </span>
        <button
          onClick={() => setExpanded(!expanded)}
          className="p-1.5 rounded-lg hover:bg-secondary transition-colors"
        >
          {expanded ? <ChevronUp className="size-4 text-muted-foreground" /> : <ChevronDown className="size-4 text-muted-foreground" />}
        </button>
      </div>
      {expanded && (
        <div className="px-5 pb-4 pt-2 border-t border-border bg-secondary/30">
          <div className="text-xs text-muted-foreground">
            Configure individual checks and thresholds for this agent. Each check can be enabled or disabled independently.
          </div>
        </div>
      )}
    </div>
  )
}

// Dashboard Segment
function DashboardSegment() {
  const [caseTab, setCaseTab] = useState("All")

  return (
    <>
      <Banner
        icon={Activity}
        title="Card Fraud Analytics Dashboard"
        subtitle="Real-time fraud detection and case management"
        gradient="bg-brand"
      />

      <Content>
        {/* Row 1: Metric Card + Alert Breakdown + Trend */}
        <div className="grid grid-cols-[220px_1fr_1.3fr] gap-3.5 items-start">
          {/* Metric Card */}
          <div className="bg-card border border-border rounded-xl p-4 shadow-sm flex flex-col">
            <div className="size-10 rounded-xl bg-info-bg flex items-center justify-center mb-3">
              <FileText className="size-[22px] text-brand" />
            </div>
            <div className="text-[11.5px] text-muted-foreground font-medium mb-1">
              No of Alerts Received
            </div>
            <div className="text-[32px] font-semibold font-mono text-brand tracking-tight leading-none">
              2,847
            </div>
            <div className="flex items-center mt-2 text-[11px]">
              <span className="bg-danger-bg text-danger px-1.5 py-0.5 rounded font-mono font-medium text-[10.5px]">
                ↑ 8%
              </span>
              <span className="text-muted-foreground/70 ml-1.5">vs last period</span>
            </div>
            <div className="mt-3.5">
              <Sparkline />
            </div>
            <div className="mt-3.5 pt-3.5 border-t border-border-secondary grid grid-cols-[1fr_auto_1fr_auto_1fr] gap-0">
              <div className="flex flex-col items-center gap-0.5">
                <span className="text-sm font-semibold font-mono text-success">1,642</span>
                <span className="text-[10.5px] text-muted-foreground/70">Genuine</span>
              </div>
              <div className="w-px bg-border-secondary mx-0.5" />
              <div className="flex flex-col items-center gap-0.5">
                <span className="text-sm font-semibold font-mono text-warning">910</span>
                <span className="text-[10.5px] text-muted-foreground/70">False +ve</span>
              </div>
              <div className="w-px bg-border-secondary mx-0.5" />
              <div className="flex flex-col items-center gap-0.5">
                <span className="text-sm font-semibold font-mono text-muted-foreground">295</span>
                <span className="text-[10.5px] text-muted-foreground/70">Pending</span>
              </div>
            </div>
          </div>

          {/* Alert Breakdown Table */}
          <DashboardCard
            title="Alert Breakdown"
            subtitle="Breakdown by category type"
            action={
              <Select
                options={[
                  { label: "Weekly", value: "Weekly" },
                  { label: "Monthly", value: "Monthly" },
                ]}
                value="Weekly"
                onChange={() => {}}
                className="h-7 text-[11.5px]"
              />
            }
            noPadding
          >
            <DataTable>
              <TableHeader>
                <th>Category</th>
                <th>Number</th>
                <th>% of Total</th>
                <th>Trend</th>
              </TableHeader>
              <TableBody>
                <tr>
                  <td>
                    <div className="flex items-center gap-1.5">
                      <span className="size-2 rounded-sm bg-brand" />
                      <CellName>Genuine Fraud</CellName>
                    </div>
                  </td>
                  <td>
                    <span className="font-mono text-[12.5px] font-semibold text-foreground">1,642</span>
                  </td>
                  <td>
                    <div className="flex items-center gap-1.5">
                      <div className="flex-1 h-[3px] bg-border rounded overflow-hidden">
                        <div className="h-full bg-brand rounded" style={{ width: "57.7%" }} />
                      </div>
                      <span className="font-mono text-[11px] text-muted-foreground/70 w-8">57.7%</span>
                    </div>
                  </td>
                  <td>
                    <span className="bg-danger-bg text-danger px-1.5 py-0.5 rounded font-mono font-medium text-[10px]">
                      ↑ 8%
                    </span>
                  </td>
                </tr>
                <tr>
                  <td>
                    <div className="flex items-center gap-1.5">
                      <span className="size-2 rounded-sm bg-warning" />
                      <CellName>False Positive</CellName>
                    </div>
                  </td>
                  <td>
                    <span className="font-mono text-[12.5px] font-semibold text-foreground">910</span>
                  </td>
                  <td>
                    <div className="flex items-center gap-1.5">
                      <div className="flex-1 h-[3px] bg-border rounded overflow-hidden">
                        <div className="h-full bg-warning rounded" style={{ width: "31.9%" }} />
                      </div>
                      <span className="font-mono text-[11px] text-muted-foreground/70 w-8">31.9%</span>
                    </div>
                  </td>
                  <td>
                    <span className="bg-success-bg text-success px-1.5 py-0.5 rounded font-mono font-medium text-[10px]">
                      ↓ 3%
                    </span>
                  </td>
                </tr>
                <tr>
                  <td>
                    <div className="flex items-center gap-1.5">
                      <span className="size-2 rounded-sm bg-muted-foreground/50" />
                      <CellName>Inconclusive</CellName>
                    </div>
                  </td>
                  <td>
                    <span className="font-mono text-[12.5px] font-semibold text-foreground">295</span>
                  </td>
                  <td>
                    <div className="flex items-center gap-1.5">
                      <div className="flex-1 h-[3px] bg-border rounded overflow-hidden">
                        <div className="h-full bg-muted-foreground/50 rounded" style={{ width: "10.4%" }} />
                      </div>
                      <span className="font-mono text-[11px] text-muted-foreground/70 w-8">10.4%</span>
                    </div>
                  </td>
                  <td>
                    <span className="bg-warning-bg text-warning px-1.5 py-0.5 rounded font-mono font-medium text-[10px]">
                      → 0%
                    </span>
                  </td>
                </tr>
              </TableBody>
            </DataTable>
            <div className="flex gap-2.5 px-4 py-2.5 border-t border-border-secondary">
              <ChartLegend
                items={[
                  { color: "#0038C1", label: "Genuine" },
                  { color: "#F59E0B", label: "False Positive" },
                  { color: "#9ca3af", label: "Inconclusive" },
                ]}
              />
            </div>
          </DashboardCard>

          {/* Trend Analysis */}
          <DashboardCard
            title="Trend Analysis"
            subtitle="Day on Day Fraud Analysis"
            action={
              <Select
                options={[
                  { label: "Weekly", value: "Weekly" },
                  { label: "Monthly", value: "Monthly" },
                ]}
                value="Weekly"
                onChange={() => {}}
                className="h-7 text-[11.5px]"
              />
            }
            noPadding
          >
            <TrendChart />
            <div className="flex items-center justify-between px-4 pb-3 text-[11px] text-muted-foreground/70 font-mono">
              <ChartLegend
                items={[
                  { color: "#0038C1", label: "Alerts Received" },
                  { color: "#F59E0B", label: "False Positives" },
                  { color: "#DC2626", label: "Actual Fraud" },
                ]}
              />
              <span>Mon — Sun</span>
            </div>
          </DashboardCard>
        </div>

        {/* Row 2: 3 Bar Charts */}
        <div className="grid grid-cols-3 gap-3.5">
          <DashboardCard
            title="Top 5 Agents"
            subtitle="Suspicious alerts by agent"
            action={
              <Select
                options={[
                  { label: "Weekly", value: "Weekly" },
                  { label: "Monthly", value: "Monthly" },
                ]}
                value="Weekly"
                onChange={() => {}}
                className="h-7 text-[11.5px]"
              />
            }
          >
            <div className="flex flex-col gap-2.5">
              <HorizontalBar label="Agent Alpha" value={88} color="#0038C1" displayValue="312" />
              <HorizontalBar label="Agent Beta" value={72} color="#2556d4" displayValue="256" />
              <HorizontalBar label="Agent Gamma" value={60} color="#3b6ee8" displayValue="214" />
              <HorizontalBar label="Agent Delta" value={48} color="#5b9bff" displayValue="170" />
              <HorizontalBar label="Agent Epsilon" value={32} color="#7aadff" displayValue="114" />
            </div>
            <div className="mt-3 pt-3 border-t border-border-secondary text-[11px] text-muted-foreground/70">
              Showing top 5 of 18 active agents
            </div>
          </DashboardCard>

          <DashboardCard
            title="Alerts on Merchants"
            subtitle="Alerts by merchant"
            action={
              <Select
                options={[
                  { label: "Weekly", value: "Weekly" },
                  { label: "Monthly", value: "Monthly" },
                ]}
                value="Weekly"
                onChange={() => {}}
                className="h-7 text-[11.5px]"
              />
            }
          >
            <div className="flex flex-col gap-2.5">
              <HorizontalBar label="MerchantX Corp" value={92} color="#FFA500" displayValue="428" />
              <HorizontalBar label="FastPay Ltd" value={68} color="#FFB733" displayValue="316" />
              <HorizontalBar label="ShopNow Inc" value={51} color="#FFC966" displayValue="236" />
              <HorizontalBar label="PayEase PLC" value={35} color="#FFD999" displayValue="162" />
              <HorizontalBar label="QuickStore" value={22} color="#ffe8bb" displayValue="102" />
            </div>
            <div className="mt-3 pt-3 border-t border-border-secondary text-[11px] text-muted-foreground/70">
              Showing top 5 of 34 flagged merchants
            </div>
          </DashboardCard>

          <DashboardCard
            title="Alerts on Customers"
            subtitle="Alerts by customer"
            action={
              <Select
                options={[
                  { label: "Weekly", value: "Weekly" },
                  { label: "Monthly", value: "Monthly" },
                ]}
                value="Weekly"
                onChange={() => {}}
                className="h-7 text-[11.5px]"
              />
            }
          >
            <div className="flex flex-col gap-2.5">
              <HorizontalBar label="CUST-00142" value={95} color="#28A745" displayValue="388" />
              <HorizontalBar label="CUST-00389" value={74} color="#3ab857" displayValue="302" />
              <HorizontalBar label="CUST-00711" value={57} color="#52c96a" displayValue="232" />
              <HorizontalBar label="CUST-01024" value={39} color="#78d98b" displayValue="158" />
              <HorizontalBar label="CUST-01388" value={24} color="#a3e9b0" displayValue="96" />
            </div>
            <div className="mt-3 pt-3 border-t border-border-secondary text-[11px] text-muted-foreground/70">
              Showing top 5 of 89 flagged customers
            </div>
          </DashboardCard>
        </div>

        {/* Row 3: Pie + Case Queue */}
        <div className="grid grid-cols-[340px_1fr] gap-3.5 items-start">
          {/* HITL Reversal Pie */}
          <DashboardCard
            title="Reversal Rate by HITL"
            subtitle="Approved vs Not Approved"
            action={
              <Select
                options={[
                  { label: "Weekly", value: "Weekly" },
                  { label: "Monthly", value: "Monthly" },
                ]}
                value="Weekly"
                onChange={() => {}}
                className="h-7 text-[11.5px]"
              />
            }
          >
            <div className="flex items-center gap-7">
              <DonutChart
                value={78}
                color="#28A745"
                size={100}
                label="78%"
                sublabel="approved"
              />
              <div className="flex flex-col gap-3.5 flex-1">
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-1.5">
                      <div className="size-2.5 rounded-full bg-success" />
                      <span className="text-xs text-muted-foreground">Approved</span>
                    </div>
                    <span className="text-sm font-semibold font-mono text-success">78%</span>
                  </div>
                  <div className="h-1 bg-border rounded overflow-hidden">
                    <div className="h-full bg-success rounded" style={{ width: "78%" }} />
                  </div>
                  <span className="text-[11px] text-muted-foreground/70">2,221 reversals confirmed</span>
                </div>
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-1.5">
                      <div className="size-2.5 rounded-full bg-danger" />
                      <span className="text-xs text-muted-foreground">Not Approved</span>
                    </div>
                    <span className="text-sm font-semibold font-mono text-danger">22%</span>
                  </div>
                  <div className="h-1 bg-border rounded overflow-hidden">
                    <div className="h-full bg-danger rounded" style={{ width: "22%" }} />
                  </div>
                  <span className="text-[11px] text-muted-foreground/70">626 reversals rejected</span>
                </div>
                <div className="mt-1 p-2.5 bg-secondary rounded-lg border border-border-secondary">
                  <div className="text-[11px] text-muted-foreground/70">Total HITL reviews</div>
                  <div className="text-lg font-semibold font-mono text-foreground tracking-tight">2,847</div>
                </div>
              </div>
            </div>
          </DashboardCard>

          {/* Case Queue */}
          <DashboardCard
            title="Card Fraud Case Queue"
            subtitle="Live · sorted by risk"
            action={
              <div className="flex gap-1.5">
                <RowButton>Filter</RowButton>
                <RowButton>Export</RowButton>
              </div>
            }
            noPadding
          >
            <Tabs
              tabs={[
                { label: "All", count: 2847 },
                { label: "Genuine", count: 1642 },
                { label: "False +ve", count: 910 },
                { label: "Pending", count: 295 },
              ]}
              value={caseTab}
              onChange={setCaseTab}
            />
            <DataTable>
              <TableHeader>
                <th>Case ID</th>
                <th>Card / Customer</th>
                <th>Category</th>
                <th>Risk</th>
                <th>Status</th>
                <th>Agent</th>
                <th>Time</th>
                <th></th>
              </TableHeader>
              <TableBody>
                {caseQueueData.map((row) => (
                  <tr key={row.id}>
                    <td>
                      <CellId>{row.id}</CellId>
                    </td>
                    <td>
                      <CellName>{row.customer}</CellName>
                    </td>
                    <td>
                      <CellType>{row.category}</CellType>
                    </td>
                    <td>
                      <RiskBadge
                        level={
                          row.risk >= 80
                            ? "high"
                            : row.risk >= 50
                            ? "medium"
                            : "low"
                        }
                        score={row.risk}
                      />
                    </td>
                    <td>
                      <StatusBadge status={row.status} />
                    </td>
                    <td>
                      <CellType>{row.agent}</CellType>
                    </td>
                    <td>
                      <CellTime>{row.time}</CellTime>
                    </td>
                    <td>
                      <RowButton>Review</RowButton>
                    </td>
                  </tr>
                ))}
              </TableBody>
            </DataTable>
          </DashboardCard>
        </div>
      </Content>
    </>
  )
}

// Cases Segment
function CasesSegment({ onAddCase }: { onAddCase: () => void }) {
  const [selectedRows, setSelectedRows] = useState<number[]>([])
  const [sortColumn, setSortColumn] = useState<string | null>(null)
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc")

  const toggleAll = () => {
    if (selectedRows.length === casesTableData.length) {
      setSelectedRows([])
    } else {
      setSelectedRows(casesTableData.map(r => r.no))
    }
  }

  const toggleRow = (no: number) => {
    if (selectedRows.includes(no)) {
      setSelectedRows(selectedRows.filter(r => r !== no))
    } else {
      setSelectedRows([...selectedRows, no])
    }
  }

  return (
    <Content>
      {/* Header with Add Case button */}
      <div className="flex items-center justify-end">
        <button
          onClick={onAddCase}
          className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium text-sm hover:bg-primary/90 transition-colors"
        >
          <Plus className="size-4" />
          Add Case
        </button>
      </div>

      {/* Cases Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-secondary/50">
              <th className="w-12 px-4 py-3 text-left">
                <input
                  type="checkbox"
                  checked={selectedRows.length === casesTableData.length}
                  onChange={toggleAll}
                  className="size-4 rounded border-border accent-primary"
                />
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                <button className="inline-flex items-center gap-1">
                  No. <ChevronDown className="size-3" />
                </button>
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">Alert ID</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">Customer ID</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">Customer Name</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">Status</th>
            </tr>
          </thead>
          <tbody>
            {casesTableData.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-12 text-center text-muted-foreground">
                  No data available
                </td>
              </tr>
            ) : (
              casesTableData.map((row) => (
                <tr key={row.no} className="border-t border-border hover:bg-secondary/30 transition-colors">
                  <td className="w-12 px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selectedRows.includes(row.no)}
                      onChange={() => toggleRow(row.no)}
                      className="size-4 rounded border-border accent-primary"
                    />
                  </td>
                  <td className="px-4 py-3 text-sm text-foreground">{row.no}</td>
                  <td className="px-4 py-3"><CellId>{row.alertId}</CellId></td>
                  <td className="px-4 py-3 text-sm text-foreground">{row.customerId}</td>
                  <td className="px-4 py-3"><CellName>{row.customerName}</CellName></td>
                  <td className="px-4 py-3">
                    <StatusBadge status={row.status} />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </Content>
  )
}

// Monitoring Segment
function MonitoringSegment({ period, setPeriod }: { period: string; setPeriod: (p: string) => void }) {
  const { title, subtitle } = getMonitoringTitle("card")
  return (
    <Monitoring
      title={title}
      subtitle={subtitle}
      period={period}
      setPeriod={setPeriod}
      kpis={getMonitoringKPIs("card")}
      alertsData={alertsOverTimeData.map(d => ({ hour: d.hour, value: d.value }))}
      showDistribution={true}
      distributionData={[
        { label: "High Risk", value: 18, color: "var(--danger)" },
        { label: "Medium Risk", value: 35, color: "var(--warning)" },
        { label: "Low Risk", value: 52, color: "var(--success)" },
      ]}
      showThresholds={true}
      thresholds={[
        { name: "Daily Alert Limit", current: 72, threshold: 100, status: "warning" },
        { name: "Agent Queue Capacity", current: 38, threshold: 150, status: "ok" },
        { name: "Response Time SLA", current: 1.8, threshold: 3, status: "ok" },
      ]}
    />
  )
}

// Configuration Segment
function ConfigurationSegment() {
  return (
    <Content>
      <Configuration
        title="Configuration"
        subtitle="Manage card fraud analysis settings and thresholds"
        agents={getDefaultAgents("card")}
        validationRules={getDefaultValidationRules("card")}
        toggleSettings={getDefaultToggleSettings("card")}
        onSave={(data) => console.log("Saved:", data)}
      />
    </Content>
  )
}

export default function CardFraudPage() {
  const [activeTab, setActiveTab] = useState(mainTabs[0])
  const [period, setPeriod] = useState("Last 7 Days")
  const [showAddCaseModal, setShowAddCaseModal] = useState(false)

  return (
    <DashboardLayout>
      <Topbar 
        title="Card Fraud" 
        subtitle="Card fraud analytics and case management"
      >
        <TabBar tabs={mainTabs} active={activeTab} onChange={setActiveTab} />
        <Select
          options={[
            { label: "Today", value: "Today" },
            { label: "Last 7 Days", value: "Last 7 Days" },
            { label: "Last 30 Days", value: "Last 30 Days" },
            { label: "This Quarter", value: "This Quarter" },
          ]}
          value={period}
          onChange={setPeriod}
        />
        <button className="p-2 rounded-lg hover:bg-secondary transition-colors relative">
          <Settings className="size-4 text-muted-foreground" />
          <span className="absolute -top-0.5 -right-0.5 size-4 bg-danger text-[10px] text-white rounded-full flex items-center justify-center font-medium">3</span>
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

      {activeTab === "Dashboard" && <DashboardSegment />}
      {activeTab === "Cases" && <CasesSegment onAddCase={() => setShowAddCaseModal(true)} />}
      {activeTab === "Monitoring" && <MonitoringSegment period={period} setPeriod={setPeriod} />}
      {activeTab === "Configuration" && <ConfigurationSegment />}

      <AddCaseModal 
        isOpen={showAddCaseModal} 
        onClose={() => setShowAddCaseModal(false)} 
      />
    </DashboardLayout>
  )
}
