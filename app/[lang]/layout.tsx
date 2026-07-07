// The [lang] segment layout is intentionally minimal.
// The root app/layout.tsx handles <html>, <body>, fonts, and metadata
// by reading the lang from params. This nested layout simply passes children through.
export default function LangLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
