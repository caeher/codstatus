# Matriz de hallazgos — codstatus

Plantilla de auditoría estructural. Columnas: `id`, `tipo`, `severidad`, `ubicación`, `descripción`, `acción`, `estado`.

## Inventario base

| Área | Cantidad | Fuente |
|------|----------|--------|
| Rutas | 2 (`/`, `/status/[code]`) | `app/` |
| Páginas SSG | 63 (home + 62 códigos) | `generateStaticParams` |
| Códigos HTTP | 62 | `lib/http-status-data.ts` |
| Claves i18n UI | ~80 EN/ES | `lib/i18n.ts` |
| Componentes compartidos | 5 + ui/button | `components/` |
| Sub-componentes inline (detail) | 5 | `status-detail-client.tsx` |

## Hallazgos

| id | tipo | severidad | ubicación | descripción | acción | estado |
|----|------|-----------|-----------|-------------|--------|--------|
| C01 | contenido | P1 | `lib/http-status-data.ts` | Sin validación automática de campos obligatorios | Script `validate:content` | resuelto |
| C02 | i18n | P0 | `status-detail-client.tsx` RelatedCodes | Códigos relacionados sin localizar | Usar `getLocalizedStatus()` | resuelto |
| C03 | i18n | P1 | `request-flow.tsx`, `code-block.tsx` | Strings fuera de `i18n.ts` | Migrar a traducciones centralizadas | resuelto |
| C04 | branding | P1 | `page.tsx` vs `i18n.ts` | Marca inconsistente en nav/footer | Unificar a "HTTP Codes" / "HTTP Códigos" | resuelto |
| C05 | branding | P2 | `package.json` | Nombre `"my-project"` placeholder | Renombrar a `codstatus` | resuelto |
| C06 | SEO | P0 | `app/layout.tsx` | `i18n.meta` no conectado a metadata | Usar `lib/metadata.ts` | resuelto |
| C07 | SEO | P0 | — | Sin sitemap ni robots | `app/sitemap.ts`, `app/robots.ts` | resuelto |
| C08 | SEO | P1 | — | Sin página 404 personalizada | `app/not-found.tsx` | resuelto |
| C09 | SEO | P1 | `generateMetadata` | Sin Open Graph / Twitter | Añadir OG básico | resuelto |
| K01 | componente | P2 | `code-block.tsx` | `CodeBlock` exportado pero no usado | Reutilizar vía `TerminalWindow` | resuelto |
| K02 | componente | P2 | `status-detail-client.tsx` | Monolito ~691 líneas | Extraer sub-componentes | resuelto |
| K03 | componente | P2 | Varios | Terminal chrome duplicado 5+ veces | `components/terminal-window.tsx` | resuelto |
| K04 | componente | P2 | Varios | `METHOD_COLORS` duplicado | `lib/constants.ts` | resuelto |
| K05 | componente | P2 | `status-card.tsx`, `page.tsx` | Iconos de familia duplicados | `FAMILY_ICONS` en constants | resuelto |
| K06 | componente | P2 | Card + detail | Botón favorito duplicado | `components/favorite-button.tsx` | resuelto |
| A01 | a11y | P0 | `StatusCard` | `<button>` dentro de `<Link>` | Separar interacciones | resuelto |
| A02 | a11y | P1 | Detail tabs | Sin roles ARIA tab/tabpanel | Añadir atributos ARIA | resuelto |
| A03 | a11y | P2 | Filtros, idioma, favoritos | Sin `aria-pressed` / `aria-label` | Añadir atributos | resuelto |
| A04 | a11y | P2 | Animaciones | Sin `prefers-reduced-motion` | Respetar preferencia | resuelto |
| Q01 | calidad | P1 | `next.config.mjs` | `ignoreBuildErrors: true` | Quitar y corregir errores TS | resuelto |

## Decisiones documentadas

- **Nombres de códigos en ES:** se mantienen en inglés (estándar RFC/IETF).
- **Metadata ES en SSG:** metadata servida en inglés; UI localizada client-side. Routing `/es/` queda fuera de alcance.
- **Placeholders de código:** `api.example.com` y `YOUR_TOKEN` son intencionales para ejemplos demo.

## Criterios de cierre

- [x] `pnpm validate:content` sin errores
- [x] `pnpm build` exitoso sin `ignoreBuildErrors`
- [x] Sitemap con 63 URLs
- [x] Strings de UI 100% en `i18n.ts`
- [x] Terminal chrome en un solo componente
