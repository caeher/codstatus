import type { ReactNode } from 'react'
import { alpha, cn } from '@/lib/utils'

interface TerminalWindowProps {
  title?: string
  badge?: string
  badgeColor?: string
  headerBg?: string
  borderColor?: string
  actions?: ReactNode
  children: ReactNode
  className?: string
}

export function TerminalWindow({
  title,
  badge,
  badgeColor,
  headerBg = 'var(--card)',
  borderColor,
  actions,
  children,
  className,
}: TerminalWindowProps) {
  return (
    <div
      className={cn('terminal rounded-xl border border-border bg-background text-foreground overflow-hidden', className)}
      style={borderColor ? { borderColor } : undefined}
    >
      <div
        className="flex items-center justify-between px-4 py-2 border-b border-border"
        style={{ background: headerBg }}
      >
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex gap-1.5 flex-shrink-0" aria-hidden="true">
            <div className="w-3 h-3 rounded-full bg-status-5xx/60" />
            <div className="w-3 h-3 rounded-full bg-status-3xx/60" />
            <div className="w-3 h-3 rounded-full bg-status-2xx/60" />
          </div>
          {title && (
            <span className="text-xs text-muted-foreground font-mono ml-2 truncate">
              {title}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          {badge && (
            <span
              className="text-[10px] font-mono px-1.5 py-0.5 rounded border"
              style={
                badgeColor
                  ? {
                      color: badgeColor,
                      borderColor: alpha(badgeColor, 25),
                      background: alpha(badgeColor, 6),
                    }
                  : { color: 'var(--muted-foreground)', borderColor: 'var(--border)' }
              }
            >
              {badge}
            </span>
          )}
          {actions}
        </div>
      </div>
      {children}
    </div>
  )
}
