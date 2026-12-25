import { ExperienceList } from "./ExperienceList";
import { PrintButton } from "./PrintButton";
import {
  additionalExperience,
  careerTimeline,
  education,
  independentProject,
  profileIdentity as person,
  workAuthorization,
  resumePdf,
  mobilePdf,
} from "@/lib/profile";
import { ButtonLink } from "@/components/ui/Button";

export function Resume({ mobile = false }: { mobile?: boolean }) {
  const pdf = mobile ? mobilePdf : resumePdf;
  return (
    <div className="mx-auto max-w-[8.5in] p-4 sm:p-10 print:p-0">
      <div className="no-print mb-6 flex flex-wrap gap-3">
        <ButtonLink href={pdf} download prefetch={false}>
          Download PDF
        </ButtonLink>
        <PrintButton />
      </div>
      <div className="print-container cv text-sm leading-relaxed [overflow-wrap:anywhere] print:text-black">
        <h1 className="text-3xl font-bold">{person.fullName}</h1>
        <p className="text-lg font-semibold">
          {mobile ? "Senior Mobile Software Engineer" : "Senior Full-Stack Software Engineer"}
        </p>
        <p>
          {person.location} · <a href={"mailto:" + person.email}>{person.email}</a> ·{" "}
          <a href={person.website}>carlos-arancibia.com</a>
        </p>
        <p>
          <a href="https://linkedin.com/in/carancibiav">linkedin.com/in/carancibiav</a> ·{" "}
          <a href="https://github.com/carloseav15">github.com/carloseav15</a>
        </p>
        <p>{workAuthorization}</p>
        <h2>Professional summary</h2>
        <p>
          {mobile
            ? "Mobile engineer with 8+ years in software development across the U.S. and Latin America. Led development of DigiApp, a Flutter app for Android and iOS with 10,000+ Android downloads. I’ve used AI coding agents since January 2026, starting with an offline-first Android feed."
            : "Software engineer with 8+ years building web and mobile systems in the U.S. and Latin America. Delivered online ordering for 3,000+ daily B2B clients and built a dispatch dashboard used by all 20 team members in Florida. I’ve used AI coding agents since January 2026."}
        </p>
        <h2>Technical skills</h2>
        <p>
          {mobile
            ? "Kotlin, Jetpack Compose, Room, Java, Android, Swift, SwiftUI, Objective-C, iOS, Dart, Flutter, Firebase, Google Play Console, App Store Connect, REST APIs, PostgreSQL, Python, FastAPI, TypeScript, React, Next.js, Git, CI/CD"
            : "TypeScript, JavaScript, React, Next.js, Node.js, Python, FastAPI, PHP, REST APIs, PostgreSQL, SQL Server, dbt, Supabase, Firebase, AWS (ECS, RDS, S3), Terraform, Docker, Android, Kotlin, Flutter, GitHub Actions, Vitest, Playwright"}
        </p>
        <h2>Engineering experience</h2>
        <ExperienceList jobs={careerTimeline.slice(0, 3)} mobile={mobile} />
        <div className="print:break-before-page">
          <p className="hidden border-b pb-2 font-semibold print:block">
            {person.fullName} · {person.email}
          </p>
          <h2>Earlier experience</h2>
          <ExperienceList jobs={careerTimeline.slice(3)} />
          <h2>Independent projects</h2>
          <p className="mb-3">
            <a className="font-bold underline" href="https://github.com/carloseav15/retail-inventory-intelligence">
              Inventory IQ
            </a>{" "}
            · Dec 2026 ·{" "}
            {mobile
              ? "Built an offline-first Android inventory app in Kotlin and Jetpack Compose (Room, WorkManager, Hilt) that syncs simulated RFID counts to a FastAPI/PostgreSQL backend without duplicates, verified with automated tests for lost connections and app restarts. Also built a SwiftUI RFID simulator that saves scans offline. Its retries kept the count at nine unique items across 36 reads."
              : "Built an RFID reconciliation dashboard with Next.js, FastAPI and PostgreSQL. Validated 2.6 million synthetic records with dbt and used Terraform to run a batch pilot on AWS Fargate with RDS and S3. Added an offline-first Android app in Kotlin and Jetpack Compose that syncs simulated RFID counts without duplicates."}
          </p>
          <ExperienceList jobs={[independentProject]} />
          <p className="mt-2">
            <a className="font-bold underline" href="https://github.com/carloseav15/engage-pulse">
              Engage Pulse
            </a>{" "}
            · Jan 2026 · Built my first Android project with AI from start to finish. Used Kotlin, Jetpack Compose, Room
            and Paging 3 to keep cached news available offline.
          </p>
          <h2>Education</h2>
          <p>
            {education.degree} · {education.institution} · {education.period}
          </p>
          <h2>Languages</h2>
          <p>{person.languages.join(" · ")}</p>
          <h2>Additional experience</h2>
          <ExperienceList jobs={[additionalExperience]} />
        </div>
      </div>
    </div>
  );
}
