import { PageWrapper } from "@/components/common/PageWrapper";
import { Profile } from "@/components/profile";
import { Services } from "@/components/services";
import { Tools } from "@/components/tools";
import { useContent } from "@/constants/content";

const Homepage = () => {
  const { statement, ui } = useContent();

  return (
    <PageWrapper className="flex flex-col items-center gap-12">
      <Profile homepage />
      <div className="lg:w-3/4 px-4 text-center">
        <p className="text-l lg:text-xl">{statement}</p>
      </div>
      <section className="w-full lg:w-3/4 px-4 flex flex-col gap-10">
        <h2 className="text-3xl font-semibold text-center text-slate-800 dark:text-slate-100">
          {ui.toolsHeading}
        </h2>
        <Tools />
      </section>
      <Services />
    </PageWrapper>
  );
};

export default Homepage;
