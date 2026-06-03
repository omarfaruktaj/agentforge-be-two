/**
 * Centralized application configuration
 * This is the single source of truth for all non-sensitive app settings
 */

export const siteConfig = {
  // App metadata (customize for your project)
  name: "MyApp",
  description: "A modern application built with Next.js 16",
  url: "https://myapp.dev",
  ogImage: "https://myapp.dev/og.png",
  locale: "en-US",

  // Theme
  themeColor: "#09090b",
  themeColorDark: "#18181b",

  // Social links (optional, remove if not needed)
  links: {
    github: "https://github.com/yourusername/myapp",
    discord: "https://discord.gg/yourserver",
    twitter: "https://twitter.com/yourhandle",
    documentation: "https://docs.myapp.dev",
  },

  // Navigation (customize based on your app)
  navigation: {
    main: [
      { title: "Dashboard", href: "/dashboard", icon: "LayoutDashboard" },
      { title: "Settings", href: "/settings", icon: "Settings" },
    ],
    footer: [
      { title: "Documentation", href: "https://docs.myapp.dev" },
      { title: "GitHub", href: "https://github.com/yourusername/myapp" },
    ],
  },

  // Auth configuration
  auth: {
    redirectAfterSignIn: "/dashboard",
    redirectAfterSignOut: "/",
  },

  // API configuration
  api: {
    pagination: {
      defaultPageSize: 10,
      maxPageSize: 100,
    },
    rateLimiting: {
      maxPublic: 100,
      maxAuthenticated: 300,
      maxLogin: 5,
    },
  },
} as const;

export type SiteConfig = typeof siteConfig;
