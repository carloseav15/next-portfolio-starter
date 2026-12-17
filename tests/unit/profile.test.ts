import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  independentProject,
  additionalExperience,
  careerTimeline,
  profileIdentity,
  profileMetrics,
  recommendations,
  recruiterQuickFacts,
} from "@/lib/profile";
import { DIGICORP_PROOF, externalLinks } from "@/lib/links";
import { siteConfig } from "@/lib/site";

describe("profile source of truth", () => {
  it("keeps hiring positioning explicit without sounding junior-targeted", () => {
    expect(profileIdentity.roleLabel).toContain("Senior Software Engineer");
    expect(profileIdentity.openTo).toContain("software engineering roles");
    expect(profileIdentity.openTo).not.toContain("I/II");
  });

  it("contains compact KPI strip metrics", () => {
    expect(profileMetrics).toHaveLength(4);
    expect(profileMetrics.map((metric) => metric.value)).toContain("10,000+");
    expect(profileMetrics.map((metric) => metric.value)).toContain("3,000+");
    expect(profileMetrics.map((metric) => metric.value)).toContain("~1,000");
    expect(profileMetrics.map((metric) => metric.value)).not.toContain("3 active");
  });

  it("separates engineering roles from independent work and retail", () => {
    expect(careerTimeline[0]?.company).toContain("Diaz");
    expect(independentProject.company).toBe("Matchinmo");
    expect(additionalExperience.company).toBe("Nordstrom (Nordstrom Rack)");
    expect(additionalExperience.role).toBe("Inventory Control Specialist I");
    expect(additionalExperience.period).toBe("Sep 2026 - Present");
    expect(additionalExperience.highlights.join(" ")).toContain("Logistics Processor (Sep 2025 - Sep 2026)");
    expect(recruiterQuickFacts.map((item) => item.label)).toEqual(["Availability", "Experience", "Preferred Roles"]);
  });

  it("locks timeline periods as specified", () => {
    const datec = careerTimeline.find((item) => item.company === "DATEC LATAM");
    const tismart = careerTimeline.find((item) => item.company === "TISMART (DATEC Division)");
    const iglesia = careerTimeline.find((item) => item.company === "Tiempo de Cambio Operations Platform");
    const vcomm = careerTimeline.find((item) => item.company === "V@COMM");
    const digicorp = careerTimeline.find((item) => item.company === "DIGICORP LTDA");
    const diaz = careerTimeline.find((item) => item.company === "Diaz Brother's Company LLC");

    expect(datec?.period).toBe("Aug 2014 - Dec 2014");
    expect(tismart?.period).toBe("Jan 2015 - May 2016");
    expect(iglesia?.period).toBe("Jun 2016 - Dec 2019");
    expect(vcomm?.period).toBe("Jan 2017 - Jun 2024");
    expect(digicorp?.period).toBe("Dec 2019 - Jun 2024");
    expect(diaz?.period).toBe("Jul 2024 - Sep 2025");
    expect(careerTimeline.some((item) => item.company.includes("FEP"))).toBe(false);
    expect(careerTimeline.map((item) => item.period)).not.toContain("January 2019 - July 2024");
    expect(diaz?.highlights.join(" ")).toContain("used by all 20 team members");
  });

  it("includes Vanilla JavaScript ecommerce proof", () => {
    const digicorp = careerTimeline.find((item) => item.company === "DIGICORP LTDA");

    expect(digicorp?.highlights.some((highlight) => highlight.toLowerCase().includes("vanilla javascript"))).toBe(true);

    expect(digicorp?.highlights.join(" ")).toContain("3,000+");
  });
  it("keeps retired projects out of the public collection", () => {
    const studies = readFileSync("lib/caseStudies.ts", "utf8");
    expect(studies).not.toMatch(/playfit|matchday|portfolio.mdx/i);
    expect(studies).toContain("diaz-brothers");
    expect(studies).toContain("matchinmo");
  });
  it("keeps the pilot separate from paid engineering work", () => {
    expect(careerTimeline.map((job) => job.company)).not.toContain(independentProject.company);
    expect(independentProject.highlights.join(" ")).toContain("pilot");
  });
  it("keeps verified public links resolvable", () => {
    expect(externalLinks.email.href?.startsWith("mailto:")).toBe(true);
    expect(externalLinks.linkedin.href?.startsWith("https://")).toBe(true);
    expect(externalLinks.github.href?.startsWith("https://")).toBe(true);
    expect(externalLinks.website.href).toBe("https://www.carlos-arancibia.com");
    expect(externalLinks.googlePlay.href).toContain("play.google.com/store/apps/details");
    expect(externalLinks.appStore.href).toContain("apps.apple.com/bo/app");
    expect(externalLinks.digicorpBolivia.href).toBe("https://www.digicorp.com.bo");
    expect(externalLinks.digicorpPeru.href).toBe("https://www.digicorp.com.pe");
    expect(externalLinks.digicorpChile.href).toBe("https://www.digicorp.cl");
    expect(DIGICORP_PROOF.status).toBe("verified");
    expect(DIGICORP_PROOF.imageSrc).toBe("/images/digicorp/card.webp");
  });

  it("keeps Octopus timeline and continuity explicit in profile data", () => {
    const vcomm = careerTimeline.find((item) => item.company === "V@COMM");
    const digicorp = careerTimeline.find((item) => item.company === "DIGICORP LTDA");

    expect(vcomm?.period).toBe("Jan 2017 - Jun 2024");
    expect(vcomm?.highlights.some((item) => item.toLowerCase().includes("octopus"))).toBe(true);
    expect(vcomm?.role).toContain("Part-Time");
    expect(digicorp?.highlights.join(" ")).not.toMatch(/Chile|Peru/);
  });

  it("keeps recommendation neutral and recruiter-facing", () => {
    const samuelRecommendation = recommendations.find((item) => item.author === "Samuel Soliz Adaos");

    expect(samuelRecommendation).toBeDefined();
    expect(samuelRecommendation?.quote).toBe("Excellent professional and person: responsible, loyal, and committed.");
    expect(samuelRecommendation?.quote.toLowerCase()).not.toContain("dios");
    expect(samuelRecommendation?.sourceUrl).toBe("https://www.linkedin.com/in/carancibiav/details/recommendations/");
  });

  it("removes the development banner and keeps the new CTA labels", () => {
    const homeSource = readFileSync(path.join(process.cwd(), "app/page.tsx"), "utf8");
    const resumeSource = readFileSync(path.join(process.cwd(), "app/resume/page.tsx"), "utf8");
    const previewSource = readFileSync(path.join(process.cwd(), "components/resume/ResumePreview.tsx"), "utf8");

    expect(siteConfig.developmentBanner.enabled).toBe(false);
    expect(homeSource).toContain("Download Resume");
    expect(homeSource).toContain("View Case Studies");
    expect(homeSource).not.toContain("Portfolio in active development");
    expect(resumeSource).toContain("ResumePreview");
    expect(previewSource).toContain("Open inline preview");
  });
});
