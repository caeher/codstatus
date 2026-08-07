'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import {
  HTTP_STATUS_CODES,
  STATUS_FAMILIES,
  getFamilyColor,
  getLocalizedStatus,
  getLocalizedFamily,
  type StatusFamily,
} from '@/lib/http-status-data'
import { useTranslation } from '@/lib/i18n'
import { useLanguage } from '@/lib/language-context'
import { useFavorites } from '@/lib/favorites-context'
import { StatusCard } from '@/components/status-card'
import { LanguageSwitcher } from '@/components/language-switcher'
import { FAMILY_ICONS } from '@/lib/constants'
import { Search, Zap, BookOpen, Code2 } from 'lucide-react'

export default function HomePage() {
  const { lang } = useLanguage()
  const t = useTranslation(lang)
  const [activeFamily, setActiveFamily] = useState<StatusFamily | 'all' | 'favorites'>('all')
  const [search, setSearch] = useState('')
  const { isFavorite, favorites } = useFavorites()

  const localizedCodes = useMemo(() => {
    return HTTP_STATUS_CODES.map((c) => getLocalizedStatus(c, lang))
  }, [lang])

  const localizedFamilies = useMemo(() => {
    return STATUS_FAMILIES.map((f) => getLocalizedFamily(f, lang))
  }, [lang])

  const filtered = useMemo(() => {
    let codes = localizedCodes
    if (activeFamily === 'favorites') {
      codes = codes.filter((c) => isFavorite(c.code))
    } else if (activeFamily !== 'all') {
      codes = codes.filter((c) => c.family === activeFamily)
    }
    if (search.trim()) {
      const q = search.toLowerCase()
      codes = codes.filter(
        (c) =>
          String(c.code).includes(q) ||
          c.name.toLowerCase().includes(q) ||
          c.tagline.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q)
      )
    }
    return codes
  }, [localizedCodes, activeFamily, search, isFavorite])

  return (
    <div className="min-h-screen bg-background font-sans">
      {/* Nav */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center">
              <Code2 size={15} className="text-primary" />
            </div>
            <span className="font-semibold text-foreground text-sm tracking-tight">
              {t.brand.namePrefix}<span className="text-primary">{t.brand.nameAccent}</span>
            </span>
          </Link>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Zap size={11} className="text-[#f59e0b]" />
                {t.nav.codes(localizedCodes.length)}
              </span>
              <span className="flex items-center gap-1.5">
                <BookOpen size={11} className="text-primary" />
                {t.nav.families}
              </span>
            </div>
            <LanguageSwitcher />
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full opacity-[0.05] blur-3xl bg-[#5b8dee]" />
          <div className="absolute top-20 right-1/4 w-80 h-80 rounded-full opacity-[0.04] blur-3xl bg-[#22c55e]" />
        </div>

        <div className="max-w-6xl mx-auto px-4 pt-16 pb-12 relative">
          <div className="flex justify-center mb-6">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-xs font-mono text-primary">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              {t.hero.badge}
            </div>
          </div>

          <h1 className="text-center text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground mb-4">
            {t.hero.title1}
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5b8dee] via-[#7c6af7] to-[#22c55e]">
              {t.hero.title2}
            </span>
          </h1>

          <p className="text-center text-muted-foreground max-w-xl mx-auto text-sm sm:text-base leading-relaxed mb-10">
            {t.hero.subtitle}
          </p>

          {/* Family filter bar */}
          <div className="flex flex-wrap justify-center gap-2 mb-4">
            <button
              onClick={() => setActiveFamily('all')}
              aria-pressed={activeFamily === 'all'}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-mono transition-all duration-200 cursor-pointer"
              style={{
                borderColor: activeFamily === 'all' ? '#5b8dee' : '#1e2638',
                background: activeFamily === 'all' ? '#5b8dee12' : 'transparent',
                color: activeFamily === 'all' ? '#5b8dee' : '#5a6a80',
              }}
            >
              {t.filter.all}
            </button>
            <button
              onClick={() => setActiveFamily(activeFamily === 'favorites' ? 'all' : 'favorites')}
              aria-pressed={activeFamily === 'favorites'}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-mono transition-all duration-200 cursor-pointer"
              style={{
                borderColor: activeFamily === 'favorites' ? '#eab308' : '#1e2638',
                background: activeFamily === 'favorites' ? '#eab30812' : 'transparent',
                color: activeFamily === 'favorites' ? '#eab308' : '#5a6a80',
              }}
            >
              <span className="text-[#eab308]">★</span>
              {t.favorites.filterLabel}
              {favorites.length > 0 && (
                <span className="ml-1 px-1.5 py-0.2 text-[10px] font-bold rounded-full bg-[#eab308]/20 text-[#eab308]">
                  {favorites.length}
                </span>
              )}
            </button>
            {localizedFamilies.map((f) => (
              <button
                key={f.id}
                onClick={() => setActiveFamily(activeFamily === f.id ? 'all' : f.id)}
                aria-pressed={activeFamily === f.id}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-mono transition-all duration-200"
                style={{
                  borderColor: activeFamily === f.id ? getFamilyColor(f.id) : '#1e2638',
                  background: activeFamily === f.id ? `${getFamilyColor(f.id)}12` : 'transparent',
                  color: activeFamily === f.id ? getFamilyColor(f.id) : '#5a6a80',
                }}
              >
                <span
                  className="w-4 h-4 rounded flex items-center justify-center text-[9px] font-bold"
                  style={{ background: `${getFamilyColor(f.id)}15`, color: getFamilyColor(f.id) }}
                >
                  {FAMILY_ICONS[f.id]}
                </span>
                {f.id}
                <span className="opacity-60">{f.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Search bar */}
      <div className="max-w-6xl mx-auto px-4 pb-8">
        <div className="relative max-w-md">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder={t.search.placeholder}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-card border border-border rounded-lg pl-9 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-colors"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              aria-label={t.search.clear}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground text-xs"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Grid */}
      <main className="max-w-6xl mx-auto px-4 pb-20">
        {search ? (
          <div>
            <p className="text-sm text-muted-foreground mb-6">
              {t.search.results(filtered.length, search)}
            </p>
            {filtered.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filtered.map((s, i) => (
                  <StatusCard key={s.code} status={s} color={getFamilyColor(s.family)} index={i} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <div className="text-5xl mb-4">🔍</div>
                <p className="text-muted-foreground">{t.search.empty}</p>
              </div>
            )}
          </div>
        ) : activeFamily === 'favorites' ? (
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-lg font-bold"
                style={{ background: '#eab30815', color: '#eab308', border: '1px solid #eab30830' }}
              >
                ★
              </div>
              <div>
                <h2 className="text-lg font-bold text-foreground">
                  {t.favorites.title}
                </h2>
                <p className="text-xs text-muted-foreground">{t.favorites.subtitle}</p>
              </div>
            </div>
            {filtered.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filtered.map((s, i) => (
                  <StatusCard key={s.code} status={s} color={getFamilyColor(s.family)} index={i} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-[#090b10] border border-border/40 rounded-xl">
                <div className="text-5xl mb-4">⭐</div>
                <p className="text-muted-foreground max-w-sm mx-auto text-sm">{t.favorites.empty}</p>
              </div>
            )}
          </div>
        ) : activeFamily !== 'all' ? (
          (() => {
            const fam = localizedFamilies.find((f) => f.id === activeFamily)!
            return (
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-lg font-bold"
                    style={{ background: `${getFamilyColor(fam.id)}15`, color: getFamilyColor(fam.id), border: `1px solid ${getFamilyColor(fam.id)}30` }}
                  >
                    {FAMILY_ICONS[fam.id]}
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-foreground">
                      {fam.id}{' '}
                      <span style={{ color: getFamilyColor(fam.id) }}>{fam.label}</span>
                    </h2>
                    <p className="text-xs text-muted-foreground">{fam.description}</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {filtered.map((s, i) => (
                    <StatusCard key={s.code} status={s} color={getFamilyColor(s.family)} index={i} />
                  ))}
                </div>
              </div>
            )
          })()
        ) : (
          localizedFamilies.map((fam) => {
            const codes = localizedCodes.filter((c) => c.family === fam.id)
            return (
              <section key={fam.id} className="mb-14">
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm"
                    style={{ background: `${getFamilyColor(fam.id)}15`, color: getFamilyColor(fam.id), border: `1px solid ${getFamilyColor(fam.id)}30` }}
                  >
                    {FAMILY_ICONS[fam.id]}
                  </div>
                  <div>
                    <h2 className="font-bold text-foreground text-base">
                      {fam.id}{' '}
                      <span style={{ color: getFamilyColor(fam.id) }}>{fam.label}</span>
                    </h2>
                    <p className="text-xs text-muted-foreground">{fam.description}</p>
                  </div>
                  <div
                    className="ml-auto text-xs font-mono px-2 py-0.5 rounded-full border"
                    style={{ color: getFamilyColor(fam.id), borderColor: `${getFamilyColor(fam.id)}30`, background: `${getFamilyColor(fam.id)}10` }}
                  >
                    {t.grid.codes(codes.length)}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {codes.map((s, i) => (
                    <StatusCard key={s.code} status={s} color={getFamilyColor(s.family)} index={i} />
                  ))}
                </div>

                {fam.id !== '5xx' && (
                  <div className="mt-10 border-b border-border/40" />
                )}
              </section>
            )
          })
        )}
      </main>

      <footer className="border-t border-border py-8">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Code2 size={11} className="text-primary" />
            {t.footer.label}
          </span>
          <span>{t.footer.rfc}</span>
        </div>
      </footer>
    </div>
  )
}
