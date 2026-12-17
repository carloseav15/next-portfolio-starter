import Image from "next/image";
import { CalendarDays, ClipboardList, ReceiptText, ArrowRight, MapPin, Users } from "lucide-react";
import { caseStudies, type CaseStudyMetadata } from "@/lib/caseStudies";
import { ActionLink } from "@/components/ui/Link";

export function ProjectVisual({ study }: { study: CaseStudyMetadata }) {
  if (study.image)
    return (
      <Image
        src={study.image}
        alt={study.imageAlt ?? study.title + " product preview"}
        width={1280}
        height={800}
        className="aspect-[2/1] w-full object-cover object-top"
      />
    );
  const dispatch = study.slug === "diaz-brothers";
  const steps = dispatch
    ? [
        { icon: CalendarDays, label: "Dispatch" },
        { icon: ClipboardList, label: "Order" },
        { icon: ReceiptText, label: "Invoice" },
      ]
    : [
        { icon: Users, label: "Register" },
        { icon: MapPin, label: "Locate" },
        { icon: ClipboardList, label: "Report" },
      ];
  return (
    <div
      className={
        "grid aspect-[2/1] grid-cols-3 items-center gap-1 px-[6%] text-white " +
        (dispatch ? "bg-gradient-to-br from-slate-900 to-sky-800" : "bg-gradient-to-br from-indigo-950 to-indigo-700")
      }
    >
      {steps.map(({ icon: Icon, label }, i) => (
        <div key={label} className="relative grid justify-items-center gap-2 text-xs font-medium sm:text-sm">
          <Icon aria-hidden size={28} />
          {label}
          {i < 2 && <ArrowRight size={16} aria-hidden className="absolute -right-2 top-2 opacity-70" />}
        </div>
      ))}
    </div>
  );
}
export function WorkGrid({ tier = "primary" }: { tier?: CaseStudyMetadata["audienceTier"] }) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {caseStudies
        .filter((study) => study.audienceTier === tier)
        .map((study) => (
          <article
            key={study.slug}
            className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-1)]"
          >
            <ProjectVisual study={study} />
            <div className="flex grow flex-col items-start gap-3 p-5 sm:p-7">
              <p className="editorial-kicker">{study.whyItMatters}</p>
              <h3 className="display-heading text-2xl">{study.title}</h3>
              <p className="grow leading-relaxed text-[var(--color-text-soft)]">{study.primaryOutcome}</p>
              <p className="text-sm text-[var(--color-text-muted)]">{study.tags.join(" · ")}</p>
              <div className="flex flex-wrap gap-x-4">
                <ActionLink
                  href={"/case-studies/" + study.slug}
                  aria-label={"Read " + study.title + " case study"}
                  className="px-0"
                >
                  Read case study <ArrowRight size={16} aria-hidden />
                </ActionLink>
                {study.link && (
                  <ActionLink external href={study.link.href} className="px-0">
                    {study.link.label}
                  </ActionLink>
                )}
              </div>
            </div>
          </article>
        ))}
    </div>
  );
}
