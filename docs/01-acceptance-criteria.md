# Criterios de Aceptacion - Portfolio Template

---

## Workstream A: Micro-Repos

### A1: Estructura de cada repo
- [ ] README.md con secciones: El Problema, La Solucion, Uso Rapido, Estructura, Contexto, Licencia
- [ ] LICENSE MIT presente
- [ ] .gitignore apropiado al stack
- [ ] Carpeta src/ con codigo standalone funcional
- [ ] Carpeta examples/ con al menos 1 ejemplo de uso

### A2: Seguridad pre-publicacion
- [ ] Pasa checklist de `02-security-publication-checklist.md`
- [ ] Zero secrets, IPs internas, hostnames, API keys, paths privados
- [ ] gitleaks no reporta findings

### A3: Calidad de contenido
- [ ] Pattern extraido de produccion real (no ejemplo academico)
- [ ] Valor standalone: funciona sin conocer el proyecto fuente
- [ ] Documentado el "por que" ademas del "como"

---

## Workstream B: Portfolio Site

### B1: Performance
- [ ] Lighthouse Performance score >= 90 en mobile
- [ ] Core Web Vitals verdes (LCP < 2.5s, FID < 100ms, CLS < 0.1)

### B2: Contenido
- [ ] Bio en landing page
- [ ] Project cards auto-generadas desde MDX (no hardcoded en JSX)
- [ ] Seccion TIL con index filtrable por categoria

### B3: SEO y Social
- [ ] Meta tags completos (title, description, og:image)
- [ ] OG images dinamicas por pagina
- [ ] sitemap.xml generado automaticamente
- [ ] robots.txt configurado

### B4: UI/UX
- [ ] Dark mode por defecto, toggle a light mode
- [ ] Responsive mobile-first (funcional en 320px+)
- [ ] shadcn/ui components
- [ ] Tipografia consistente

### B5: Deploy
- [ ] Deploy exitoso en Vercel
- [ ] ISR configurado para GitHub stars (revalidation cada 1h)

---

## Workstream C: Content Pipeline

### C1: TIL
- [ ] 10+ entradas antes del primer post social
- [ ] Template consistente para cada entrada

### C2: Templates reutilizables
- [ ] Template de post para X (< 280 chars + link)
- [ ] Template de post para LinkedIn
- [ ] Template de TIL entry
- [ ] Template de README para micro-repo

### C3: Seguridad
- [ ] Checklist de seguridad ejecutado antes de cada publicacion
- [ ] Script sanitize_check.py funcional
