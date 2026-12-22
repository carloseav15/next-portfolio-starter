import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { ProjectVisual } from "./WorkGrid";
import type { CaseStudyMetadata } from "@/lib/caseStudies";
import { TextLink, ActionLink } from "@/components/ui/Link";

type CaseStudyArticleProps = {
  metadata: CaseStudyMetadata;
  children: ReactNode;
  prevCaseStudy?: CaseStudyMetadata | null;
  nextCaseStudy?: CaseStudyMetadata | null;
};

export function CaseStudyArticle({ metadata, children, prevCaseStudy, nextCaseStudy }: CaseStudyArticleProps) {
  return (
    <Container className="py-12 sm:py-16">
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1 text-sm text-[var(--color-text-muted)]">
          <li>
            <TextLink href="/">Home</TextLink>
          </li>
          <li aria-hidden="true" className="select-none">
            /
          </li>
          <li>
            <TextLink href="/case-studies">Case Studies</TextLink>
          </li>
          <li aria-hidden="true" className="select-none">
            /
          </li>
          <li className="font-semibold text-[var(--color-text-soft)]" aria-current="page">
            {metadata.title}
          </li>
        </ol>
      </nav>

      <article className="mt-8 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-2)] p-6 shadow-[0_22px_44px_-30px_var(--color-shadow)] sm:p-10">
        <header className="border-b border-[var(--color-border)] pb-8">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            {metadata.tags.map((tag) => (
              <Badge key={tag}>{tag}</Badge>
            ))}
          </div>

          <h1 className="display-heading text-balance text-3xl text-[var(--color-text)] sm:text-5xl">
            {metadata.title}
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--color-text-soft)] sm:text-lg">
            {metadata.summary}
          </p>

          <p className="mt-3 text-sm font-semibold text-[var(--color-text-muted)]">{metadata.timeline}</p>
        </header>
        <div className="my-8 grid items-center gap-6 lg:grid-cols-2">
          <div className="space-y-4">
            <h2 className="display-heading text-2xl">At a glance</h2>
            <p>
              <strong>Outcome</strong>
              <br />
              {metadata.primaryOutcome}
            </p>
            <p>
              <strong>Ownership</strong>
              <br />
              {metadata.ownershipLabel}
            </p>
            {metadata.link && (
              <ActionLink href={metadata.link.href} external className="px-0">
                {metadata.link.label}
              </ActionLink>
            )}
          </div>
          <div className="overflow-hidden rounded-xl">
            <ProjectVisual study={metadata} />
          </div>
        </div>
        <div
          className={
            metadata.slug === "inventory-iq"
              ? "prose-case mx-auto mt-8 max-w-[900px] [&>p]:max-w-[76ch]"
              : "prose-case mt-8 max-w-[72ch]"
          }
        >
          {children}
        </div>

        {(prevCaseStudy || nextCaseStudy) && (
          <nav aria-label="Adjacent case studies" className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {prevCaseStudy ? (
              <ActionLink href={`/case-studies/${prevCaseStudy.slug}`} className="min-w-0 justify-start gap-2">
                <ArrowLeft aria-hidden="true" className="h-4 w-4 shrink-0" />
                <span className="min-w-0 whitespace-normal [overflow-wrap:anywhere]">{prevCaseStudy.title}</span>
              </ActionLink>
            ) : (
              <div />
            )}
            {nextCaseStudy ? (
              <ActionLink
                href={`/case-studies/${nextCaseStudy.slug}`}
                className="min-w-0 justify-end gap-2 sm:text-right"
              >
                <span className="min-w-0 whitespace-normal [overflow-wrap:anywhere]">{nextCaseStudy.title}</span>
                <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
              </ActionLink>
            ) : (
              <div />
            )}
          </nav>
        )}
      </article>
    </Container>
  );
}
