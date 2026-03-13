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
import { FileText, UserPlus, X, Upload, Plus, Settings, Clock, ChevronDown, ChevronUp, Activity, Save } from "lucide-react"

// Main tabs
const mainTabs = ["Dashboard", "Cases", "Monitoring", "Configuration"]

// Cases table data
const casesTableData = [
  { no: 1, alertId: "MO-3301", customerId: "MERCH-001", customerName: "Merchant X Corp", status: "open" as const },
  { no: 2, alertId: "MO-3300", customerId: "MERCH-002", customerName: "FastPay Solutions", status: "progress" as const },
  { no: 3, alertId: "MO-3298", customerId: "MERCH-003", customerName: "QuickStore Inc", status: "escalated" as const },
  { no: 4, alertId: "MO-3295", customerId: "MERCH-004", customerName: "PayEase Ltd", status: "done" as const },
  { no: 5, alertId: "MO-3290", customerId: "MERCH-005", customerName: "ShopNow PLC", status: "open" as const },
]

// Agents config
const agentsConfig = [
  { id: "agent-1", name: "KYC Document Verification Agent", description: "Verifies identity documents and business registration", enabled: true, checksEnabled: 5, totalChecks: 5 },
  { id: "agent-2", name: "Business Registry Check Agent", description: "Validates company registration and legal status", enabled: true, checksEnabled: 4, totalChecks: 4 },
  { id: "agent-3", name: "Beneficial Owner Analysis Agent", description: "Identifies and verifies beneficial owners", enabled: true, checksEnabled: 3, totalChecks: 3 },
  { id: "agent-4", name: "PEP & Sanctions Screening Agent", description: "Screens against PEP lists and sanctions databases", enabled: true, checksEnabled: 4, totalChecks: 4 },
  { id: "agent-5", name: "Address Verification Agent", description: "Validates business and principal addresses", enabled: false, checksEnabled: 0, totalChecks: 3 },
  { id: "agent-6", name: "Bank Account Verification Agent", description: "Verifies bank account ownership and validity", enabled: true, checksEnabled: 2, totalChecks: 2 },
]

// Validation rules
const validationRules = [
  { id: "rule-1", name: "Document Expiry Check", description: "Reject expired identity documents", value: "90 days", enabled: true },
  { id: "rule-2", name: "Business Age Requirement", description: "Minimum business operating history", value: "6 months", enabled: true },
  { id: "rule-3", name: "PEP Enhanced Due Diligence", description: "Additional checks for PEP-related applications", value: "Enabled", enabled: true },
  { id: "rule-4", name: "High-risk Country Screening", description: "Enhanced screening for high-risk jurisdictions", value: "FATF List", enabled: true },
  { id: "rule-5", name: "Beneficial Owner Threshold", description: "Ownership percentage requiring disclosure", value: "25%", enabled: false },
]

const caseQueueData = [
  {
    id: "MO-3301",
    merchant: "Merchant X Corp",
    category: "KYC Review",
    risk: 89,
    status: "open" as const,
    agent: "Agent A",
    time: "14:20",
  },
  {
    id: "MO-3300",
    merchant: "FastPay Solutions",
    category: "Document Pending",
    risk: 55,
    status: "progress" as const,
    agent: "Agent B",
    time: "13:50",
  },
  {
    id: "MO-3298",
    merchant: "QuickStore Inc",
    category: "High Risk",
    risk: 82,
    status: "escalated" as const,
    agent: "Agent C",
    time: "12:35",
  },
  {
    id: "MO-3295",
    merchant: "PayEase Ltd",
    category: "Sanctions Hit",
    risk: 43,
    status: "progress" as const,
    agent: "Agent D",
    time: "11:10",
  },
  {
    id: "MO-3290",
    merchant: "ShopNow PLC",
    category: "Approved",
    risk: 19,
    status: "done" as const,
    agent: "Agent E",
    time: "09:45",
  },
]

// Alert modal tabs
const alertModalTabs = ["Application Documents", "Historical Records", "Profile Information", "Current Status"]

// Config tabs
const configTabs = ["Checks & Agents", "Validations & Thresholds", "Instructions"]

// Alerts over time data for monitoring
const alertsOverTimeData = Array.from({ length: 24 }, (_, i) => ({
  hour: `${i.toString().padStart(2, '0')}:00`,
  value: Math.floor(Math.random() * 30) + 5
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
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h2 className="text-lg font-semibold text-foreground">Add Application</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-secondary transition-colors">
            <X className="size-5 text-muted-foreground" />
          </button>
        </div>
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
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === "Application Documents" && (
            <div
              className={`border-2 border-dashed rounded-xl p-10 text-center transition-colors ${
                dragActive ? "border-primary bg-primary/5" : "border-border"
              }`}
              onDragOver={(e) => { e.preventDefault(); setDragActive(true) }}
              onDragLeave={() => setDragActive(false)}
              onDrop={(e) => { e.preventDefault(); setDragActive(false) }}
            >
              <h3 className="text-base font-semibold text-foreground mb-2">
                Upload KYC Documents (PDF, Images)
              </h3>
              <button className="mt-4 px-5 py-2.5 bg-primary text-primary-foreground rounded-lg font-medium text-sm hover:bg-primary/90 transition-colors inline-flex items-center gap-2">
                <Upload className="size-4" />
                Upload Files
              </button>
            </div>
          )}
          {activeTab === "Historical Records" && (
            <div className="border-2 border-dashed border-border rounded-xl p-10 text-center">
              <h3 className="text-base font-semibold text-foreground mb-2">
                Upload Historical Records (CSV/JSON)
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
                <label className="block text-sm font-medium text-foreground mb-1.5">Business Name</label>
                <input type="text" placeholder="Enter business name" className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Registration Number</label>
                <input type="text" placeholder="Enter registration number" className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Notes</label>
                <textarea placeholder="Additional notes..." rows={4} className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none" />
              </div>
            </div>
          )}
          {activeTab === "Current Status" && (
            <div className="border-2 border-dashed border-border rounded-xl p-10 text-center">
              <h3 className="text-base font-semibold text-foreground mb-2">
                Upload Current Status Data
              </h3>
              <button className="mt-4 px-5 py-2.5 bg-primary text-primary-foreground rounded-lg font-medium text-sm hover:bg-primary/90 transition-colors inline-flex items-center gap-2">
                <Upload className="size-4" />
                Upload Files
              </button>
            </div>
          )}
        </div>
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
        icon={UserPlus}
        title="Merchant Onboarding Analytics"
        subtitle="KYC/KYB verification and compliance monitoring"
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
              Applications Received
            </div>
            <div className="text-[32px] font-semibold font-mono text-brand tracking-tight leading-none">
              1,247
            </div>
            <div className="flex items-center mt-2 text-[11px]">
              <span className="bg-danger-bg text-danger px-1.5 py-0.5 rounded font-mono font-medium text-[10.5px]">
                ↑ 4%
              </span>
              <span className="text-muted-foreground/70 ml-1.5">vs last period</span>
            </div>
            <div className="mt-3.5">
              <Sparkline />
            </div>
            <div className="mt-3.5 pt-3.5 border-t border-border-secondary grid grid-cols-[1fr_auto_1fr_auto_1fr] gap-0">
              <div className="flex flex-col items-center gap-0.5">
                <span className="text-sm font-semibold font-mono text-success">720</span>
                <span className="text-[10.5px] text-muted-foreground/70">Approved</span>
              </div>
              <div className="w-px bg-border-secondary mx-0.5" />
              <div className="flex flex-col items-center gap-0.5">
                <span className="text-sm font-semibold font-mono text-warning">400</span>
                <span className="text-[10.5px] text-muted-foreground/70">Pending</span>
              </div>
              <div className="w-px bg-border-secondary mx-0.5" />
              <div className="flex flex-col items-center gap-0.5">
                <span className="text-sm font-semibold font-mono text-muted-foreground">127</span>
                <span className="text-[10.5px] text-muted-foreground/70">Rejected</span>
              </div>
            </div>
          </div>

          {/* Alert Breakdown Table */}
          <DashboardCard
            title="Application Breakdown"
            subtitle="Breakdown by status type"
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
                <th>Status</th>
                <th>Number</th>
                <th>% of Total</th>
                <th>Trend</th>
              </TableHeader>
              <TableBody>
                <tr>
                  <td>
                    <div className="flex items-center gap-1.5">
                      <span className="size-2 rounded-sm bg-success" />
                      <CellName>Approved</CellName>
                    </div>
                  </td>
                  <td>
                    <span className="font-mono text-[12.5px] font-semibold text-foreground">720</span>
                  </td>
                  <td>
                    <div className="flex items-center gap-1.5">
                      <div className="flex-1 h-[3px] bg-border rounded overflow-hidden">
                        <div className="h-full bg-success rounded" style={{ width: "57.7%" }} />
                      </div>
                      <span className="font-mono text-[11px] text-muted-foreground/70 w-8">57.7%</span>
                    </div>
                  </td>
                  <td>
                    <span className="bg-success-bg text-success px-1.5 py-0.5 rounded font-mono font-medium text-[10px]">
                      ↑ 5%
                    </span>
                  </td>
                </tr>
                <tr>
                  <td>
                    <div className="flex items-center gap-1.5">
                      <span className="size-2 rounded-sm bg-warning" />
                      <CellName>Pending Review</CellName>
                    </div>
                  </td>
                  <td>
                    <span className="font-mono text-[12.5px] font-semibold text-foreground">400</span>
                  </td>
                  <td>
                    <div className="flex items-center gap-1.5">
                      <div className="flex-1 h-[3px] bg-border rounded overflow-hidden">
                        <div className="h-full bg-warning rounded" style={{ width: "32.1%" }} />
                      </div>
                      <span className="font-mono text-[11px] text-muted-foreground/70 w-8">32.1%</span>
                    </div>
                  </td>
                  <td>
                    <span className="bg-warning-bg text-warning px-1.5 py-0.5 rounded font-mono font-medium text-[10px]">
                      → 0%
                    </span>
                  </td>
                </tr>
                <tr>
                  <td>
                    <div className="flex items-center gap-1.5">
                      <span className="size-2 rounded-sm bg-danger" />
                      <CellName>Rejected</CellName>
                    </div>
                  </td>
                  <td>
                    <span className="font-mono text-[12.5px] font-semibold text-foreground">127</span>
                  </td>
                  <td>
                    <div className="flex items-center gap-1.5">
                      <div className="flex-1 h-[3px] bg-border rounded overflow-hidden">
                        <div className="h-full bg-danger rounded" style={{ width: "10.2%" }} />
                      </div>
                      <span className="font-mono text-[11px] text-muted-foreground/70 w-8">10.2%</span>
                    </div>
                  </td>
                  <td>
                    <span className="bg-success-bg text-success px-1.5 py-0.5 rounded font-mono font-medium text-[10px]">
                      ↓ 2%
                    </span>
                  </td>
                </tr>
              </TableBody>
            </DataTable>
            <div className="flex gap-2.5 px-4 py-2.5 border-t border-border-secondary">
              <ChartLegend
                items={[
                  { color: "#28A745", label: "Approved" },
                  { color: "#F59E0B", label: "Pending" },
                  { color: "#DC2626", label: "Rejected" },
                ]}
              />
            </div>
          </DashboardCard>

          {/* Trend Analysis */}
          <DashboardCard
            title="Trend Analysis"
            subtitle="Day on Day Application Analysis"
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
                  { color: "#0038C1", label: "Applications" },
                  { color: "#28A745", label: "Approved" },
                  { color: "#DC2626", label: "Rejected" },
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
            subtitle="Applications processed by agent"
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
              <HorizontalBar label="Agent A" value={100} color="#0038C1" displayValue="45" />
              <HorizontalBar label="Agent B" value={84} color="#2253d4" displayValue="38" />
              <HorizontalBar label="Agent C" value={71} color="#3b6ee8" displayValue="32" />
              <HorizontalBar label="Agent D" value={62} color="#5b9bff" displayValue="28" />
              <HorizontalBar label="Agent E" value={49} color="#7aadff" displayValue="22" />
            </div>
            <div className="mt-3 pt-3 border-t border-border-secondary text-[11px] text-muted-foreground/70">
              5 active agents - Applications processed
            </div>
          </DashboardCard>

          <DashboardCard
            title="Applications by Industry"
            subtitle="Industry distribution"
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
              <HorizontalBar label="E-commerce" value={92} color="#FFA500" displayValue="148" />
              <HorizontalBar label="Financial Services" value={68} color="#FFB733" displayValue="109" />
              <HorizontalBar label="Retail" value={51} color="#FFC966" displayValue="82" />
              <HorizontalBar label="Technology" value={35} color="#FFD999" displayValue="56" />
              <HorizontalBar label="Healthcare" value={22} color="#ffe8bb" displayValue="35" />
            </div>
            <div className="mt-3 pt-3 border-t border-border-secondary text-[11px] text-muted-foreground/70">
              Top 5 industries by volume
            </div>
          </DashboardCard>

          <DashboardCard
            title="Risk Distribution"
            subtitle="By risk category"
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
              <HorizontalBar label="Low Risk" value={65} color="#28A745" displayValue="324" />
              <HorizontalBar label="Medium Risk" value={45} color="#F59E0B" displayValue="225" />
              <HorizontalBar label="High Risk" value={18} color="#DC2626" displayValue="89" />
              <HorizontalBar label="Critical" value={8} color="#9f1239" displayValue="38" />
              <HorizontalBar label="Pending" value={14} color="#6b7280" displayValue="71" />
            </div>
            <div className="mt-3 pt-3 border-t border-border-secondary text-[11px] text-muted-foreground/70">
              747 total applications processed
            </div>
          </DashboardCard>
        </div>

        {/* Row 3: Pie + Case Queue */}
        <div className="grid grid-cols-[340px_1fr] gap-3.5 items-start">
          {/* HITL Approval Pie */}
          <DashboardCard
            title="Approval Rate by HITL"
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
                  <span className="text-[11px] text-muted-foreground/70">892 applications approved</span>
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
                  <span className="text-[11px] text-muted-foreground/70">252 applications rejected</span>
                </div>
              </div>
            </div>
          </DashboardCard>

          {/* Case Queue */}
          <DashboardCard
            title="Onboarding Case Queue"
            subtitle="Live - sorted by risk"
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
                { label: "All", count: 1247 },
                { label: "Approved", count: 720 },
                { label: "Pending", count: 400 },
                { label: "Rejected", count: 127 },
              ]}
              value={caseTab}
              onChange={setCaseTab}
            />
            <DataTable>
              <TableHeader>
                <th>Case ID</th>
                <th>Merchant</th>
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
                      <CellName>{row.merchant}</CellName>
                    </td>
                    <td>
                      <CellType>{row.category}</CellType>
                    </td>
                    <td>
                      <RiskBadge
                        level={row.risk >= 80 ? "high" : row.risk >= 50 ? "medium" : "low"}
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
      <div className="flex items-center justify-end">
        <button
          onClick={onAddCase}
          className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium text-sm hover:bg-primary/90 transition-colors"
        >
          <Plus className="size-4" />
          Add Application
        </button>
      </div>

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
              <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">Application ID</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">Merchant ID</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">Merchant Name</th>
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
  const { title, subtitle } = getMonitoringTitle("onboarding")
  return (
    <Monitoring
      title={title}
      subtitle={subtitle}
      period={period}
      setPeriod={setPeriod}
      kpis={getMonitoringKPIs("onboarding")}
      alertsData={alertsOverTimeData.map(d => ({ hour: d.hour, value: d.value }))}
      showDistribution={true}
      distributionData={[
        { label: "Approved", value: 42, color: "var(--success)" },
        { label: "Pending Review", value: 18, color: "var(--warning)" },
        { label: "Rejected", value: 8, color: "var(--danger)" },
      ]}
      showThresholds={true}
      thresholds={[
        { name: "Daily Application Limit", current: 68, threshold: 100, status: "ok" },
        { name: "KYC Queue", current: 18, threshold: 50, status: "ok" },
        { name: "Processing Time SLA", current: 1.5, threshold: 2, status: "ok" },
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
        subtitle="Manage onboarding verification settings and thresholds"
        agents={getDefaultAgents("onboarding")}
        validationRules={getDefaultValidationRules("onboarding")}
        toggleSettings={getDefaultToggleSettings("onboarding")}
        onSave={(data) => console.log("Saved:", data)}
      />
    </Content>
  )
}

export default function MerchantOnboardingPage() {
  const [activeTab, setActiveTab] = useState(mainTabs[0])
  const [period, setPeriod] = useState("Last 7 Days")
  const [showAddCaseModal, setShowAddCaseModal] = useState(false)

  return (
    <DashboardLayout>
      <Topbar 
        title="Merchant Onboarding" 
        subtitle="KYC verification and risk assessment"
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
          <span className="absolute -top-0.5 -right-0.5 size-4 bg-danger text-[10px] text-white rounded-full flex items-center justify-center font-medium">2</span>
        </button>
        {activeTab === "Cases" && (
          <button
            onClick={() => setShowAddCaseModal(true)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium text-sm hover:bg-primary/90 transition-colors"
          >
            <Plus className="size-4" />
            New Application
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
