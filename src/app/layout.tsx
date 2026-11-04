import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans, Montserrat } from "next/font/google";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { brand } from "@/lib/brand";
import { getMetadataBase } from "@/lib/utils";
import "./globals.css";

const display = Montserrat({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const body = IBM_Plex_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

export async function generateMetadata(): Promise<Metadata> {
  const metadataBase = await getMetadataBase();
  const ogImage = new URL("/og.png", metadataBase).toString();

  return {
    metadataBase,
    title: {
      default: `${brand.shortName} Technologies — ${brand.tagline}`,
      template: `%s · ${brand.shortName}`,
    },
    description: brand.description,
    applicationName: brand.name,
    authors: [{ name: brand.name }],
    creator: brand.name,
    publisher: brand.name,
    keywords: [
      "OMNQOR",
      "technology",
      "software engineering",
      "innovation ecosystem",
      "developer collaboration",
      "product development",
    ],
    alternates: {
      canonical: "/",
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: metadataBase.origin,
      siteName: brand.name,
      title: `${brand.shortName} — ${brand.tagline}`,
      description: brand.description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: "OMNQOR Technologies — THE CORE OF WHAT'S NEXT.",
          type: "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${brand.shortName} — ${brand.tagline}`,
      description: brand.description,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
    },
    icons: {
      icon: [{ url: "/brand/omnqor-mark.png", type: "image/png" }],
      apple: [{ url: "/brand/omnqor-mark.png" }],
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      {/* suppressHydrationWarning: browser/devtools may inject attrs like __gcrremoteframetoken */}
      <body
        className="flex min-h-full flex-col bg-omnqor-bg text-omnqor-text"
        suppressHydrationWarning
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-sm focus:bg-omnqor-accent focus:px-3 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
