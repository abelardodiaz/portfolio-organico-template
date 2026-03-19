# Portfolio Organico Template

Un template open-source para crear tu portfolio tecnico con Next.js 16, sistema dual de temas, herramientas de contenido en Python, y workflow integrado con Claude Code.

## Features

- **Dual Theme System** - Editorial (serif, warm orange) + Terminal (monospace, green), cada uno con modo claro/oscuro
- **Next.js 16** - App Router, React 19, TypeScript strict, Tailwind CSS v4, shadcn/ui
- **Content-driven** - Proyectos y TILs como archivos MDX (no CMS, no DB)
- **SEO completo** - OG images dinamicas, sitemap, robots.txt, meta tags
- **Claude Code workflow** - CLAUDE.md, commands, security checks integrados
- **Python tools** - Scripts CLI para crear TILs, scaffolding de repos, posts sociales, security scanning
- **Security-first** - sanitize_check.py para escanear datos sensibles antes de publicar
- **Un archivo de config** - Edita `site/lib/config.ts` y todo cambia (header, footer, OG, contacto, etc.)

## Quick Start

```bash
# 1. Clonar
git clone https://github.com/your-username/portfolio-organico-template.git my-portfolio
cd my-portfolio

# 2. Personalizar
#    Edita site/lib/config.ts con tu nombre, URLs, redes sociales

# 3. Instalar y correr
cd site
pnpm install
pnpm dev
```

Visita http://localhost:3000

## Personalizacion

### 1. Config centralizado

Edita **un solo archivo** - `site/lib/config.ts`:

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
  // ... hero text, stats, OG text
};
```

### 2. Contenido

- **Proyectos:** Crea archivos `.mdx` en `site/content/projects/`
- **TILs:** Crea archivos `.mdx` en `site/content/til/` o usa `python tools/til_entry.py`

### 3. Bio

Edita `site/app/about/page.tsx` (busca los comentarios `TODO`).

### 4. Temas

Personaliza colores en `site/app/globals.css` (secciones Editorial y Terminal).

## Estructura

```
portfolio-organico-template/
  site/                        # Next.js 16 portfolio
    lib/config.ts              # <-- Configuracion centralizada
    app/                       # Pages (App Router)
    components/                # UI components (shadcn/ui)
    content/                   # MDX content (projects, TILs)
    public/                    # Static assets
  tools/                       # Python CLI tools
    sanitize_check.py          # Security scanner
    til_entry.py               # TIL creator
    repo_scaffold.py           # Micro-repo scaffolder
    social_post.py             # Social media drafts
    extract_pattern.py         # KB pattern extractor
  templates/                   # Markdown templates
    micro-repo/                # Repo README, LICENSE, .gitignore
    social/                    # X and LinkedIn post templates
    til/                       # TIL entry template
  docs/                        # Documentation
  .claude/                     # Claude Code workflow
    commands/                  # Claude Code slash commands
  CLAUDE.md                    # Claude Code project instructions
```

## Claude Code Workflow

Este template incluye configuracion para [Claude Code](https://claude.com/claude-code):

- **CLAUDE.md** - Instrucciones del proyecto (reglas, stack, seguridad)
- **`.claude/commands/check-security`** - Escanea datos sensibles
- **`.claude/commands/new-til`** - Crea nueva entrada TIL

## Deploy a Vercel

1. Push a GitHub
2. Importa en [vercel.com/new](https://vercel.com/new)
3. Configura root directory: `site`
4. Agrega variables de entorno (opcionales):
   - `NEXT_PUBLIC_SITE_URL` - Tu dominio
   - `NEXT_PUBLIC_GA_ID` - Google Analytics
   - `GITHUB_TOKEN` - Para GitHub API stars

## Stack

| Componente | Tecnologia |
|-----------|-----------|
| Framework | Next.js 16 + App Router |
| UI | React 19, shadcn/ui, Tailwind CSS v4 |
| Language | TypeScript (strict) |
| Content | MDX + gray-matter |
| Fonts | Inter, JetBrains Mono, Space Grotesk, IBM Plex Mono |
| Tools | Python 3.12 |
| Deploy | Vercel |

## License

MIT - Ver [LICENSE](./LICENSE)
