export const siteConfig = {
  name: "MYS Gradient Studio",
  tagline: "A fresh perspective on your brand colours.",
  description:
    "Create expressive gradients, layered colour blends and visual backgrounds with MYS Gradient Studio. Explore, refine and export your next visual direction.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://mysdesigns.co.uk/tools").replace(/\/+$/, ""),
  github: "https://github.com/yousaf-netizen/mys-brand-studio",
  version: "1.0.0",
} as const;
