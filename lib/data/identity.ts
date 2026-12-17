export type ProfileIdentity = {
  fullName: string;
  roleLabel: string;
  headline: string;
  location: string;
  email: string;
  website: string;
  summary: string;
  openTo: string;
  languages: string[];
  coreStack: string[];
};

export type ProfileMetric = {
  label: string;
  value: string;
  context: string;
};

export type RecruiterQuickFact = {
  label: string;
  value: string;
};

export const profileIdentity: ProfileIdentity = {
  fullName: "Carlos Arancibia",
  roleLabel: "Senior Software Engineer",
  headline: "Full-stack & mobile",
  location: "Naples, FL",
  email: "carloseav15@gmail.com",
  website: "https://www.carlos-arancibia.com",
  summary:
    "I’ve spent 8+ years building ordering, payment and dispatch software in the U.S. and Latin America. Since January 2026, I’ve used AI coding agents to build features and test how they work.",
  openTo: "Open to remote, hybrid and on-site software engineering roles.",
  languages: ["English (professional working)", "Spanish (native)"],
  coreStack: ["React", "Next.js", "TypeScript", "Kotlin", "Android", "SQL"],
};

export const resumePdf = "/resume/carlos-arancibia-resume.pdf";
export const mobilePdf = "/resume/carlos-arancibia-mobile.pdf";
export const workAuthorization = "Authorized to work in the U.S. without sponsorship";

export const recruiterQuickFacts: RecruiterQuickFact[] = [
  { label: "Availability", value: "2 weeks' notice / Full-time" },
  { label: "Experience", value: "8+ Years (LATAM & U.S.)" },
  { label: "Preferred Roles", value: "Product, Full-Stack, Mobile" },
];

export const profileMetrics: ProfileMetric[] = [
  {
    label: "Android downloads",
    value: "10,000+",
    context: "Digicorp DigiApp",
  },
  {
    label: "Dashboard users",
    value: "20",
    context: "Diaz Brother's",
  },
  {
    label: "Daily B2B clients",
    value: "3,000+",
    context: "Digicorp in Bolivia",
  },
  {
    label: "Payments per day",
    value: "~1,000",
    context: "Octopus at two credit unions",
  },
];
