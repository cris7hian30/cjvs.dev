import { useContent } from "@/constants/content";
import { JobExperience } from "@/components/common/JobExperience";
import { Tools } from "@/components/tools";
import { ContentBlock } from "@/components/common/ContentBlock";

export const PastExperience = () => {
  const { certifications, education, jobExperiences, ui } = useContent();

  return (
    <>
      <ContentBlock title={ui.experience}>
        {jobExperiences.map((position) => (
          <JobExperience key={position.companyName} {...position} />
        ))}
      </ContentBlock>
      <ContentBlock title={ui.aiTools}>
        <Tools />
      </ContentBlock>
      <ContentBlock title={ui.education}>
        <JobExperience {...education} />
      </ContentBlock>
      <ContentBlock title={ui.certificates}>
        <ul className="flex flex-col gap-2 lg:min-h-[8rem]">
          {certifications.map((certification) => (
            <li key={certification}>{certification}</li>
          ))}
        </ul>
      </ContentBlock>
    </>
  );
};
