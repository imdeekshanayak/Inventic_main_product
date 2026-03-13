"use client"

import { useState, useRef } from "react"
import { DashboardLayout, Content } from "@/components/dashboard/layout"
import { Topbar } from "@/components/dashboard/topbar"
import { Select, TabBar } from "@/components/dashboard/filters"
import { KPICard, StatCard } from "@/components/dashboard/kpi-card"
import { DashboardCard, ScoreCard } from "@/components/dashboard/card"
import { MiniBar, LineChart, HorizontalBar, ChartLegend, TrendChart } from "@/components/dashboard/charts"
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
import { 
  FileText, 
  CheckCircle, 
  Clock, 
  AlertTriangle, 
  TrendingUp, 
  Users, 
  CreditCard, 
  Plus, 
  X, 
  Upload, 
  Activity, 
  RefreshCw,
  ArrowUpDown,
  Settings,
  ChevronDown,
  ChevronUp,
  Save
} from "lucide-react"

// Validation rules data
const validationRules = [
  { id: "rule-1", name: "Transaction Amount Threshold", description: "Flag transactions above specified amount", value: "$25,000", enabled: true },
  { id: "rule-2", name: "Velocity Check Window", description: "Time window for transaction velocity analysis", value: "24 hours", enabled: true },
  { id: "rule-3", name: "New Merchant Monitoring Period", description: "Enhanced monitoring for newly onboarded merchants", value: "90 days", enabled: true },
  { id: "rule-4", name: "High-risk MCC Alert", description: "Alert on high-risk merchant category codes", value: "7995, 5967, 5122", enabled: true },
  { id: "rule-5", name: "Chargeback Ratio Threshold", description: "Flag merchants exceeding chargeback ratio", value: "1.5%", enabled: true },
  { id: "rule-6", name: "Cross-border Transaction Flag", description: "Enhanced scrutiny for international transactions", value: "Enabled", enabled: false },
]

// Main Page Tabs
const mainTabs = ["Dashboard", "Cases", "Monitoring", "Configuration"]

// Modal tabs for Add Case
const modalTabs = ["Historical Transactions", "Historical Alerts", "Profile Information", "Current Alerts"]

// Configuration sub-tabs
const configTabs = ["Checks & Agents", "Validations & Thresholds", "Instructions"]

// Agents configuration data
const agentsConfig = [
  {
    id: "agent-1",
    name: "Merchant Website Security Analysis Agent",
    description: "Checks domain security, SSL, and WHOIS data",
    enabled: true,
    checksEnabled: 3,
    totalChecks: 3,
    checks: ["SSL Certificate Validation", "Domain Age Check", "WHOIS Analysis"]
  },
  {
    id: "agent-2",
    name: "Merchant Social Media and Reviews Analysis Agent",
    description: "Reviews social media presence and public reputation",
    enabled: true,
    checksEnabled: 3,
    totalChecks: 3,
    checks: ["Social Profile Verification", "Review Sentiment Analysis", "Online Presence Score"]
  },
  {
    id: "agent-3",
    name: "Merchant Transaction Analysis Agent",
    description: "Monitors transaction patterns and anomalies",
    enabled: true,
    checksEnabled: 7,
    totalChecks: 7,
    checks: ["Velocity Check", "Amount Pattern Analysis", "Time-based Analysis", "Geographic Analysis", "Device Fingerprinting", "Chargeback Correlation", "Refund Pattern Detection"]
  },
  {
    id: "agent-4",
    name: "Merchant SKU Analysis Agent",
    description: "Validates product listings, prices, and SKU integrity",
    enabled: true,
    checksEnabled: 6,
    totalChecks: 6,
    checks: ["Price Consistency Check", "SKU Validation", "Category Mapping", "Inventory Analysis", "Price Spike Detection", "Product Authenticity Check"]
  },
  {
    id: "agent-5",
    name: "Merchant KYC Document Analysis Agent",
    description: "Verifies identity documents and business registration",
    enabled: true,
    checksEnabled: 4,
    totalChecks: 5,
    checks: ["Document Authenticity", "Business Registration Check", "Owner Identity Verification", "Address Validation", "Document Expiry Check"]
  },
  {
    id: "agent-6",
    name: "Merchant Behavioral Analysis Agent",
    description: "Analyzes merchant login patterns and behavioral signals",
    enabled: false,
    checksEnabled: 0,
    totalChecks: 4,
    checks: ["Login Pattern Analysis", "Session Behavior", "API Usage Patterns", "Account Activity Monitoring"]
  },
  {
    id: "agent-7",
    name: "Merchant Network Analysis Agent",
    description: "Detects merchant collusion and network fraud patterns",
    enabled: true,
    checksEnabled: 3,
    totalChecks: 3,
    checks: ["Network Graph Analysis", "Shared Attribute Detection", "Collusion Pattern Detection"]
  },
  {
    id: "agent-8",
    name: "Merchant Financial Risk Agent",
    description: "Assesses financial health and risk indicators",
    enabled: true,
    checksEnabled: 5,
    totalChecks: 5,
    checks: ["Credit Score Check", "Financial Statement Analysis", "Cash Flow Analysis", "Debt Ratio Check", "Industry Risk Assessment"]
  },
]

// Case queue data for Dashboard
const caseQueueData = [
  {
    id: "MF-4421",
    merchant: "TechStore Inc.",
    type: "High Chargeback",
    risk: 94,
    status: "escalated" as const,
    assigned: "A. Kapoor",
    time: "14:32",
  },
  {
    id: "MF-4420",
    merchant: "QuickMart Ltd",
    type: "Velocity Spike",
    risk: 87,
    status: "open" as const,
    assigned: "S. Gupta",
    time: "13:55",
  },
  {
    id: "MF-4418",
    merchant: "GlobalShop FZE",
    type: "Pattern Anomaly",
    risk: 72,
    status: "progress" as const,
    assigned: "R. Sharma",
    time: "12:44",
  },
  {
    id: "MF-4416",
    merchant: "FastPay Solutions",
    type: "High Chargeback",
    risk: 58,
    status: "progress" as const,
    assigned: "M. Patel",
    time: "11:30",
  },
  {
    id: "MF-4414",
    merchant: "EasyBuy Corp",
    type: "Velocity Spike",
    risk: 32,
    status: "done" as const,
    assigned: "A. Kapoor",
    time: "09:15",
  },
]

// Cases table data
const casesData = [
  {
    no: 1,
    alertId: "ALT-78234",
    customerId: "CUST-00142",
    customerName: "John Smith",
    status: "open" as const,
  },
  {
    no: 2,
    alertId: "ALT-78235",
    customerId: "CUST-00389",
    customerName: "Sarah Johnson",
    status: "progress" as const,
  },
  {
    no: 3,
    alertId: "ALT-78236",
    customerId: "CUST-00711",
    customerName: "Michael Chen",
    status: "escalated" as const,
  },
  {
    no: 4,
    alertId: "ALT-78237",
    customerId: "CUST-01024",
    customerName: "Emily Davis",
    status: "done" as const,
  },
  {
    no: 5,
    alertId: "ALT-78238",
    customerId: "CUST-01388",
    customerName: "Robert Wilson",
    status: "open" as const,
  },
]

const activityFeed = [
  {
    id: "1",
    title: "MF-4421 escalated to compliance",
    subtitle: "TechStore Inc. · Chargeback rate 4.2%",
    time: "14:32",
    color: "#dc2626",
  },
  {
    id: "2",
    title: "Velocity alert triggered",
    subtitle: "QuickMart Ltd · 312% increase",
    time: "13:55",
    color: "#f59e0b",
  },
  {
    id: "3",
    title: "MF-4414 auto-resolved",
    subtitle: "AI confidence: 96.8%",
    time: "11:30",
    color: "#059669",
  },
  {
    id: "4",
    title: "Daily batch processing complete",
    subtitle: "1,247 transactions analyzed",
    time: "09:00",
    color: "#1e5fd4",
  },
]

// Alerts over time chart data (hourly)
const alertsOverTimeData = [
  { hour: "00:00", value: 12 },
  { hour: "02:00", value: 8 },
  { hour: "04:00", value: 5 },
  { hour: "06:00", value: 15 },
  { hour: "08:00", value: 42 },
  { hour: "10:00", value: 68 },
  { hour: "12:00", value: 54 },
  { hour: "14:00", value: 45 },
  { hour: "16:00", value: 38 },
  { hour: "18:00", value: 52 },
  { hour: "20:00", value: 35 },
  { hour: "22:00", value: 22 },
]

// Add Case Modal Component
function AddCaseModal({ 
  isOpen, 
  onClose 
}: { 
  isOpen: boolean
  onClose: () => void 
}) {
  const [activeTab, setActiveTab] = useState(modalTabs[0])
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)

  if (!isOpen) return null

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setUploadedFiles(Array.from(e.target.files))
    }
  }

  const handleUploadClick = () => {
    fileInputRef.current?.click()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-card rounded-xl shadow-2xl w-full max-w-2xl mx-4 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h2 className="text-lg font-semibold text-foreground">Add Alerts</h2>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-0 border-b border-border px-6">
          {modalTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-3 text-sm font-medium cursor-pointer border-b-2 transition-all whitespace-nowrap bg-transparent ${
                activeTab === tab
                  ? "text-primary border-primary"
                  : "text-muted-foreground border-transparent hover:text-foreground"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="p-6">
          {activeTab === "Historical Transactions" && (
            <div className="border-2 border-dashed border-border rounded-xl p-8 text-center bg-secondary/30">
              <p className="text-foreground font-medium mb-4">
                Upload Historical Transactions (Multiple CSV Files)
              </p>
              <input
                ref={fileInputRef}
                type="file"
                accept=".csv"
                multiple
                className="hidden"
                onChange={handleFileSelect}
              />
              <button
                onClick={handleUploadClick}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-lg font-medium text-sm hover:bg-primary/90 transition-colors"
              >
                <Upload className="size-4" />
                Upload Files
              </button>
              {uploadedFiles.length > 0 && (
                <div className="mt-4 text-sm text-muted-foreground">
                  {uploadedFiles.length} file(s) selected
                </div>
              )}
            </div>
          )}

          {activeTab === "Historical Alerts" && (
            <div className="border-2 border-dashed border-border rounded-xl p-8 text-center bg-secondary/30">
              <p className="text-foreground font-medium mb-4">
                Upload Historical Alerts (CSV or JSON Files)
              </p>
              <button
                onClick={handleUploadClick}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-lg font-medium text-sm hover:bg-primary/90 transition-colors"
              >
                <Upload className="size-4" />
                Upload Files
              </button>
            </div>
          )}

          {activeTab === "Profile Information" && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Customer ID</label>
                  <input 
                    type="text" 
                    placeholder="Enter customer ID"
                    className="w-full px-3 py-2 bg-secondary border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Customer Name</label>
                  <input 
                    type="text" 
                    placeholder="Enter customer name"
                    className="w-full px-3 py-2 bg-secondary border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Alert Description</label>
                <textarea 
                  placeholder="Describe the alert..."
                  rows={3}
                  className="w-full px-3 py-2 bg-secondary border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none"
                />
              </div>
            </div>
          )}

          {activeTab === "Current Alerts" && (
            <div className="border-2 border-dashed border-border rounded-xl p-8 text-center bg-secondary/30">
              <p className="text-foreground font-medium mb-4">
                Import Current Alerts from System
              </p>
              <button className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-lg font-medium text-sm hover:bg-primary/90 transition-colors">
                <RefreshCw className="size-4" />
                Sync Alerts
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-border bg-secondary/30">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-foreground border border-border rounded-lg hover:bg-secondary transition-colors"
          >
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

// Agent Card Component for Configuration
function AgentCard({ 
  agent, 
  onToggle 
}: { 
  agent: typeof agentsConfig[0]
  onToggle: (id: string) => void 
}) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4">
        <div className="flex items-center gap-4">
          {/* Toggle Switch */}
          <button
            onClick={() => onToggle(agent.id)}
            className={`relative w-11 h-6 rounded-full transition-colors ${
              agent.enabled ? "bg-primary" : "bg-muted"
            }`}
          >
            <span
              className={`absolute top-1 left-1 size-4 rounded-full bg-white transition-transform ${
                agent.enabled ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
          
          {/* Agent Info */}
          <div>
            <h4 className="text-sm font-medium text-foreground">{agent.name}</h4>
            <p className="text-xs text-muted-foreground mt-0.5">{agent.description}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Checks Badge */}
          <span className="px-2.5 py-1 text-xs font-medium bg-info-bg text-primary rounded-md">
            {agent.checksEnabled} / {agent.totalChecks} checks
          </span>
          
          {/* Expand Button */}
          <button
            onClick={() => setExpanded(!expanded)}
            className="p-1 rounded hover:bg-secondary transition-colors text-muted-foreground"
          >
            {expanded ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}
          </button>
        </div>
      </div>

      {/* Expanded Checks */}
      {expanded && (
        <div className="px-5 pb-4 border-t border-border pt-4">
          <div className="flex flex-wrap gap-2">
            {agent.checks.map((check, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1.5 text-xs bg-secondary text-foreground rounded-md"
              >
                {check}
              </span>
            ))}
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
        title="Merchant Fraud Analytics Dashboard"
        subtitle="Real-time fraud detection and case management"
        gradient="bg-brand"
      />

      <Content>
        {/* KPI Row */}
        <div className="grid grid-cols-4 gap-3">
          <KPICard
            icon={FileText}
            iconColor="primary"
            value="1,847"
            valueColor="primary"
            label="Alerts Received"
            delta="↑ 8%"
            deltaType="up"
            footer="This month"
          />
          <KPICard
            icon={CheckCircle}
            iconColor="success"
            value="1,642"
            valueColor="success"
            label="Genuine Fraud"
            delta="↑ 12%"
            deltaType="up"
            footer="88.9% detection rate"
          />
          <KPICard
            icon={AlertTriangle}
            iconColor="warning"
            value="156"
            valueColor="warning"
            label="False Positives"
            delta="↓ 3%"
            deltaType="down"
            footer="8.4% false positive rate"
          />
          <KPICard
            icon={Clock}
            iconColor="danger"
            value="49"
            valueColor="danger"
            label="Pending Review"
            delta="→ 0%"
            deltaType="flat"
            footer="Avg 1.8 hrs to review"
          />
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-3">
          <StatCard
            icon={TrendingUp}
            iconColor="primary"
            value="$2.4M"
            label="Fraud Value Detected"
            delta="↑ 15% vs last month"
            deltaType="up"
          />
          <StatCard
            icon={Users}
            iconColor="warning"
            value="847"
            label="Merchants Monitored"
            delta="12 high-risk flagged"
            deltaType="flat"
          />
          <StatCard
            icon={CreditCard}
            iconColor="success"
            value="98.2%"
            label="Detection Accuracy"
            delta="↑ 0.4% improvement"
            deltaType="down"
          />
        </div>

        {/* Chart + Right Panels */}
        <div className="grid grid-cols-[1fr_320px] gap-3.5">
          <DashboardCard
            title="Fraud Trend Analysis"
            subtitle="Daily fraud detection metrics"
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
            <LineChart height={180} />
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

          <div className="flex flex-col gap-3.5">
            <ScoreCard
              label="AI Detection Rate"
              sublabel="Auto-detected fraud cases"
              score={88}
              total="of 1,847 alerts"
              color="var(--success)"
            />
            <DashboardCard
              title="Top Fraud Types"
              action={
                <span className="text-xs text-primary cursor-pointer font-medium hover:underline">
                  All
                </span>
              }
              noPadding
              className="flex-1"
            >
              <div className="flex flex-col">
                <MiniBar
                  label="High Chargeback"
                  value={82}
                  color="var(--primary)"
                  displayValue="412"
                />
                <MiniBar
                  label="Velocity Spike"
                  value={64}
                  color="var(--chart-2)"
                  displayValue="318"
                />
                <MiniBar
                  label="Pattern Anomaly"
                  value={48}
                  color="#93c5fd"
                  displayValue="242"
                />
                <MiniBar
                  label="Identity Mismatch"
                  value={32}
                  color="#bfdbfe"
                  displayValue="158"
                />
              </div>
            </DashboardCard>
          </div>
        </div>

        {/* 3-column bar charts */}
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
              <HorizontalBar label="CUST-01024" value={42} color="#6ddb7e" displayValue="171" />
              <HorizontalBar label="CUST-01388" value={28} color="#8aed93" displayValue="114" />
            </div>
            <div className="mt-3 pt-3 border-t border-border-secondary text-[11px] text-muted-foreground/70">
              Showing top 5 of 89 flagged customers
            </div>
          </DashboardCard>
        </div>

        {/* Case Queue + Activity Feed */}
        <div className="grid grid-cols-[1fr_320px] gap-3.5">
          <DashboardCard
            title="Case Queue"
            subtitle="Recent cases requiring action"
            action={
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCaseTab("All")}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                    caseTab === "All"
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-secondary"
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setCaseTab("Open")}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                    caseTab === "Open"
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-secondary"
                  }`}
                >
                  Open
                </button>
                <button
                  onClick={() => setCaseTab("Escalated")}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                    caseTab === "Escalated"
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-secondary"
                  }`}
                >
                  Escalated
                </button>
              </div>
            }
            noPadding
          >
            <DataTable>
              <TableHeader>
                <th>Case ID</th>
                <th>Merchant</th>
                <th>Type</th>
                <th>Risk</th>
                <th>Status</th>
                <th>Assigned</th>
                <th>Time</th>
                <th></th>
              </TableHeader>
              <TableBody>
                {caseQueueData.map((row) => (
                  <tr key={row.id}>
                    <td><CellId>{row.id}</CellId></td>
                    <td><CellName>{row.merchant}</CellName></td>
                    <td><CellType>{row.type}</CellType></td>
                    <td>
                      <RiskBadge level={row.risk >= 80 ? "high" : row.risk >= 50 ? "medium" : "low"} score={row.risk} />
                    </td>
                    <td>
                      <StatusBadge status={row.status} />
                    </td>
                    <td><CellName>{row.assigned}</CellName></td>
                    <td><CellTime>{row.time}</CellTime></td>
                    <td>
                      <RowButton>View</RowButton>
                    </td>
                  </tr>
                ))}
              </TableBody>
            </DataTable>
          </DashboardCard>

          <DashboardCard title="Activity Feed" subtitle="Recent activity">
            <ActivityFeed items={activityFeed} />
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

  const allSelected = selectedRows.length === casesData.length
  
  const toggleSelectAll = () => {
    if (allSelected) {
      setSelectedRows([])
    } else {
      setSelectedRows(casesData.map(c => c.no))
    }
  }

  const toggleRow = (no: number) => {
    if (selectedRows.includes(no)) {
      setSelectedRows(selectedRows.filter(r => r !== no))
    } else {
      setSelectedRows([...selectedRows, no])
    }
  }

  const handleSort = (column: string) => {
    if (sortColumn === column) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      setSortColumn(column)
      setSortDirection("asc")
    }
  }

  return (
    <Content>
      {/* Header Row */}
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
        <DataTable>
          <thead className="bg-secondary/50">
            <tr>
              <th className="w-12 px-4 py-3">
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={toggleSelectAll}
                  className="size-4 rounded border-border accent-primary"
                />
              </th>
              <th 
                className="px-4 py-3 text-left text-xs font-semibold text-foreground cursor-pointer hover:bg-secondary/70 transition-colors"
                onClick={() => handleSort("no")}
              >
                <div className="flex items-center gap-1">
                  No.
                  <ArrowUpDown className="size-3 text-muted-foreground" />
                </div>
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-foreground">Alert ID</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-foreground">Customer ID</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-foreground">Customer Name</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-foreground">Status</th>
            </tr>
          </thead>
          <TableBody>
            {casesData.length > 0 ? (
              casesData.map((row) => (
                <tr 
                  key={row.no} 
                  className={`hover:bg-secondary/30 transition-colors ${
                    selectedRows.includes(row.no) ? "bg-primary/5" : ""
                  }`}
                >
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
            ) : (
              <tr>
                <td colSpan={6} className="px-4 py-12 text-center text-muted-foreground">
                  No data available
                </td>
              </tr>
            )}
          </TableBody>
        </DataTable>
      </div>
    </Content>
  )
}

// Monitoring Segment
function MonitoringSegment({ period, setPeriod }: { period: string; setPeriod: (v: string) => void }) {
  const { title, subtitle } = getMonitoringTitle("merchant")
  return (
    <Monitoring
      title={title}
      subtitle={subtitle}
      period={period}
      setPeriod={setPeriod}
      kpis={getMonitoringKPIs("merchant")}
      alertsData={alertsOverTimeData.map(d => ({ hour: d.hour, value: d.value }))}
      showDistribution={true}
      distributionData={[
        { label: "High Risk", value: 12, color: "var(--danger)" },
        { label: "Medium Risk", value: 28, color: "var(--warning)" },
        { label: "Low Risk", value: 45, color: "var(--success)" },
      ]}
      showThresholds={true}
      thresholds={[
        { name: "Daily Alert Limit", current: 85, threshold: 100, status: "warning" },
        { name: "Agent Queue Capacity", current: 45, threshold: 200, status: "ok" },
        { name: "Response Time SLA", current: 2.1, threshold: 3, status: "ok" },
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
        subtitle="Manage merchant fraud analysis settings and thresholds"
        agents={getDefaultAgents("merchant")}
        validationRules={getDefaultValidationRules("merchant")}
        toggleSettings={getDefaultToggleSettings("merchant")}
        onSave={(data) => console.log("Saved:", data)}
      />
    </Content>
  )
}

export default function MerchantFraudPage() {
  const [activeTab, setActiveTab] = useState(mainTabs[0])
  const [period, setPeriod] = useState("Last 7 Days")
  const [showAddCaseModal, setShowAddCaseModal] = useState(false)

  return (
    <DashboardLayout>
      <Topbar 
        title="Merchant Fraud" 
        subtitle="Merchant fraud analytics and case management"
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
