# CLAUDE.md - Portfolio Organico Template

## Descripcion

Template para crear un portfolio tecnico con workflow completo de Claude Code:
- **Portfolio site** (Next.js 16) deployable en Vercel
- **Tools** (Python 3.12) para creacion y sanitizacion de contenido
- **Templates** (Markdown) para micro-repos, TILs y posts sociales

## Stack

### Portfolio Site (site/)
- Next.js 16 + App Router + Turbopack
- React 19 + TypeScript strict
- Tailwind CSS v4 + shadcn/ui
- Content: MDX/YAML (no CMS, no DB)
- Deploy: Vercel
- Package manager: pnpm (NUNCA npm)

### Tools (tools/)
- Python 3.12
- httpx, rich, python-dotenv, python-slugify
- Scripts CLI (sin emojis por compatibilidad PowerShell)

## Estructura

```
portfolio-organico-template/
  site/          # Next.js portfolio
  tools/         # Python content tools
  templates/     # Templates para micro-repos, TILs, posts
  docs/          # Documentacion
  .claude/       # Commands para Claude Code
```

## Reglas

### Generales
- Commits: `tipo(scope): descripcion`
- Variables sensibles SOLO en .env (NUNCA en codigo)
- Personalizar `site/lib/config.ts` con tus datos

### Node.js
- SIEMPRE usar pnpm (NUNCA npm): pnpm install, pnpm add, pnpm dlx, pnpm run
- Server Components por defecto, 'use client' solo cuando necesario
- TypeScript strict mode

### Python
- SIN emojis en scripts (compatibilidad PowerShell)
- Forward slashes en paths cuando sea posible
- Usar venv para aislamiento

### SEGURIDAD
- ANTES de push a repo publico: ejecutar sanitize_check.py + gitleaks
- NUNCA incluir: IPs internas, hostnames de servers, API keys, paths privados
- Referencia: docs/02-security-publication-checklist.md

## Personalizacion

1. Editar `site/lib/config.ts` con tus datos (nombre, URLs, redes sociales)
2. Reemplazar contenido en `site/content/projects/` y `site/content/til/`
3. Personalizar `site/app/about/page.tsx` con tu bio
4. Deploy a Vercel

## Primera vez?

1. Lee este archivo completo
2. Lee docs/GETTING-STARTED.md
3. Edita `site/lib/config.ts`
4. `cd site && pnpm install && pnpm dev`
