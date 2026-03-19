# Portfolio Site Architecture

---

## 1. Stack

| Componente | Tecnologia | Version |
|-----------|-----------|---------|
| Framework | Next.js | 16+ |
| Router | App Router | - |
| Bundler | Turbopack | default |
| UI | React | 19+ |
| Language | TypeScript | strict |
| Styling | Tailwind CSS | v4 |
| Components | shadcn/ui | latest |
| Font UI | Inter | variable |
| Font Code | JetBrains Mono | variable |
| Deploy | Vercel | - |
| Package Manager | pnpm | - |

---

## 2. Paginas

```
app/
  page.tsx                    # Landing: bio, repos featured, TILs recientes
  projects/
    page.tsx                  # Grid de proyectos, filtrable
    [slug]/
      page.tsx                # Detalle de proyecto (MDX)
  til/
    page.tsx                  # Index de TILs, filtrable por categoria
    [slug]/
      page.tsx                # TIL entry individual
  about/
    page.tsx                  # Bio extendida
  contact/
    page.tsx                  # Links de contacto
  layout.tsx                  # Root layout (fonts, metadata, ThemeProvider)
  globals.css                 # Tailwind imports + theme block
  not-found.tsx               # 404 custom
```

---

## 3. Data Layer

### Content como archivos (no CMS, no DB)

Formato de proyecto (frontmatter):

```yaml
---
title: My Project
slug: my-project
description: Project description
stack: [python, fastapi]
github: https://github.com/user/repo
category: ai
featured: true
date: 2026-01-15
---
```

### GitHub Stars via Server Components

ISR con revalidation cada 1h via `lib/github.ts`.

---

## 4. SEO

- Metadata API para meta tags
- OG Images dinamicas via Satori
- sitemap.ts auto-generado
- robots.txt

---

## 5. Performance Targets

- Lighthouse Performance: >= 90
- LCP: < 2.5s
- FID: < 100ms
- CLS: < 0.1
