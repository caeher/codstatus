import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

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
  headerBg = '#0f1218',
  borderColor,
  actions,
  children,
  className,
}: TerminalWindowProps) {
  return (
    <div
      className={cn('rounded-xl border border-border overflow-hidden', className)}
      style={borderColor ? { borderColor } : undefined}
    >
      <div
        className="flex items-center justify-between px-4 py-2 border-b border-border"
        style={{ background: headerBg }}
      >
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex gap-1.5 flex-shrink-0" aria-hidden="true">
            <div className="w-3 h-3 rounded-full bg-[#ef4444]/60" />
            <div className="w-3 h-3 rounded-full bg-[#f59e0b]/60" />
            <div className="w-3 h-3 rounded-full bg-[#22c55e]/60" />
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
                      borderColor: `${badgeColor}40`,
                      background: `${badgeColor}10`,
                    }
                  : { color: '#5a6a80', borderColor: '#1e2638' }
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
