import type { Metadata } from "next";
import Image from "next/image";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { ExperienceList } from "@/components/resume/ExperienceList";
import {
  aboutIntro,
  additionalExperience,
  independentProject,
  careerTimeline,
  education,
  profileIdentity,
  technicalSkills,
} from "@/lib/profile";
import { buildPageMetadata } from "@/lib/site";

const aboutDescription =
  "About Carlos Arancibia, a full-stack and mobile engineer with a career path from infrastructure support and Android development to product delivery across LATAM and the U.S.";

export const metadata: Metadata = buildPageMetadata({
  title: "About Carlos Arancibia | Senior Software Engineer",
  description: aboutDescription,
  pathname: "/about",
  ogAlt: "Carlos Arancibia profile overview",
  keywords: [
    "About Carlos Arancibia",
    "Android developer to full-stack engineer",
    "full-stack product delivery",
    "mobile engineer LATAM",
  ],
});

const aboutParagraphs = aboutIntro.body.split("\n\n");

export default function AboutPage() {
  return (
    <>
      <Section eyebrow="About Carlos" title={aboutIntro.headline} titleAs="h1" density="compact">
        <Card variant="proof" className="grid items-center gap-7 md:grid-cols-[180px_1fr]">
          <Image
            src="/images/carlos-arancibia.jpeg"
            alt="Carlos Arancibia"
            width={180}
            height={180}
            className="mx-auto rounded-full"
          />
          <div className="space-y-4">
            {aboutParagraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="max-w-[72ch] text-[0.98rem] leading-relaxed text-[var(--color-text-soft)] sm:text-base"
              >
                {paragraph}
              </p>
            ))}

            <p className="font-semibold">{profileIdentity.languages.join(" · ")}</p>
          </div>
        </Card>
      </Section>
      <Section title="Engineering experience" density="compact">
        <ExperienceList jobs={careerTimeline} />
      </Section>
      <Section title="Independent project" density="compact" tone="muted">
        <ExperienceList jobs={[independentProject]} />
      </Section>
      <Section title="Engage Pulse" eyebrow="Android · January 2026" density="compact">
        <p className="max-w-[72ch]">
          What happens to a news feed when the connection drops? I built{" "}
          <a className="underline" href="https://github.com/carloseav15/engage-pulse">
            Engage Pulse
          </a>{" "}
          to explore that question. It was my first Android project built with AI from start to finish. The Kotlin app
          reads from a local Room database, so previously loaded stories remain visible while Paging 3 fetches updates.
          Jetpack Compose displays the feed and saved items.
        </p>
      </Section>
      <Section title="Skills and education" density="compact">
        <div className="space-y-3">
          {technicalSkills.map((group) => (
            <p key={group.category}>
              <strong>{group.category}</strong> · {group.skills.join(", ")}
            </p>
          ))}
          <p>
            {education.degree} · {education.institution} · {education.period}
          </p>
        </div>
      </Section>
      <Section title="Additional experience" density="compact">
        <ExperienceList jobs={[additionalExperience]} />
      </Section>
      <Section title="Outside of engineering" density="compact" tone="muted">
        <p className="max-w-[72ch]">
          I enjoy revisiting classic video games and figuring out what makes them memorable. I run Bit &amp; Beyond,
          where I write about games in{" "}
          <a className="underline" href="https://www.instagram.com/bitandbeyond.en/">
            English
          </a>{" "}
          and{" "}
          <a className="underline" href="https://www.instagram.com/bitandbeyond.es/">
            Spanish
          </a>
          .
        </p>
      </Section>
    </>
  );
}
