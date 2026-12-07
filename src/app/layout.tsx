import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { MotionShell } from "@/components/providers/MotionShell";
import { SITE_CONFIG } from "@/config/site";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: "variable",
  axes: ["opsz"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: "variable",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: "variable",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.brand.name} — Full-Stack Developer & Systems Engineering`,
    template: `%s | ${SITE_CONFIG.brand.name}`,
  },
  description: SITE_CONFIG.brand.heroSupporting,
  keywords: [
    "Devansh Sharma",
    "Full-Stack Developer",
    "Systems Programming",
    "React.js",
    "Next.js",
    "TypeScript",
    "C++",
    "Windows IPC",
    "DevTrack.AI",
    "Lovely Professional University",
  ],
  authors: [{ name: SITE_CONFIG.brand.name }],
  openGraph: {
    title: `${SITE_CONFIG.brand.name} — ${SITE_CONFIG.brand.heroSubtitle}`,
    description: SITE_CONFIG.brand.heroSupporting,
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.brand.name} — Full-Stack Developer`,
    description: SITE_CONFIG.brand.heroSupporting,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f6f5f0",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="relative min-h-[100svh] flex flex-col bg-[#f6f5f0] text-slate-950 selection:bg-blue-700 selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-full focus:bg-slate-950 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>

        {/* Subtle Architectural Drafting Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 bg-drafting-grid opacity-80"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_15%_12%,rgba(29,78,216,0.06),transparent_42%),radial-gradient(circle_at_85%_18%,rgba(15,23,42,0.045),transparent_38%)]"
        />

        <MotionShell>{children}</MotionShell>
      </body>
    </html>
  );
}
