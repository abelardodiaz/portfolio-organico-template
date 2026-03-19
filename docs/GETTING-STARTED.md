# Getting Started

Guia paso a paso para personalizar y deployar tu portfolio.

---

## 1. Requisitos

- Node.js 20+
- pnpm (`npm install -g pnpm`)
- Python 3.12+ (para tools)
- Git

## 2. Clonar y configurar

```bash
git clone https://github.com/your-username/portfolio-organico-template.git my-portfolio
cd my-portfolio
```

## 3. Personalizar config.ts

Edita `site/lib/config.ts` con tus datos:

```typescript
export const siteConfig = {
  name: "Tu Nombre",
  title: "Tu Nombre - Developer Portfolio",
  description: "Tu descripcion",
  url: "https://tu-dominio.dev",
  github: "https://github.com/tu-usuario",
  twitter: "https://x.com/tu-usuario",
  email: "tu@email.com",
  domain: "tu-dominio.dev",
  // ... personaliza hero, stats, OG text
};
```

## 4. Instalar dependencias y correr

```bash
cd site
pnpm install
pnpm dev
```

Visita http://localhost:3000

## 5. Agregar contenido

### Proyectos

Crea archivos `.mdx` en `site/content/projects/`:

```yaml
---
title: "Mi Proyecto"
slug: mi-proyecto
description: "Descripcion corta"
stack: [python, fastapi]
github: https://github.com/tu-usuario/mi-proyecto
category: ai
featured: true
date: 2026-01-15
---

Contenido en Markdown aqui...
```

### TILs

Crea archivos `.mdx` en `site/content/til/` o usa el script:

```bash
python tools/til_entry.py --title "Mi leccion" --category python --stack python,fastapi
```

## 6. Personalizar About

Edita `site/app/about/page.tsx` con tu bio (busca los comentarios `TODO`).

## 7. Deploy a Vercel

1. Push tu repo a GitHub
2. Importa el proyecto en [vercel.com/new](https://vercel.com/new)
3. Configura:
   - **Root Directory:** `site`
   - **Framework Preset:** Next.js
   - **Build Command:** `pnpm build`
4. Agrega variables de entorno (opcional):
   - `NEXT_PUBLIC_SITE_URL` = tu dominio
   - `NEXT_PUBLIC_GA_ID` = tu Google Analytics ID
   - `GITHUB_TOKEN` = para evitar rate limits de GitHub API
5. Deploy

## 8. Herramientas Python (opcional)

```bash
cd tools
python -m venv .venv
source .venv/bin/activate  # Linux/Mac
# .venv\Scripts\activate   # Windows
pip install -r requirements.txt
```

### Scripts disponibles

| Script | Descripcion |
|--------|-------------|
| `sanitize_check.py` | Escanea directorio buscando datos sensibles |
| `til_entry.py` | Crea nueva entrada TIL con frontmatter |
| `repo_scaffold.py` | Crea estructura de micro-repo |
| `social_post.py` | Genera drafts para X y LinkedIn |
| `extract_pattern.py` | Extrae patterns de knowledge base (requiere API) |

## 9. Claude Code workflow

Este template incluye configuracion para Claude Code:

- `CLAUDE.md` - Instrucciones del proyecto
- `.claude/commands/check-security.md` - Comando para security scan
- `.claude/commands/new-til.md` - Comando para crear TILs

Usa `/check-security` y `/new-til` en Claude Code.

## 10. Temas

El portfolio incluye un sistema dual de temas:

- **Editorial** - Serif, tonos warm orange (Inter + JetBrains Mono)
- **Terminal** - Monospace, tonos green (Space Grotesk + IBM Plex Mono)

Cada tema tiene modo claro y oscuro. Personaliza los colores en `site/app/globals.css`.
