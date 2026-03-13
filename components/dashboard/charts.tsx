"use client"

import { cn } from "@/lib/utils"

// Mini Progress Bar
interface MiniBarProps {
  label: string
  value: number
  max?: number
  color?: string
  displayValue?: string
}

export function MiniBar({
  label,
  value,
  max = 100,
  color = "var(--primary)",
  displayValue,
}: MiniBarProps) {
  const percentage = Math.min((value / max) * 100, 100)

  return (
    <div className="flex items-center gap-2.5 py-2 px-4 border-b border-border-secondary last:border-b-0 transition-colors hover:bg-secondary">
      <span className="text-xs text-muted-foreground w-24 flex-shrink-0 truncate">
        {label}
      </span>
      <div className="flex-1 h-[3px] bg-border rounded overflow-hidden">
        <div
          className="h-full rounded transition-all duration-700"
          style={{ width: `${percentage}%`, background: color }}
        />
      </div>
      <span className="text-[11.5px] font-medium font-mono text-foreground w-7 text-right flex-shrink-0">
        {displayValue ?? value}
      </span>
    </div>
  )
}

// Horizontal Bar Row (like cf-hbar-row)
interface HorizontalBarProps {
  label: string
  value: number
  max?: number
  color?: string
  displayValue?: string
  className?: string
}

export function HorizontalBar({
  label,
  value,
  max = 100,
  color = "#0038C1",
  displayValue,
  className,
}: HorizontalBarProps) {
  const percentage = Math.min((value / max) * 100, 100)

  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <div className="text-xs text-muted-foreground w-[100px] flex-shrink-0 truncate">
        {label}
      </div>
      <div className="flex-1 h-1.5 bg-border rounded-sm overflow-hidden">
        <div
          className="h-full rounded-sm transition-all duration-700"
          style={{ width: `${percentage}%`, background: color }}
        />
      </div>
      <span className="font-mono text-[11.5px] font-semibold text-foreground w-8 text-right flex-shrink-0">
        {displayValue ?? value}
      </span>
    </div>
  )
}

// Donut Chart
interface DonutChartProps {
  value: number
  total?: number
  color?: string
  size?: number
  strokeWidth?: number
  label?: string
  sublabel?: string
  className?: string
}

export function DonutChart({
  value,
  total = 100,
  color = "var(--success)",
  size = 100,
  strokeWidth = 12,
  label,
  sublabel,
  className,
}: DonutChartProps) {
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const percentage = (value / total) * 100
  const offset = circumference - (percentage / 100) * circumference

  return (
    <div className={cn("flex-shrink-0 relative", className)}>
      <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--border)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          className="transition-all duration-700"
        />
        {label && (
          <>
            <text
              x={size / 2}
              y={size / 2 - 4}
              textAnchor="middle"
              className="fill-foreground text-[13px] font-bold font-mono"
            >
              {label}
            </text>
            {sublabel && (
              <text
                x={size / 2}
                y={size / 2 + 10}
                textAnchor="middle"
                className="fill-muted-foreground text-[7px]"
              >
                {sublabel}
              </text>
            )}
          </>
        )}
      </svg>
    </div>
  )
}

// Chart Legend
interface LegendItem {
  color: string
  label: string
}

interface ChartLegendProps {
  items: LegendItem[]
  className?: string
}

export function ChartLegend({ items, className }: ChartLegendProps) {
  return (
    <div className={cn("flex gap-3.5", className)}>
      {items.map((item) => (
        <div key={item.label} className="flex items-center gap-1.5 text-[11.5px] text-muted-foreground">
          <div
            className="size-[7px] rounded-full flex-shrink-0"
            style={{ background: item.color }}
          />
          {item.label}
        </div>
      ))}
    </div>
  )
}

// Line Chart (SVG based)
interface LineChartProps {
  className?: string
  height?: number
}

export function LineChart({ className, height = 140 }: LineChartProps) {
  return (
    <div className={cn("p-4", className)} style={{ height }}>
      <svg
        viewBox="0 0 560 140"
        width="100%"
        height="100%"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.12" />
            <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Grid lines */}
        {[28, 56, 84, 112].map((y) => (
          <line
            key={y}
            x1="0"
            y1={y}
            x2="560"
            y2={y}
            stroke="currentColor"
            strokeOpacity="0.05"
            strokeWidth="1"
          />
        ))}
        {/* Area fill */}
        <path
          d="M0,108 C40,104 80,88 120,82 C160,76 200,90 240,68 C280,46 320,52 360,36 C400,22 440,40 480,34 C510,30 540,32 560,28 L560,135 L0,135Z"
          fill="url(#chartGradient)"
        />
        {/* Main line */}
        <path
          d="M0,108 C40,104 80,88 120,82 C160,76 200,90 240,68 C280,46 320,52 360,36 C400,22 440,40 480,34 C510,30 540,32 560,28"
          fill="none"
          stroke="var(--primary)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Previous period (dashed) */}
        <path
          d="M0,120 C40,118 80,112 120,110 C160,108 200,114 240,104 C280,94 320,98 360,90 C400,82 440,94 480,90 C510,87 540,89 560,86"
          fill="none"
          stroke="var(--primary)"
          strokeWidth="1.2"
          strokeDasharray="4 3"
          strokeOpacity="0.3"
        />
        {/* Data points */}
        {[
          { x: 120, y: 82 },
          { x: 240, y: 68 },
          { x: 360, y: 36 },
          { x: 480, y: 34 },
        ].map((point, i) => (
          <circle
            key={i}
            cx={point.x}
            cy={point.y}
            r="3.5"
            fill="var(--primary)"
            stroke="var(--card)"
            strokeWidth="2"
          />
        ))}
      </svg>
    </div>
  )
}

// Trend Chart (for card fraud style)
interface TrendChartProps {
  className?: string
  height?: number
}

export function TrendChart({ className, height = 200 }: TrendChartProps) {
  return (
    <div className={cn("p-4", className)} style={{ height }}>
      <svg
        viewBox="0 0 480 160"
        width="100%"
        height="100%"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="trendGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0038C1" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#0038C1" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Grid lines */}
        {[20, 55, 90, 125].map((y) => (
          <line
            key={y}
            x1="0"
            y1={y}
            x2="480"
            y2={y}
            stroke="currentColor"
            strokeOpacity="0.05"
            strokeWidth="1"
          />
        ))}
        {/* X axis labels */}
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, i) => (
          <text
            key={day}
            x={i * 68 + 4}
            y="148"
            fontSize="9"
            fill="currentColor"
            opacity="0.4"
          >
            {day}
          </text>
        ))}
        {/* Area fill */}
        <path
          d="M0,100 C60,90 120,72 180,62 C240,52 300,70 360,44 C400,28 440,34 480,24 L480,135 L0,135Z"
          fill="url(#trendGradient)"
        />
        {/* Alerts line (blue) */}
        <path
          d="M0,100 C60,90 120,72 180,62 C240,52 300,70 360,44 C400,28 440,34 480,24"
          fill="none"
          stroke="#0038C1"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* False Positives (amber dashed) */}
        <path
          d="M0,118 C60,116 120,110 180,108 C240,106 300,112 360,104 C400,98 440,100 480,96"
          fill="none"
          stroke="#F59E0B"
          strokeWidth="1.6"
          strokeDasharray="5 3"
          strokeLinecap="round"
        />
        {/* Actual Fraud (red) */}
        <path
          d="M0,128 C60,127 120,124 180,123 C240,122 300,125 360,120 C400,116 440,117 480,114"
          fill="none"
          stroke="#DC2626"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        {/* Data points on blue line */}
        {[
          { x: 0, y: 100 },
          { x: 180, y: 62 },
          { x: 360, y: 44 },
          { x: 480, y: 24 },
        ].map((point, i) => (
          <circle
            key={i}
            cx={point.x}
            cy={point.y}
            r={i === 3 ? 3.5 : 3}
            fill="#0038C1"
            stroke="white"
            strokeWidth={i === 3 ? 2 : 1.5}
          />
        ))}
      </svg>
    </div>
  )
}

// Sparkline (mini trend)
interface SparklineProps {
  className?: string
}

export function Sparkline({ className }: SparklineProps) {
  return (
    <svg viewBox="0 0 160 36" width="100%" height="36" preserveAspectRatio="none" className={className}>
      <defs>
        <linearGradient id="sparkGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0038C1" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#0038C1" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M0,30 C20,26 40,20 60,16 C90,10 120,18 140,10 C150,6 156,8 160,6 L160,36 L0,36Z"
        fill="url(#sparkGradient)"
      />
      <path
        d="M0,30 C20,26 40,20 60,16 C90,10 120,18 140,10 C150,6 156,8 160,6"
        fill="none"
        stroke="#0038C1"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}
