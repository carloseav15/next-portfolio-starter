import { experienceDates } from "@/lib/experienceDates";

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
};

export const careerTimeline: ExperienceItem[] = [
  {
    company: "Diaz Brother's Company LLC",
    role: "Software Engineer",
    period: experienceDates.diaz.label,
    location: "Bonita Springs & Naples, FL",
    highlights: [
      "Built a real-time dispatch dashboard and digital forms used by all 20 team members to coordinate field work.",
      "Developed a service order system that applied custom pricing rules and generated PDF invoices.",
      "Used Next.js, TypeScript, Supabase and Firestore for web development and redesigned the company website.",
    ],
  },
  {
    company: "DIGICORP LTDA",
    role: "Mobile & E-Commerce Systems Engineer",
    period: experienceDates.digicorp.label,
    location: "Bolivia / Peru / Chile",
    highlights: [
      "Replaced manual orders with online ordering for 3,000+ daily B2B clients in Bolivia. Integrated payment gateways and the existing ERP.",
      "Built the storefront in vanilla JavaScript and mapped an undocumented SQL Server database to develop PHP REST APIs.",
      "Led development of DigiApp, the company's main app on Android and iOS, using Flutter and Dart with parts in Kotlin. Maintained releases for over four years and reached 10,000+ Android downloads.",
      "Managed Linux and Windows servers.",
    ],
  },
  {
    company: "V@COMM",
    role: "Co-Founder & CTO (Part-Time)",
    period: experienceDates.vcomm.label,
    location: "Bolivia",
    highlights: [
      "Built Octopus, a platform that handled about 1,000 utility payments a day across two credit unions.",
      "Integrated thermal receipt printers with Android terminals and automated commissions and daily settlement.",
      "Developed a Flutter wallet with SMS verification and Firebase.",
    ],
  },
  {
    company: "Tiempo de Cambio Operations Platform",
    role: "Full-Stack Systems Developer",
    period: experienceDates.tiempoCambio.label,
    location: "Bolivia",
    highlights: [
      "Built registration and reporting tools for 100+ users, with role-based dashboards and geofencing for branch coverage. Maintained native Android and iOS clients.",
    ],
  },
  {
    company: "TISMART (DATEC Division)",
    role: "Junior Android Developer",
    period: experienceDates.tismart.label,
    location: "Bolivia",
    highlights: [
      "Integrated billing and inspection APIs for an electric cooperative and updated Android interfaces for two banks.",
    ],
  },
  {
    company: "DATEC LATAM",
    role: "IT Support / Data Center Operations",
    period: experienceDates.datec.label,
    location: "Bolivia",
    highlights: ["Monitored cloud infrastructure and supported data center operations."],
  },
];

export const independentProject: ExperienceItem = {
  company: "Matchinmo",
  role: "Independent developer",
  period: experienceDates.matchinmo.label,
  location: "Bolivia",
  highlights: [
    "Built a real estate platform in Next.js and TypeScript where buyers can search a map and contact agents without creating an account.",
    "Implemented listing and client workflows with Supabase and PostgreSQL, separating public property details from private agent notes.",
    "Coordinated AI coding agents, kept project decisions in Obsidian and reviewed code changes against the requirements.",
    "Tested role-based access and agent workflows in an isolated environment ahead of a pilot.",
  ],
};
export const additionalExperience: ExperienceItem = {
  company: "Nordstrom (Nordstrom Rack)",
  role: "Inventory Control Specialist I",
  period: experienceDates.nordstrom.label,
  location: "Naples, FL",
  highlights: [
    `Promoted from Logistics Processor (${experienceDates.nordstromLogistics.label}). Responsible for inventory reconciliation.`,
    "Built Python scripts to compare weekly counts and prepare English and Spanish reports. Developed a SwiftUI app that I use with a handheld RFID reader to locate items.",
    "Recognized as Employee of the Month and received the Asset Protection Rackstar award.",
  ],
};
