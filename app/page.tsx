import { Download, Quote } from "lucide-react";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { getCaseStudyBySlug } from "@/lib/caseStudies";
import { ProjectVisual, WorkGrid } from "@/components/case-studies/WorkGrid";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Section } from "@/components/ui/Section";
import { ContactForm } from "@/components/ui/ContactForm";
import { externalLinks } from "@/lib/links";
import {
  profileIdentity,
  profileMetrics,
  recommendations,
  recruiterQuickFacts,
  resumePdf,
  workAuthorization,
} from "@/lib/profile";
import { buildPageMetadata, createAbsoluteUrl, siteConfig } from "@/lib/site";
import { textLinkClasses } from "@/components/ui/Link";

const canonicalUrl = createAbsoluteUrl("/");
const homeSeoDescription =
  "Portfolio of Carlos Arancibia, a full-stack and mobile software engineer with 8+ years shipping production apps, payment platforms, and internal tools across LATAM and the U.S. Based in Naples, FL.";

export const metadata: Metadata = buildPageMetadata({
  title: siteConfig.defaultTitle,
  description: homeSeoDescription,
  pathname: "/",
  ogAlt: "Carlos Arancibia portfolio preview",
  keywords: [
    "Carlos Arancibia",
    "full-stack and mobile software engineer",
    "React Next.js portfolio",
    "payment workflows",
    "internal tools",
  ],
});

const recommendation = recommendations[0];

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profileIdentity.fullName,
  jobTitle: profileIdentity.roleLabel,
  description: profileIdentity.summary,
  email: profileIdentity.email,
  url: canonicalUrl,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Naples",
    addressRegion: "FL",
    addressCountry: "US",
  },
  sameAs: [externalLinks.linkedin.href, externalLinks.github.href, externalLinks.website.href].filter(Boolean),
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteConfig.personName,
  url: canonicalUrl,
  description: homeSeoDescription,
  inLanguage: "en-US",
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />

      <Container className="grid items-center gap-9 py-12 sm:py-16 lg:grid-cols-[1.25fr_1fr] lg:gap-16 lg:py-20">
        <div className="space-y-5">
          <p className="editorial-kicker">
            {profileIdentity.fullName} · {profileIdentity.location}
          </p>
          <h1 className="display-heading text-4xl leading-[1.06] sm:text-6xl">
            {profileIdentity.roleLabel}
            <span className="mt-2 block text-2xl font-medium text-[var(--color-link)] sm:text-3xl">
              {profileIdentity.headline}
            </span>
          </h1>
          <p className="max-w-[55ch] text-base leading-relaxed text-[var(--color-text-soft)] sm:text-lg">
            {profileIdentity.summary}
          </p>
          <div className="flex flex-wrap gap-2">
            {profileIdentity.coreStack.map((item) => (
              <Badge key={item}>{item}</Badge>
            ))}
          </div>
          <p className="text-sm text-[var(--color-text-soft)]">{workAuthorization}</p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={resumePdf} download prefetch={false}>
              <Download size={17} aria-hidden />
              Download Resume (PDF)
            </ButtonLink>
            <ButtonLink href="/case-studies" variant="secondary">
              View Case Studies
            </ButtonLink>
            <ButtonLink variant="ghost" href="#contact-section">
              Contact
            </ButtonLink>
          </div>
        </div>
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-border)]">
          {profileMetrics.map((m) => (
            <div key={m.label} className="flex flex-col bg-[var(--color-surface-2)] px-3 py-6 sm:px-6 sm:py-9">
              <dt className="mt-2 text-sm font-semibold">{m.label}</dt>
              <dd className="display-heading order-first text-2xl text-[var(--color-link)] sm:text-4xl">{m.value}</dd>
              <dd className="mt-1 text-xs text-[var(--color-text-muted)]">{m.context}</dd>
            </div>
          ))}
        </dl>
      </Container>
      <Section eyebrow="Selected work" title="Software for daily operations" density="compact" tone="muted">
        <WorkGrid />
        <article className="mt-8 grid items-center overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-1)] md:grid-cols-2">
          <ProjectVisual study={getCaseStudyBySlug("inventory-iq")!} />
          <div className="space-y-3 p-6">
            <p className="editorial-kicker">Independent project · Retail inventory</p>
            <h3 className="display-heading text-2xl">Inventory IQ</h3>
            <p className="text-[var(--color-text-soft)]">
              Follow 36 RFID reads from a simulated scanner to a search for one missing chair.
            </p>
            <ButtonLink href="/case-studies/inventory-iq" variant="secondary">
              Explore Inventory IQ
            </ButtonLink>
          </div>
        </article>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-1)] p-6">
          <div>
            <p className="editorial-kicker">Independent project · Browser RPG</p>
            <h3 className="display-heading mt-2 text-2xl">Grand Tour 1-2-3 · Pokémon Fan Project</h3>
            <p className="mt-2 text-[var(--color-text-soft)]">
              How one team travels between three regions without losing progress.
            </p>
          </div>
          <ButtonLink href="/case-studies/grand-tour" variant="secondary">
            Read the engineering case study
          </ButtonLink>
        </div>
      </Section>
      {recommendation ? (
        <Section eyebrow="Recommendation" title="Working with Digicorp" density="compact">
          <Card variant="flat" className="space-y-4 motion-fade-in">
            <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.08em] text-[var(--color-text-muted)]">
              <Quote aria-hidden="true" className="h-4 w-4" />
              From the CEO
            </p>
            <blockquote className="text-lg font-semibold leading-relaxed text-[var(--color-text)] sm:text-xl">
              &ldquo;{recommendation.quote}&rdquo;
            </blockquote>
            <p className="text-sm leading-relaxed text-[var(--color-text-soft)]">
              {recommendation.author} · {recommendation.title} ·{" "}
              {recommendation.sourceUrl ? (
                <a
                  href={recommendation.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={textLinkClasses}
                >
                  {recommendation.sourceLabel}
                </a>
              ) : (
                recommendation.sourceLabel
              )}{" "}
              · {recommendation.dateLabel}
            </p>
            <p className="text-sm text-[var(--color-text-muted)]">{recommendation.relationshipLabel}.</p>
          </Card>
        </Section>
      ) : null}

      <Section
        id="contact-section"
        eyebrow="Hiring"
        title="Hiring? Start here"
        description={profileIdentity.openTo}
        tone="muted"
      >
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.9fr)] lg:items-start">
          <Card variant="proof" className="space-y-4 motion-fade-in">
            <div className="grid gap-3 sm:grid-cols-2">
              {recruiterQuickFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-1)] px-4 py-3"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-text-muted)]">
                    {fact.label}
                  </p>
                  <p className="mt-2 text-sm font-semibold leading-relaxed text-[var(--color-text)]">{fact.value}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card variant="flat" className="space-y-4 motion-fade-in motion-delay-1">
            <p className="text-sm leading-relaxed text-[var(--color-text-soft)]">
              Tell me about the role and your team. I usually reply within 24–48 hours.
            </p>

            <ContactForm />

            <div className="pt-3 border-t border-[var(--color-border)] flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-[var(--color-text-muted)]">Alternative channels:</span>
              <div className="flex gap-3">
                <a
                  href={externalLinks.email.href!}
                  className="font-semibold text-[var(--color-text-soft)] hover:text-[var(--color-link)] transition"
                >
                  Email Carlos
                </a>
                <span className="text-[var(--color-border-strong)]">•</span>
                <a
                  href={externalLinks.linkedin.href!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[var(--color-text-soft)] hover:text-[var(--color-link)] transition"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </Card>
        </div>
      </Section>
    </>
  );
}
