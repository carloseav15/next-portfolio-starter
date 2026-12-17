import type { Metadata } from "next";
import localFont from "next/font/local";
import { AnalyticsScript } from "@/components/analytics/AnalyticsScript";
import { DevelopmentBanner } from "@/components/layout/DevelopmentBanner";
import { Footer } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/Nav";
import { createAbsoluteUrl, siteConfig } from "@/lib/site";
import { LEGACY_THEME_STORAGE_KEY, THEME_PREFERENCE_STORAGE_KEY } from "@/lib/theme";
import "./globals.css";

const inter = localFont({
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--font-sans",
  weight: "100 900",
  display: "swap",
});

const outfit = localFont({
  src: "../node_modules/@fontsource-variable/outfit/files/outfit-latin-wght-normal.woff2",
  variable: "--font-outfit",
  weight: "100 900",
  display: "swap",
});

const jetBrainsMono = localFont({
  src: "../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2",
  variable: "--font-jetbrains-mono",
  weight: "100 800",
  display: "swap",
});

const defaultOgImage = createAbsoluteUrl("/images/og.webp");

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.defaultTitle,
    template: `%s | ${siteConfig.personName}`,
  },
  description: siteConfig.description,
  keywords: [
    "Carlos Arancibia",
    "Full-Stack Software Engineer",
    "Mobile Software Engineer",
    "Software Engineer Portfolio",
  ],
  openGraph: {
    type: "website",
    url: createAbsoluteUrl("/"),
    title: siteConfig.defaultTitle,
    description: siteConfig.description,
    siteName: siteConfig.personName,
    images: [{ url: defaultOgImage, alt: "Carlos Arancibia portfolio preview" }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.defaultTitle,
    description: siteConfig.description,
    images: [defaultOgImage],
  },
};

const themeScript = `(() => {
  try {
    const preferenceKey = "${THEME_PREFERENCE_STORAGE_KEY}";
    const legacyKey = "${LEGACY_THEME_STORAGE_KEY}";
    const root = document.documentElement;

    const isResolvedTheme = (value) => value === "light" || value === "dark";
    const isThemePreference = (value) => value === "system" || isResolvedTheme(value);

    let storedPreference = localStorage.getItem(preferenceKey);

    if (!isThemePreference(storedPreference)) {
      const legacyTheme = localStorage.getItem(legacyKey);
      storedPreference = isResolvedTheme(legacyTheme) ? legacyTheme : "system";
      localStorage.setItem(preferenceKey, storedPreference);
    }

    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const resolvedTheme =
      storedPreference === "system"
        ? prefersDark
          ? "dark"
          : "light"
        : storedPreference;

    root.classList.toggle("dark", resolvedTheme === "dark");
    root.dataset.theme = resolvedTheme;
    root.dataset.themePreference = storedPreference;
    root.style.colorScheme = resolvedTheme;
    window.setTimeout(() => root.classList.add("theme-ready"), 0);
  } catch {
    // Ignore storage access failures.
  }
})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${inter.variable} ${outfit.variable} ${jetBrainsMono.variable} min-h-full antialiased`}>
        <a href="#content" className="skip-link">
          Skip to content
        </a>
        <div id="site-top" className="relative flex min-h-screen flex-col">
          <Nav />
          <DevelopmentBanner />
          <main id="content" className="grow">
            {children}
          </main>
          <Footer />
        </div>
        <AnalyticsScript />
      </body>
    </html>
  );
}
