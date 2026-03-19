# Design System & Branding

---

## 1. Paleta OKLCH

### Dark mode (default)

```css
:root {
  --background: var(--color-neutral-950);
  --foreground: var(--color-neutral-100);
  --card: var(--color-neutral-900);
  --accent: var(--color-accent-500);
}

.light {
  --background: var(--color-neutral-50);
  --foreground: var(--color-neutral-900);
  --card: white;
  --accent: var(--color-accent-600);
}
```

---

## 2. Tipografia

| Uso | Font | Fallback | CSS Variable |
|-----|------|----------|-------------|
| UI text | Inter | system-ui, sans-serif | --font-sans |
| Code, metrics | JetBrains Mono | ui-monospace, monospace | --font-mono |

---

## 3. Spacing

Base unit: 4px (0.25rem)

```
4px   (1)   - inline spacing
8px   (2)   - tight gaps
12px  (3)   - element spacing
16px  (4)   - section padding (mobile)
24px  (6)   - card padding
32px  (8)   - section gaps
48px  (12)  - section padding (desktop)
64px  (16)  - page margins
```

---

## 4. Principios

1. **Content-first:** El contenido tecnico es el protagonista
2. **Consistencia:** Misma paleta en site, repos, OG images, social
3. **Legibilidad:** Contraste alto, line-height generoso
4. **Minimalismo:** Bordes sutiles, sin gradientes agresivos
5. **Code-friendly:** Syntax highlighting que respete la paleta
