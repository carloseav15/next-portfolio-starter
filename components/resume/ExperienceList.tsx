import { type ExperienceItem, independentProject } from "@/lib/profile";
export function ExperienceList({ jobs, mobile = false }: { jobs: ExperienceItem[]; mobile?: boolean }) {
  return (
    <div className="grid gap-6 print:gap-4">
      {jobs.map((job) => {
        const bullets = [...job.highlights];
        if (mobile && job.company === "DIGICORP LTDA") bullets.unshift(...bullets.splice(2, 1));
        return (
          <div key={job.company} className="break-inside-avoid">
            <h3 className="font-bold">
              {job.role} · {job.company}
            </h3>
            <p className="text-sm text-[var(--color-text-muted)] print:text-[9.5pt] print:text-gray-700">
              {job.period} · {job.location}
              {job.company === independentProject.company && (
                <>
                  {" "}
                  ·{" "}
                  <a className="underline" href="https://matchinmo.com">
                    matchinmo.com
                  </a>
                </>
              )}
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-[var(--color-text-soft)] print:text-black">
              {bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
