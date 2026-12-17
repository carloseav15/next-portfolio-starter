export {
  profileIdentity,
  resumePdf,
  mobilePdf,
  workAuthorization,
  recruiterQuickFacts,
  profileMetrics,
} from "@/lib/data/identity";

export type { ProfileIdentity, ProfileMetric, RecruiterQuickFact } from "@/lib/data/identity";

export { careerTimeline, independentProject, additionalExperience } from "@/lib/data/experience";

export type { ExperienceItem } from "@/lib/data/experience";

export { aboutIntro, recommendations, contactChannels, recruiterResponseWindow, education } from "@/lib/data/content";

export type { AboutIntro, RecommendationItem, ContactChannel, Education } from "@/lib/data/content";

export { technicalSkills } from "@/lib/data/skills";

export type { SkillCategory } from "@/lib/data/skills";
