import { splitByQuery } from '@/lib/search'

interface HighlightProps {
  text: string
  query?: string
}

export function Highlight({ text, query = '' }: HighlightProps) {
  return (
    <>
      {splitByQuery(text, query).map((part, i) =>
        part.match ? (
          <mark key={i} className="bg-primary/20 text-primary rounded-sm px-0.5">
            {part.text}
          </mark>
        ) : (
          part.text
        ),
      )}
    </>
  )
}
