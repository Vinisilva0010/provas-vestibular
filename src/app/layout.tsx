import { resolveSiteUrl } from "@/lib/site-url";
import type { Metadata, Viewport } from "next";
import { Anton, Lexend } from "next/font/google";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { MotionProvider } from "@/components/motion/motion-provider";
import { siteDescription } from "@/lib/seo";
import { siteName } from "@/lib/site";
import "./globals.css";

const lexend = Lexend({
  subsets: ["latin", "latin-ext"],
  variable: "--font-lexend",
  display: "swap",
});

const anton = Anton({
  weight: "400",
  subsets: ["latin", "latin-ext"],
  variable: "--font-anton",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(resolveSiteUrl(process.env)),
  title: {
    default: siteName,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  applicationName: siteName,
  openGraph: {
    siteName,
    locale: "pt_BR",
    type: "website",
    title: siteName,
    description: siteDescription,
  },
  twitter: { card: "summary_large_image" },
  // Codes from Google Search Console and Bing Webmaster Tools, set in Vercel.
  verification: {
    ...(process.env.PVB_GOOGLE_SITE_VERIFICATION ? { google: process.env.PVB_GOOGLE_SITE_VERIFICATION } : {}),
    ...(process.env.PVB_BING_SITE_VERIFICATION
      ? { other: { "msvalidate.01": process.env.PVB_BING_SITE_VERIFICATION } }
      : {}),
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${lexend.variable} ${anton.variable}`}>
      <body className="flex min-h-dvh flex-col overflow-x-clip antialiased">
        <MotionProvider>
          <SiteHeader />
          <div className="flex-1">{children}</div>
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
