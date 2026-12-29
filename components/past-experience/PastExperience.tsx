import { CONTENT } from "@/constants/content";
import { JobExperience } from "@/components/common/JobExperience";
import { Tools } from "@/components/tools";
import { ContentBlock } from "@/components/common/ContentBlock";

const { certifications, education, jobExperiences } = CONTENT;

export const PastExperience = () => (
  <>
    <ContentBlock title="Experience">
      {jobExperiences.map((position) => (
        <JobExperience key={position.companyName} {...position} />
      ))}
    </ContentBlock>
    <ContentBlock title="AI Tools">
      <Tools />
    </ContentBlock>
    <ContentBlock title="Education">
      <JobExperience {...education} />
    </ContentBlock>
    <ContentBlock title="Certificates">
      <ul className="flex flex-col gap-2 lg:min-h-[8rem]">
        {certifications.map((certification) => (
          <li key={certification}>{certification}</li>
        ))}
      </ul>
    </ContentBlock>
  </>
);
