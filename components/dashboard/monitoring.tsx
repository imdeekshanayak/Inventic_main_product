"use client"

import { Activity, Clock, RefreshCw, AlertTriangle, CheckCircle, TrendingUp, TrendingDown, Zap, BarChart3, Users } from "lucide-react"
import { Select } from "./filters"
import { Content } from "./layout"
import { TrendChart, DonutChart, HorizontalBar } from "./charts"

interface MonitoringKPI {
  label: string
  value: string | number
  subLabel: string
  trend?: "up" | "down" | "neutral"
  trendValue?: string
  icon: "activity" | "clock" | "alert" | "check" | "zap" | "users"
  color: "primary" | "success" | "warning" | "danger"
}

interface MonitoringProps {
  title: string
  subtitle: string
  period: string
  setPeriod: (v: string) => void
  kpis: MonitoringKPI[]
  alertsData?: { hour: string; value: number }[]
  showDistribution?: boolean
  distributionData?: { label: string; value: number; color: string }[]
  showThresholds?: boolean
  thresholds?: { name: string; current: number; threshold: number; status: "ok" | "warning" | "critical" }[]
  onRefresh?: () => void
}

const iconMap = {
  activity: Activity,
  clock: Clock,
  alert: AlertTriangle,
  check: CheckCircle,
  zap: Zap,
  users: Users,
}

const colorMap = {
  primary: { bg: "bg-info-bg", text: "text-primary" },
  success: { bg: "bg-success-bg", text: "text-success" },
  warning: { bg: "bg-warning-bg", text: "text-warning" },
  danger: { bg: "bg-danger-bg", text: "text-danger" },
}

export function Monitoring({
  title,
  subtitle,
  period,
  setPeriod,
  kpis,
  alertsData = [],
  showDistribution = false,
  distributionData = [],
  showThresholds = false,
  thresholds = [],
  onRefresh,
}: MonitoringProps) {
  return (
    <>
      {/* Gradient Header */}
      <div className="bg-gradient-to-r from-primary via-primary to-chart-2 px-5 py-4 mx-4 mt-4 rounded-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/10 rounded-lg">
              <Activity className="size-5 text-white" />
            </div>
            <div>
              <h2 className="text-white font-semibold text-base">{title}</h2>
              <p className="text-white/70 text-xs">{subtitle}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Select
              options={[
                { label: "Today", value: "Today" },
                { label: "Last 7 Days", value: "Last 7 Days" },
                { label: "Last 30 Days", value: "Last 30 Days" },
              ]}
              value={period}
              onChange={setPeriod}
              className="bg-white/10 border-white/20 text-white [&>option]:text-foreground"
            />
            <button 
              onClick={onRefresh}
              className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
            >
              <RefreshCw className="size-4 text-white" />
            </button>
          </div>
        </div>
      </div>

      <Content>
        {/* KPI Grid */}
        <div className={`grid gap-4 ${kpis.length === 3 ? "grid-cols-3" : kpis.length === 4 ? "grid-cols-4" : "grid-cols-3"}`}>
          {kpis.map((kpi, idx) => {
            const Icon = iconMap[kpi.icon]
            const colors = colorMap[kpi.color]
            return (
              <div key={idx} className="bg-card border border-border rounded-xl p-5 text-center">
                <div className={`inline-flex items-center justify-center size-10 ${colors.bg} rounded-xl mb-3`}>
                  <Icon className={`size-5 ${colors.text}`} />
                </div>
                <div className="text-2xl font-bold text-foreground">{kpi.value}</div>
                <div className={`text-xs ${colors.text} mt-1 flex items-center justify-center gap-1`}>
                  {kpi.trend === "up" && <TrendingUp className="size-3" />}
                  {kpi.trend === "down" && <TrendingDown className="size-3" />}
                  {kpi.subLabel}
                  {kpi.trendValue && <span className="font-medium">({kpi.trendValue})</span>}
                </div>
                <div className="text-xs text-muted-foreground mt-1.5">{kpi.label}</div>
              </div>
            )
          })}
        </div>

        {/* Main Content Grid */}
        <div className={`grid gap-4 ${showDistribution || showThresholds ? "grid-cols-1 lg:grid-cols-2" : "grid-cols-1"}`}>
          {/* Alerts Over Time Chart */}
          <div className="bg-card border border-border rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-semibold text-foreground">Alerts Over Time</h3>
                <p className="text-xs text-primary">Hourly breakdown</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2 py-1 bg-secondary rounded text-xs text-muted-foreground">
                  <BarChart3 className="size-3" />
                  {alertsData.reduce((sum, d) => sum + d.value, 0)} total
                </span>
              </div>
            </div>
            <div className="h-[240px]">
              {alertsData.length > 0 ? (
                <TrendChart 
                  data={alertsData.map(d => ({ label: d.hour, value: d.value }))} 
                  height={220}
                  color="var(--primary)"
                />
              ) : (
                <div className="h-full flex items-center justify-center text-sm text-muted-foreground">
                  No chart data available
                </div>
              )}
            </div>
          </div>

          {/* Distribution or Thresholds */}
          {showDistribution && distributionData.length > 0 && (
            <div className="bg-card border border-border rounded-xl p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-sm font-semibold text-foreground">Alert Distribution</h3>
                  <p className="text-xs text-muted-foreground">By category</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-[140px] h-[140px]">
                  <DonutChart 
                    data={distributionData}
                    size={140}
                  />
                </div>
                <div className="flex-1 flex flex-col gap-2">
                  {distributionData.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="size-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                        <span className="text-xs text-muted-foreground">{item.label}</span>
                      </div>
                      <span className="text-xs font-semibold text-foreground">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {showThresholds && thresholds.length > 0 && (
            <div className="bg-card border border-border rounded-xl p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-sm font-semibold text-foreground">Threshold Status</h3>
                  <p className="text-xs text-muted-foreground">Current vs configured limits</p>
                </div>
              </div>
              <div className="flex flex-col gap-3">
                {thresholds.map((item, idx) => {
                  const percentage = Math.min((item.current / item.threshold) * 100, 100)
                  const statusColor = item.status === "ok" ? "bg-success" : item.status === "warning" ? "bg-warning" : "bg-danger"
                  return (
                    <div key={idx} className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-foreground">{item.name}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-muted-foreground">{item.current} / {item.threshold}</span>
                          <span className={`size-2 rounded-full ${statusColor}`} />
                        </div>
                      </div>
                      <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                        <div className={`h-full ${statusColor} rounded-full transition-all`} style={{ width: `${percentage}%` }} />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </div>

        {/* Activity Feed */}
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-foreground">Recent Activity</h3>
              <p className="text-xs text-muted-foreground">Latest monitoring events</p>
            </div>
            <button className="text-xs text-primary hover:underline">View All</button>
          </div>
          <div className="flex flex-col gap-3">
            {[
              { time: "2 min ago", event: "Alert threshold check completed", status: "success" },
              { time: "5 min ago", event: "New alert received and queued for processing", status: "info" },
              { time: "12 min ago", event: "Agent analysis completed for batch #1847", status: "success" },
              { time: "18 min ago", event: "High-risk case escalated to L2 review", status: "warning" },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-3 py-2 border-b border-border last:border-0">
                <span className={`size-2 rounded-full ${
                  item.status === "success" ? "bg-success" : 
                  item.status === "warning" ? "bg-warning" : "bg-primary"
                }`} />
                <span className="flex-1 text-xs text-foreground">{item.event}</span>
                <span className="text-[10px] text-muted-foreground whitespace-nowrap">{item.time}</span>
              </div>
            ))}
          </div>
        </div>
      </Content>
    </>
  )
}

// Pre-configured monitoring data for different domains
export function getMonitoringKPIs(type: "merchant" | "card" | "onboarding" | "prioritization" | "aml" | "mule-screening" | "mule-investigation"): MonitoringKPI[] {
  const configs = {
    merchant: [
      { label: "Analyzed Alerts Count", value: 0, subLabel: "Today", icon: "activity" as const, color: "primary" as const },
      { label: "Agent Calls", value: 0, subLabel: "Processing requests", icon: "activity" as const, color: "primary" as const },
      { label: "Avg Response Time", value: "0.00s", subLabel: "Per Case", icon: "clock" as const, color: "danger" as const },
    ],
    card: [
      { label: "Analyzed Alerts Count", value: 0, subLabel: "Today", icon: "activity" as const, color: "primary" as const },
      { label: "Agent Calls", value: 0, subLabel: "Processing requests", icon: "activity" as const, color: "primary" as const },
      { label: "Avg Response Time", value: "0.00s", subLabel: "Per Case", icon: "clock" as const, color: "danger" as const },
    ],
    onboarding: [
      { label: "Applications Processed", value: 0, subLabel: "Today", icon: "activity" as const, color: "primary" as const },
      { label: "Verification Requests", value: 0, subLabel: "Pending", icon: "check" as const, color: "primary" as const },
      { label: "Avg Processing Time", value: "0.00s", subLabel: "Per Application", icon: "clock" as const, color: "danger" as const },
    ],
    prioritization: [
      { label: "Cases Prioritized", value: 0, subLabel: "Today", icon: "activity" as const, color: "primary" as const },
      { label: "High Priority Queue", value: 0, subLabel: "Pending review", icon: "alert" as const, color: "warning" as const },
      { label: "Avg Queue Time", value: "0.00s", subLabel: "Per Case", icon: "clock" as const, color: "danger" as const },
    ],
    aml: [
      { label: "Cases Analyzed", value: 0, subLabel: "Today", icon: "activity" as const, color: "primary" as const },
      { label: "SAR Filed", value: 0, subLabel: "This month", icon: "alert" as const, color: "warning" as const },
      { label: "Avg Review Time", value: "0.00s", subLabel: "Per Case", icon: "clock" as const, color: "danger" as const },
    ],
    "mule-screening": [
      { label: "Screenings Run", value: 0, subLabel: "Today", icon: "activity" as const, color: "primary" as const },
      { label: "Matches Found", value: 0, subLabel: "Pending review", icon: "alert" as const, color: "warning" as const },
      { label: "False Positive Rate", value: "0%", subLabel: "This week", icon: "check" as const, color: "success" as const },
    ],
    "mule-investigation": [
      { label: "Networks Analyzed", value: 0, subLabel: "Today", icon: "activity" as const, color: "primary" as const },
      { label: "Active Investigations", value: 0, subLabel: "In progress", icon: "users" as const, color: "primary" as const },
      { label: "Avg Resolution Time", value: "0.00s", subLabel: "Per Network", icon: "clock" as const, color: "danger" as const },
    ],
  }
  return configs[type] || configs.merchant
}

export function getMonitoringTitle(type: string): { title: string; subtitle: string } {
  const titles: Record<string, { title: string; subtitle: string }> = {
    merchant: { title: "Merchant Fraud Monitoring", subtitle: "Real-time merchant fraud detection and alert processing analytics" },
    card: { title: "Card Fraud Monitoring", subtitle: "Real-time card fraud detection and alert processing analytics" },
    onboarding: { title: "Onboarding Monitoring", subtitle: "Real-time KYC verification and application processing analytics" },
    prioritization: { title: "Prioritization Monitoring", subtitle: "Real-time case prioritization and queue management analytics" },
    aml: { title: "AML Investigation Monitoring", subtitle: "Real-time AML case analysis and SAR filing analytics" },
    "mule-screening": { title: "Mule Screening Monitoring", subtitle: "Real-time mule detection screening and match analytics" },
    "mule-investigation": { title: "Mule Investigation Monitoring", subtitle: "Real-time mule network analysis and investigation analytics" },
  }
  return titles[type] || titles.merchant
}
