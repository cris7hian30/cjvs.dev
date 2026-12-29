import { LINKS } from "./links";
import { profile } from "./profile";
import { jobExperiences } from "./jobExperiences";
import { education } from "./education";
import { portfolioItems } from "./portfolioItems";
import { socialLinks } from "./socialLinks";
import { skills } from "./skills";
import { toolGroups } from "./tools";
import { services } from "./services";
import { certifications } from "./certifications";

const CONTENT = {
  ...profile,
  jobExperiences,
  education,
  portfolioItems,
  socialLinks,
  skills,
  services,
  toolGroups,
  certifications,
};

export { LINKS, CONTENT };
