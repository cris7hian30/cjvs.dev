import { LINKS } from "./links";
import { profile } from "./profile";
import { jobExperiences } from "./jobExperiences";
import { education } from "./education";
import { portfolioItems } from "./portfolioItems";
import { socialLinks } from "./socialLinks";
import { skills } from "./skills";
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
  certifications,
};

export { LINKS, CONTENT };
