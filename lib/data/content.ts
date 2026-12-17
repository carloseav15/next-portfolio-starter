import type { ProofStatus } from "@/lib/proof";

export type AboutIntro = {
  headline: string;
  body: string;
};

export type RecommendationItem = {
  quote: string;
  author: string;
  title: string;
  dateLabel: string;
  relationshipLabel: string;
  sourceLabel: string;
  sourceUrl?: string;
};

export type ContactChannel = {
  type: "email" | "linkedin" | "github";
  label: string;
  href: string;
  status: ProofStatus;
  primary?: boolean;
};

export type Education = {
  degree: string;
  institution: string;
  period: string;
};

export const aboutIntro: AboutIntro = {
  headline: "From Android apps in Bolivia to field service software in Florida",
  body: "I’m Carlos, a bilingual software engineer based in Naples, Florida. I started in a data center in Bolivia and moved into Android development, working on billing and banking apps. In January 2026, I built my first Android project with AI from start to finish.\\n\\nAt Digicorp I worked on both sides of an order, from the app a customer used to the database that recorded it. In Florida, I built tools that helped office staff coordinate with technicians on the road.\\n\\nToday I’m building Matchinmo for real estate agents in Bolivia. I coordinate AI coding agents and use ChatGPT, Claude and Gemini to plan and review work. I keep decisions in Obsidian and review the code. When a listing goes public, I test that a visitor can see the property without seeing the agent’s private notes.",
};

export const recommendations: RecommendationItem[] = [
  {
    quote: "Excellent professional and person: responsible, loyal, and committed.",
    author: "Samuel Soliz Adaos",
    title: "CEO at Digicorp Ltda",
    dateLabel: "Jul 27, 2022",
    relationshipLabel: "Samuel was a senior executive at Digicorp. I reported to a different manager",
    sourceLabel: "View full recommendation",
    sourceUrl: "https://www.linkedin.com/in/carancibiav/details/recommendations/",
  },
];

export const contactChannels: ContactChannel[] = [
  {
    type: "email",
    label: "Email Carlos",
    href: "mailto:carloseav15@gmail.com",
    status: "verified",
    primary: true,
  },
  {
    type: "linkedin",
    label: "LinkedIn",
    href: "https://linkedin.com/in/carancibiav",
    status: "verified",
  },
  {
    type: "github",
    label: "GitHub",
    href: "https://github.com/carloseav15",
    status: "verified",
  },
];

export const recruiterResponseWindow = "Usually replies within 24-48 hours.";

export const education: Education = {
  degree: "Bachelor's in Systems Engineering",
  institution: "Universidad Católica Boliviana",
  period: "2012 – 2017",
};
