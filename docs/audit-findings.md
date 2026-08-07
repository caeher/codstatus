# Matriz de hallazgos — codstatus

Plantilla de auditoría estructural. Columnas: `id`, `tipo`, `severidad`, `ubicación`, `descripción`, `acción`, `estado`.

## Inventario base

| Área | Cantidad | Fuente |
|------|----------|--------|
| Rutas | 2 (`/`, `/status/[code]`) | `app/` |
| Páginas SSG | 63 (home + 62 códigos) | `generateStaticParams` |
| Códigos HTTP | 62 | `lib/http-status-data.ts` |
| Claves i18n UI | ~80 EN/ES | `lib/i18n.ts` |
| Componentes compartidos | 10 + ui/button | `components/` |
| Sub-componentes inline (detail) | tabs/overview en detail client | `status-detail-client.tsx` |
| Métodos HTTP en ejemplos | 9 verbos (GET, POST, PUT, PATCH, DELETE, PROPFIND, PROPPATCH, COPY, BREW) | `requestExample.method` |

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
| M01 | métodos | P1 | `http-status-data.ts` 207 | Scenario describe DELETE batch; ejemplo usa PROPFIND | Alinear scenario EN/ES a PROPFIND | resuelto |
| M02 | métodos | P1 | `http-status-data.ts` 425 | Scenario dice GET; `requestExample` es POST | Alinear scenario EN/ES a POST | resuelto |
| M03 | métodos | P2 | `constants.ts` / `code-block.tsx` | PROPFIND/PROPPATCH/COPY sin color ni highlight | Ampliar `METHOD_COLORS` y regex | resuelto |
| M04 | métodos | P1 | `fetch-code-example.tsx` | Forzaba Content-Type + Authorization en todos los métodos | Usar solo headers de `requestExample` | resuelto |
| M05 | métodos | P2 | Varios requestExample | Body sin `Content-Type` | Añadir headers coherentes | resuelto |
| M06 | métodos | P1 | `validate-status-data.ts` | Validación no chequeaba métodos ni Allow@405 | Allowlist + reglas + assert en SSG | resuelto |
| M07 | i18n | P2 | ES 307 / 505 | Restos en inglés (`not a GET`, `and`) | Corregir traducciones | resuelto |
| M08 | métodos | P3 | Dataset | HEAD/OPTIONS/TRACE/CONNECT sin ejemplos | Aceptado: fuera de alcance editorial | aceptado |

## Matriz método ↔ código (62/62)

| code | method | Allow | notas |
|------|--------|-------|-------|
| 100 | POST | — | |
| 101 | GET | — | |
| 102 | POST | — | |
| 103 | GET | — | |
| 200 | GET | — | Tip documenta significado por método |
| 201 | POST | — | |
| 202 | POST | — | |
| 203 | GET | — | |
| 204 | DELETE | — | |
| 205 | POST | — | |
| 206 | GET | — | |
| 207 | PROPFIND | — | WebDAV; scenario alineado (M01) |
| 208 | PROPFIND | — | WebDAV |
| 226 | GET | — | |
| 300 | GET | — | |
| 301 | GET | — | |
| 302 | POST | — | |
| 303 | POST | — | Fuerza GET posterior |
| 304 | GET | — | |
| 305 | GET | — | |
| 307 | POST | — | Preserva método |
| 308 | POST | — | Preserva método |
| 400 | POST | — | |
| 401 | GET | — | |
| 402 | GET | — | |
| 403 | GET | — | |
| 404 | GET | — | |
| 405 | DELETE | GET, POST | Allow obligatorio |
| 406 | GET | — | |
| 407 | GET | — | |
| 408 | GET | — | |
| 409 | PUT | — | |
| 410 | GET | — | |
| 411 | POST | — | |
| 412 | PUT | — | |
| 413 | POST | — | |
| 414 | GET | — | |
| 415 | POST | — | |
| 416 | GET | — | |
| 417 | POST | — | |
| 418 | BREW | — | HTCPCP |
| 421 | GET | — | |
| 422 | POST | — | |
| 423 | PUT | — | WebDAV |
| 424 | PROPPATCH | — | WebDAV |
| 425 | POST | — | Scenario alineado (M02) |
| 426 | GET | — | |
| 428 | PUT | — | |
| 429 | GET | — | |
| 431 | GET | — | |
| 451 | GET | — | |
| 500 | GET | — | |
| 501 | PATCH | — | vs 405 documentado en tips |
| 502 | GET | — | |
| 503 | GET | — | |
| 504 | POST | — | |
| 505 | GET | — | |
| 506 | GET | — | |
| 507 | PUT | — | WebDAV |
| 508 | COPY | — | WebDAV |
| 510 | GET | — | |
| 511 | GET | — | |

## Decisiones documentadas

- **Nombres de códigos en ES:** se mantienen en inglés (estándar RFC/IETF).
- **Metadata ES en SSG:** metadata servida en inglés; UI localizada client-side. Routing `/es/` queda fuera de alcance.
- **Placeholders de código:** `api.example.com` es intencional para ejemplos demo.
- **Métodos HTTP:** no hay catálogo aparte; viven en `requestExample.method`. Allowlist en `ALLOWED_HTTP_METHODS` (`lib/constants.ts`).
- **HEAD/OPTIONS/TRACE/CONNECT:** sin ejemplos ilustrativos por ahora (M08 aceptado).

## Criterios de cierre

- [x] `pnpm validate:content` sin errores
- [x] `pnpm build` exitoso sin `ignoreBuildErrors`
- [x] Sitemap con 63 URLs
- [x] Strings de UI 100% en `i18n.ts`
- [x] Terminal chrome en un solo componente
- [x] Matriz 62/62 método↔código revisada
- [x] Allowlist de métodos + `Allow` en 405 en validación
- [x] `assertValidStatusData()` en `generateStaticParams`
- [x] `METHOD_COLORS` cubre todos los métodos del dataset
- [x] Fetch/curl usan headers de `requestExample` (sin inventar Authorization)
