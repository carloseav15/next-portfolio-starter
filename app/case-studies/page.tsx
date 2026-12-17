import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { WorkGrid } from "@/components/case-studies/WorkGrid";
import { caseStudies } from "@/lib/caseStudies";
import { buildPageMetadata, createAbsoluteUrl } from "@/lib/site";
const canonicalUrl = createAbsoluteUrl("/case-studies");
const caseStudiesDescription =
  "Case studies from Carlos Arancibia covering shipped mobile apps, payment workflows, and internal systems built for real teams across LATAM and the U.S.";

export const metadata: Metadata = buildPageMetadata({
  title: "Case Studies | Apps, Payments & Internal Tools | Carlos Arancibia",
  description: caseStudiesDescription,
  pathname: "/case-studies",
  ogAlt: "Case studies overview",
  keywords: [
    "Carlos Arancibia case studies",
    "mobile apps and payments",
    "internal systems case studies",
    "product engineering portfolio",
  ],
});

const collectionPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Case Studies | Apps, Payments & Internal Tools | Carlos Arancibia",
  description: caseStudiesDescription,
  url: canonicalUrl,
  inLanguage: "en-US",
};

const itemListJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListOrder: "https://schema.org/ItemListOrderAscending",
  numberOfItems: caseStudies.length,
  itemListElement: caseStudies.map((caseStudy, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: caseStudy.title,
    url: createAbsoluteUrl(`/case-studies/${caseStudy.slug}`),
  })),
};

export default function CaseStudiesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionPageJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }} />
      <Section
        titleAs="h1"
        title="Case studies"
        density="compact"
        description="From placing a wholesale order to closing a teller’s day, these are the workflows I’ve built for teams in the U.S. and Latin America."
      >
        <WorkGrid />
      </Section>
      <Section title="Additional product work" density="compact">
        <WorkGrid tier="secondary" />
      </Section>
    </>
  );
}
