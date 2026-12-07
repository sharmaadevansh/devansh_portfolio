import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Kanit } from "next/font/google";
import "./globals.css";
import { MotionShell } from "@/components/providers/MotionShell";
import { SITE_CONFIG } from "@/config/site";

const kanit = Kanit({
  variable: "--font-kanit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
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
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${kanit.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="relative flex min-h-[100svh] flex-col bg-white text-[#1e375a] selection:bg-[#00abe4] selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-md focus:bg-[#1e375a] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>

        <MotionShell>{children}</MotionShell>
      </body>
    </html>
  );
}
