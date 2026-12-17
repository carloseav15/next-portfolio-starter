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
    "I build software for the people taking orders, collecting payments and dispatching technicians. I’ve spent 8+ years building web and mobile products in the U.S. and Latin America.",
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
    label: "Team members",
    value: "20",
    context: "Diaz Brothers · 6 vehicles",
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
