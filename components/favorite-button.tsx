'use client'

import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

interface FavoriteButtonProps {
  isFavorite: boolean
  onToggle: () => void
  addLabel: string
  removeLabel: string
  size?: 'sm' | 'md'
  showLabel?: boolean
  className?: string
}

export function FavoriteButton({
  isFavorite,
  onToggle,
  addLabel,
  removeLabel,
  size = 'sm',
  showLabel = false,
  className,
}: FavoriteButtonProps) {
  const iconSize = size === 'md' ? 14 : 13

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        onToggle()
      }}
      className={cn(
        'rounded-lg border transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer',
        size === 'md' ? 'p-2 py-1.5 sm:px-3 sm:py-2 text-xs font-medium' : 'p-1.5',
        className,
      )}
      style={{
        color: isFavorite ? '#eab308' : '#5a6a80',
        borderColor: isFavorite ? '#eab30850' : '#1e2638',
        background: isFavorite ? '#eab30815' : 'transparent',
      }}
      aria-pressed={isFavorite}
      aria-label={isFavorite ? removeLabel : addLabel}
      title={isFavorite ? removeLabel : addLabel}
    >
      <Star
        size={iconSize}
        fill={isFavorite ? '#eab308' : 'none'}
        className="transition-transform duration-200 hover:scale-110"
      />
      {showLabel && (
        <span className="hidden sm:inline">
          {isFavorite ? removeLabel : addLabel}
        </span>
      )}
    </button>
  )
}
