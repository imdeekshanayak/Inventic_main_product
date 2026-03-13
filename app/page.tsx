"use client"

import { useState } from "react"
import { DashboardLayout, Content } from "@/components/dashboard/layout"
import { Topbar } from "@/components/dashboard/topbar"
import { Select, Tabs } from "@/components/dashboard/filters"
import { KPICard } from "@/components/dashboard/kpi-card"
import { DashboardCard, ScoreCard } from "@/components/dashboard/card"
import { MiniBar, LineChart, ChartLegend } from "@/components/dashboard/charts"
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
import { ActivityFeed } from "@/components/dashboard/feed"
import { FileText, CheckCircle, Clock, AlertTriangle } from "lucide-react"

const caseQueueData = [
  {
    id: "INV-8821",
    entity: "HSBC Bank Ltd.",
    type: "Sanctions Match",
    risk: 94,
    status: "open" as const,
    assigned: "A. Kapoor",
    time: "14:32",
  },
  {
    id: "INV-8820",
    entity: "Apex Logistics FZE",
    type: "PEP Screening",
    risk: 88,
    status: "progress" as const,
    assigned: "S. Gupta",
    time: "13:48",
  },
  {
    id: "INV-8818",
    entity: "BlueStar Fintech Inc",
    type: "Adverse Media",
    risk: 76,
    status: "escalated" as const,
    assigned: "R. Sharma",
    time: "12:15",
  },
  {
    id: "INV-8816",
    entity: "Global Trade Co.",
    type: "Typology",
    risk: 52,
    status: "progress" as const,
    assigned: "M. Patel",
    time: "11:30",
  },
  {
    id: "INV-8814",
    entity: "Meridian Exports Ltd",
    type: "Sanctions Match",
    risk: 28,
    status: "done" as const,
    assigned: "A. Kapoor",
    time: "09:45",
  },
]

const activityFeed = [
  {
    id: "1",
    title: "Case INV-8821 created",
    subtitle: "Sanctions match detected · HSBC Bank Ltd.",
    time: "14:32",
    color: "#dc2626",
  },
  {
    id: "2",
    title: "INV-8816 escalated to compliance",
    subtitle: "Requires supervisor review",
    time: "12:15",
    color: "#f59e0b",
  },
  {
    id: "3",
    title: "INV-8814 auto-resolved",
    subtitle: "AI confidence: 98.2% · No action required",
    time: "11:30",
    color: "#059669",
  },
  {
    id: "4",
    title: "Batch screening completed",
    subtitle: "412 entities screened · 3 alerts raised",
    time: "09:00",
    color: "#1e5fd4",
  },
]

export default function DashboardPage() {
  const [module, setModule] = useState("AML Module")
  const [period, setPeriod] = useState("Last 7 Days")
  const [caseTab, setCaseTab] = useState("All")

  return (
    <DashboardLayout>
      <Topbar title="Dashboard" subtitle="Unified case metrics and trends">
        <Select
          options={[
            { label: "AML Module", value: "AML Module" },
            { label: "Card Fraud", value: "Card Fraud" },
            { label: "All Modules", value: "All Modules" },
          ]}
          value={module}
          onChange={setModule}
        />
        <Select
          options={[
            { label: "Last 7 Days", value: "Last 7 Days" },
            { label: "Last 30 Days", value: "Last 30 Days" },
            { label: "This Quarter", value: "This Quarter" },
          ]}
          value={period}
          onChange={setPeriod}
        />
      </Topbar>

      <Content>
        {/* KPI Row */}
        <div className="grid grid-cols-4 gap-3">
          <KPICard
            icon={FileText}
            iconColor="primary"
            value="247"
            valueColor="primary"
            label="Open Cases"
            delta="↑ 12%"
            deltaType="up"
            footer="38 high-risk · needs attention"
          />
          <KPICard
            icon={CheckCircle}
            iconColor="success"
            value="1,843"
            valueColor="success"
            label="Closed Cases"
            delta="↑ 8%"
            deltaType="down"
            footer="92% resolved autonomously"
          />
          <KPICard
            icon={Clock}
            iconColor="warning"
            value="64"
            valueColor="warning"
            label="In Progress"
            delta="→ 0%"
            deltaType="flat"
            footer="Avg 2.4 hrs to resolution"
          />
          <KPICard
            icon={AlertTriangle}
            iconColor="danger"
            value="12"
            valueColor="danger"
            label="Escalated"
            delta="↑ 3"
            deltaType="up"
            footer="Require supervisor review"
          />
        </div>

        {/* Chart + Right Panels */}
        <div className="grid grid-cols-[1fr_280px] gap-3.5">
          <DashboardCard
            title="Case Volume"
            subtitle="Mar 1–11, 2026 · Daily intake"
            action={
              <span className="text-xs text-primary cursor-pointer font-medium hover:underline">
                Export CSV
              </span>
            }
            noPadding
          >
            <LineChart />
            <div className="flex items-center justify-between px-4 pb-3 text-[11px] text-muted-foreground/70 font-mono">
              <ChartLegend
                items={[
                  { color: "var(--primary)", label: "This period" },
                  { color: "rgba(30,95,212,0.35)", label: "Previous" },
                ]}
              />
              <span>1 Mar — 11 Mar</span>
            </div>
          </DashboardCard>

          <div className="flex flex-col gap-3.5">
            <ScoreCard
              label="AI Resolution Rate"
              sublabel="Auto-closed without review"
              score={92}
              total="of 1,843 cases"
              color="var(--success)"
            />
            <DashboardCard
              title="By Alert Type"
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
                  label="Sanctions"
                  value={78}
                  color="var(--primary)"
                  displayValue="156"
                />
                <MiniBar
                  label="PEP Screening"
                  value={52}
                  color="var(--chart-2)"
                  displayValue="104"
                />
                <MiniBar
                  label="Adverse Media"
                  value={38}
                  color="#93c5fd"
                  displayValue="76"
                />
                <MiniBar
                  label="Typology"
                  value={28}
                  color="#bfdbfe"
                  displayValue="58"
                />
              </div>
            </DashboardCard>
          </div>
        </div>

        {/* Table + Feed */}
        <div className="grid grid-cols-[1.5fr_1fr] gap-3.5">
          <DashboardCard
            title="Case Queue"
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
                { label: "All", count: 247 },
                { label: "High Risk", count: 38 },
                { label: "Escalated", count: 12 },
                { label: "My Queue", count: 8 },
              ]}
              value={caseTab}
              onChange={setCaseTab}
            />
            <DataTable>
              <TableHeader>
                <th>Case ID</th>
                <th>Entity</th>
                <th>Alert Type</th>
                <th>Risk</th>
                <th>Status</th>
                <th>Assigned</th>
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
                      <CellName>{row.entity}</CellName>
                    </td>
                    <td>
                      <CellType>{row.type}</CellType>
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
                      <CellType>{row.assigned}</CellType>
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

          <DashboardCard
            title="Recent Activity"
            subtitle="System events & updates"
            action={
              <span className="text-xs text-primary cursor-pointer font-medium hover:underline">
                View All
              </span>
            }
            noPadding
          >
            <ActivityFeed items={activityFeed} />
          </DashboardCard>
        </div>
      </Content>
    </DashboardLayout>
  )
}
