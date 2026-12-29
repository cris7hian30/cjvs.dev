import { LINKS } from "./links";
import { profile } from "./profile";
import { jobExperiences } from "./jobExperiences";
import { education } from "./education";
import { socialLinks } from "./socialLinks";
import { skills } from "./skills";
import { toolGroups } from "./tools";
import { services } from "./services";
import { certifications } from "./certifications";

export const en = {
  ...profile,
  links: LINKS,
  jobExperiences,
  education,
  socialLinks,
  skills,
  services,
  toolGroups,
  certifications,
  ui: {
    statement: "Statement",
    skills: "Skills",
    links: "Links",
    experience: "Experience",
    aiTools: "AI Tools",
    education: "Education",
    certificates: "Certificates",
    toolsHeading: "AI tools and automation",
    servicesHeading: "How I can help",
    contactPrompt: "Have a remote role or a project in mind?",
    contactButton: "Get in touch",
    contactGreeting: "Hi there 👋🏻",
    contactEmail: "Send me an email",
    close: "close",
    switchLanguage: "Cambiar a español",
  },
  seo: {
    title: "Cristhian Valadez | Senior React Native & Frontend Engineer",
    description:
      "Software Engineer with more than 8 years of experience building mobile apps and web platforms with React Native, TypeScript, React, and Next.js.",
    ogLocale: "en_US",
  },
};

export type Content = typeof en;
