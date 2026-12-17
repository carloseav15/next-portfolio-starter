import { resumePdf, mobilePdf } from "@/lib/profile";
import type { Metadata } from "next";
import { FileText } from "lucide-react";
import { ResumePreview } from "@/components/resume/ResumePreview";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { buildPageMetadata } from "@/lib/site";

const resumeSeoDescription =
  "Full-stack and mobile resumes for Carlos Arancibia, a full-stack and mobile software engineer.";

export const metadata: Metadata = buildPageMetadata({
  title: "Resume | Carlos Arancibia",
  description: resumeSeoDescription,
  pathname: "/resume",
  ogAlt: "Resume access",
  keywords: [
    "Carlos Arancibia resume",
    "full-stack software engineer resume",
    "mobile engineer resume",
    "printable resume",
  ],
});

export default function ResumePage() {
  return (
    <Section
      eyebrow="Resume"
      title="Resume"
      titleAs="h1"
      description="Choose the PDF that best fits your role."
      density="compact"
    >
      <Card variant="elevated" className="space-y-5 motion-fade-in">
        <div className="flex flex-wrap gap-3">
          <ButtonLink download prefetch={false} href={resumePdf}>
            Full-Stack PDF
          </ButtonLink>
          <ButtonLink download prefetch={false} href={mobilePdf}>
            Mobile PDF
          </ButtonLink>
          <ButtonLink variant="secondary" href="/resume/print" target="_blank" rel="noopener noreferrer">
            Open Print-Ready Resume
            <FileText aria-hidden="true" className="h-4 w-4" />
            <span className="sr-only"> (opens in new tab)</span>
          </ButtonLink>
        </div>

        <ResumePreview src="/resume/print" />
      </Card>
    </Section>
  );
}
