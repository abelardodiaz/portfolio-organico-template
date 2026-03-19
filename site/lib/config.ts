export const siteConfig = {
  // ── Personal Info ──
  name: "Your Name",
  title: "Your Name - Developer Portfolio",
  description: "Your portfolio description. Customize this in site/lib/config.ts",
  locale: "es_MX",

  // ── URLs ──
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",

  // ── Social Links ──
  github: "https://github.com/your-username",
  twitter: "https://x.com/your-username",
  email: "you@example.com",

  // ── Branding ──
  // Domain displayed in header and OG images
  domain: "yoursite.dev",

  // ── Hero Section ──
  hero: {
    headline: [
      "Multi-IA gateways,",
      "construyo agentes que no duermen,",
      "y zero downtime.",
    ],
    subtitle:
      "Escribo software que toma decisiones por si solo. Ayudo a que los agentes autonomos de IA hagan que tu trabajo sea facil.",
    labels: ["Full-Stack + AI Agents", "sistemas autonomos en produccion"],
    stats: [
      { value: "14", label: "Patterns" },
      { value: "7+", label: "AI Providers" },
      { value: "24/7", label: "Uptime" },
    ],
  },

  // ── OG Images ──
  og: {
    tagline: "Full-Stack Developer & AI Agent Architect",
    accent: "Patterns de produccion real",
  },
};
