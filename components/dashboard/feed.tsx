import { cn } from "@/lib/utils"

// Activity Feed Row
interface FeedItem {
  id: string
  title: string
  subtitle: string
  time: string
  color: string
}

interface ActivityFeedProps {
  items: FeedItem[]
  className?: string
}

export function ActivityFeed({ items, className }: ActivityFeedProps) {
  return (
    <div className={cn("flex flex-col", className)}>
      {items.map((item) => (
        <div
          key={item.id}
          className="flex items-start gap-2.5 px-4 py-2.5 border-b border-border-secondary last:border-b-0 transition-colors cursor-pointer hover:bg-secondary"
        >
          <div className="flex flex-col items-center pt-0.5">
            <div
              className="size-[7px] rounded-full flex-shrink-0"
              style={{ background: item.color }}
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[12.5px] font-medium text-foreground truncate">
              {item.title}
            </div>
            <div className="text-[11.5px] text-muted-foreground mt-0.5 truncate">
              {item.subtitle}
            </div>
          </div>
          <div className="font-mono text-[11px] text-muted-foreground/70 flex-shrink-0">
            {item.time}
          </div>
        </div>
      ))}
    </div>
  )
}

// Timeline Feed (with connecting line)
interface TimelineItem {
  id: string
  title: string
  subtitle: string
  time: string
  color: string
}

interface TimelineFeedProps {
  items: TimelineItem[]
  className?: string
}

export function TimelineFeed({ items, className }: TimelineFeedProps) {
  return (
    <div className={cn("flex flex-col py-2.5", className)}>
      {items.map((item, index) => (
        <div key={item.id} className="flex gap-3 px-4 py-2.5 relative">
          {/* Connecting line */}
          {index < items.length - 1 && (
            <div
              className="absolute left-[27px] top-8 w-px bg-border"
              style={{ height: "calc(100% - 10px)" }}
            />
          )}
          <div
            className="size-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 border-2 border-card shadow-sm"
            style={{ background: item.color, boxShadow: `0 0 0 1px var(--border)` }}
          />
          <div className="flex-1 min-w-0">
            <div className="text-[12.5px] font-medium text-foreground">
              {item.title}
            </div>
            <div className="text-[11.5px] text-muted-foreground mt-0.5">
              {item.subtitle}
            </div>
          </div>
          <div className="font-mono text-[11px] text-muted-foreground/70 flex-shrink-0 mt-0.5">
            {item.time}
          </div>
        </div>
      ))}
    </div>
  )
}
