import InventoryIQ from "@/content/case-studies/inventory-iq.mdx";
import GrandTour from "@/content/case-studies/grand-tour.mdx";
import Digicorp from "@/content/case-studies/digicorp.mdx";
import Diaz from "@/content/case-studies/diaz-brothers.mdx";
import Matchinmo from "@/content/case-studies/matchinmo.mdx";
import Octopus from "@/content/case-studies/octopus.mdx";
import Tiempo from "@/content/case-studies/tiempo-de-cambio.mdx";
import { experienceDates } from "@/lib/experienceDates";
import { externalLinks } from "@/lib/links";

export const caseStudyContentBySlug = {
  "inventory-iq": InventoryIQ,
  digicorp: Digicorp,
  "diaz-brothers": Diaz,
  matchinmo: Matchinmo,
  octopus: Octopus,
  "tiempo-de-cambio": Tiempo,
  "grand-tour": GrandTour,
};
export type CaseStudySlug = keyof typeof caseStudyContentBySlug;
export type CaseStudyMetadata = {
  slug: CaseStudySlug;
  title: string;
  audienceTier: "primary" | "secondary";
  tags: string[];
  seoKeywords: string[];
  date: string;
  summary: string;
  timeline: string;
  primaryOutcome: string;
  ownershipLabel: string;
  whyItMatters: string;
  image?: string;
  imageAlt?: string;
  link?: { label: string; href: string };
};
export const caseStudies: CaseStudyMetadata[] = [
  {
    slug: "digicorp",
    title: "Digicorp DigiApp & Commerce",
    audienceTier: "primary",
    tags: ["Flutter", "Android", "iOS", "JavaScript", "PHP", "SQL Server"],
    seoKeywords: ["DigiApp", "B2B commerce", "Android"],
    date: "2024-06-01",
    timeline: experienceDates.digicorp.label,
    summary:
      "Customers used to call or email a sales rep to place an order. I built the web storefront and maintained the mobile apps that put ordering in their hands.",
    primaryOutcome: "Replaced manual ordering with a B2B storefront serving 3,000+ daily clients in Bolivia.",
    ownershipLabel: "Mobile releases, web storefront and API integrations",
    whyItMatters: "B2B ordering and mobile commerce",
    image: "/images/digicorp/card.webp",
    link: { label: "DigiApp on Google Play", href: externalLinks.googlePlay.href! },
  },
  {
    slug: "diaz-brothers",
    title: "Diaz Brother's",
    audienceTier: "primary",
    tags: ["Next.js", "TypeScript", "Supabase", "Firestore"],
    seoKeywords: ["Diaz Brother's", "field service software", "Florida"],
    date: "2025-09-01",
    timeline: experienceDates.diaz.label,
    summary:
      "In Southwest Florida, the office had to call technicians to check the schedule. I built a dashboard for dispatch and a service order system for billing.",
    primaryOutcome:
      "All 20 team members used the real-time dashboard and digital forms. Dispatchers could track assignments across six vehicles.",
    ownershipLabel: "Dispatch dashboard, pricing rules and invoicing",
    whyItMatters: "Field service in Florida",
  },
  {
    slug: "matchinmo",
    title: "Matchinmo",
    audienceTier: "primary",
    tags: ["Next.js", "TypeScript", "Supabase", "PostgreSQL"],
    seoKeywords: ["Matchinmo", "property search", "real estate"],
    date: "2026-12-16",
    timeline: experienceDates.matchinmo.label,
    summary:
      "A property can be public while the agent’s notes and client history stay private. I’m building both sides of that workflow for real estate agents in Bolivia.",
    primaryOutcome:
      "Buyers can explore a map and contact an agent without signing up. The agent tools are being prepared for a pilot.",
    ownershipLabel: "Independent project · Product design, frontend, database and access controls",
    whyItMatters: "Real estate · Pilot preparation",
    image: "/images/matchinmo/card.png",
    link: { label: "Explore Matchinmo in Spanish", href: "https://matchinmo.com" },
  },
  {
    slug: "octopus",
    title: "Octopus Payments",
    audienceTier: "primary",
    tags: ["Android", "Flutter", "Firebase", "PHP", "MySQL"],
    seoKeywords: ["service collections", "payments", "credit unions"],
    date: "2024-06-01",
    timeline: experienceDates.vcomm.label,
    summary:
      "A teller needs to hand over a receipt immediately. At closing time, the credit union needs to reconcile the same payment and its commission.",
    primaryOutcome: "Two credit unions handled about 1,000 utility payments a day with automated settlement.",
    ownershipLabel: "Payment APIs, Android printing and settlement at V@COMM",
    whyItMatters: "Payments & reconciliation",
    image: "/images/octopus/card.webp",
  },
  {
    slug: "inventory-iq",
    title: "Inventory IQ",
    audienceTier: "secondary",
    tags: ["SwiftUI", "FastAPI", "PostgreSQL", "Next.js", "dbt", "AWS"],
    seoKeywords: ["RFID reconciliation", "Retail inventory", "Terraform", "Power BI"],
    date: "2026-12-22",
    timeline: "Independent project · December 2026 · Synthetic data",
    summary:
      "A reader picked up 36 signals from nine chairs. I built a system that counts each chair once and tells the store team which one to look for next.",
    primaryOutcome:
      "I tested 2.6 million weekly product records and verified that replaying an RFID session leaves the count unchanged.",
    ownershipLabel: "Scanner simulation, reconciliation API, web dashboard, reporting and AWS pilot",
    whyItMatters: "Independent project · Retail inventory",
    image: "/images/inventory-iq/dashboard.webp",
    imageAlt: "Inventory IQ dashboard showing weekly discrepancies and the search queue for a simulated store",
    link: { label: "Source code on GitHub", href: "https://github.com/carloseav15/retail-inventory-intelligence" },
  },
  {
    slug: "tiempo-de-cambio",
    title: "Tiempo de Cambio",
    audienceTier: "secondary",
    tags: ["PHP", "MySQL", "Android", "iOS", "Google Maps"],
    seoKeywords: ["internal systems", "registration", "geofencing"],
    date: "2019-12-01",
    timeline: experienceDates.tiempoCambio.label,
    summary:
      "Event staff and branch coordinators needed different views of the same registration data. I built tools for both groups.",
    primaryOutcome: "More than 100 users worked with the registration and reporting tools.",
    ownershipLabel: "Database design, mobile clients and dashboards",
    whyItMatters: "Community operations",
  },
  {
    slug: "grand-tour",
    title: "Grand Tour 1-2-3 · Pokémon Fan Project",
    audienceTier: "secondary",
    tags: ["TypeScript", "Canvas", "Playwright"],
    seoKeywords: ["Grand Tour 1-2-3", "Pokémon fan project", "browser game testing"],
    date: "2026-12-17",
    timeline: "Sep 2026 - Present",
    summary:
      "How do you keep one team across Kanto, Hoenn and Johto while each region remembers its own story? I explored that question in a private browser RPG.",
    primaryOutcome:
      "A shared save keeps the team together across regions. Automated browser tests check where the player returns after a reload.",
    ownershipLabel: "Game design, AI-assisted development and playtest review",
    whyItMatters: "Independent project · In development",
    image: "/images/grand-tour/save-model.svg",
    imageAlt:
      "One trainer shares a team and inventory across Kanto, Hoenn and Johto. Each region stores its own location and events.",
    link: { label: "Project overview on GitHub", href: "https://github.com/carloseav15/grand-tour-showcase" },
  },
];
export function isCaseStudySlug(value: string): value is CaseStudySlug {
  return Object.hasOwn(caseStudyContentBySlug, value);
}
export function getCaseStudyBySlug(slug: string) {
  return caseStudies.find((study) => study.slug === slug) ?? null;
}
