import { PageWrapper } from "@/components/common/PageWrapper";
import { Profile } from "@/components/profile";
import { Services } from "@/components/services";
import { CONTENT } from "@/constants/content";

const { statement } = CONTENT;

const Homepage = () => {
  return (
    <PageWrapper className="flex flex-col items-center gap-12">
      <Profile homepage />
      <div className="lg:w-3/4 px-4 text-center">
        <p className="text-l lg:text-xl">{statement}</p>
      </div>
      <Services />
    </PageWrapper>
  );
};

export default Homepage;
