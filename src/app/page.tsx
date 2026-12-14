import type { Metadata } from "next";
import { UpcomingDatesSection } from "@/components/home/upcoming-dates-section";
import { JsonLd } from "@/components/seo/json-ld";
import { openGraph, siteDescription, websiteJsonLd } from "@/lib/seo";
import { siteName } from "@/lib/site";
import { resolveSiteUrl } from "@/lib/site-url";
import { ExamGrid } from "@/components/home/exam-grid";
import { ExamMarquee } from "@/components/home/exam-marquee";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { TrustNote } from "@/components/home/trust-note";

export const metadata: Metadata = {
  title: { absolute: `${siteName}: datas, editais e planos de estudo do Enem e dos vestibulares` },
  description: siteDescription,
  alternates: { canonical: "/" },
  openGraph: openGraph("/", `${siteName}: datas, editais e planos de estudo do Enem e dos vestibulares`, siteDescription),
};

export default function HomePage() {
  return (
    <main>
      <JsonLd data={websiteJsonLd(resolveSiteUrl(process.env))} />
      <Hero />
      <UpcomingDatesSection />
      <ExamMarquee />
      <ExamGrid />
      <HowItWorks />
      <TrustNote />
    </main>
  );
}
