export type SkillCategory = {
  category: string;
  skills: string[];
};

export const technicalSkills: SkillCategory[] = [
  {
    category: "Languages",
    skills: ["Kotlin", "Swift", "Python", "Java", "Objective-C", "JavaScript", "TypeScript", "Dart", "SQL", "PHP"],
  },
  {
    category: "Frontend & Mobile",
    skills: [
      "Android (Kotlin/Java)",
      "Jetpack Compose",
      "SwiftUI",
      "iOS (Objective-C)",
      "Flutter",
      "React / Next.js",
      "Tailwind CSS v4",
      "HTML",
      "CSS",
      "WordPress",
    ],
  },
  {
    category: "Backend & APIs",
    skills: ["REST APIs", "Node.js", "Firebase (Auth, Firestore)", "Supabase (PostgreSQL)", "SQL Server", "MySQL"],
  },
  {
    category: "Mobile Distribution",
    skills: ["Google Play Console", "App Store Connect"],
  },
  {
    category: "Tools & Quality",
    skills: ["Git", "CI/CD (GitHub Actions)", "Biome", "Vitest", "Playwright", "Agile"],
  },
  {
    category: "AI-assisted development",
    skills: ["Coding agent coordination", "ChatGPT", "Claude", "Gemini", "Project documentation in Obsidian"],
  },
];
