import { useContent } from "@/constants/content";

export const Services = () => {
  const { services, ui } = useContent();

  return (
    <section className="w-full lg:w-3/4 px-4 flex flex-col gap-10">
      <h2 className="text-3xl font-semibold text-center text-slate-800 dark:text-slate-100">
        {ui.servicesHeading}
      </h2>
      <div className="grid gap-x-12 gap-y-8 md:grid-cols-2">
        {services.map(({ title, description }) => (
          <div key={title}>
            <h3 className="text-xl font-medium mb-2 text-slate-800 dark:text-slate-100">
              {title}
            </h3>
            <p>{description}</p>
          </div>
        ))}
      </div>
      <div className="flex flex-col items-center gap-4 text-center">
        <p className="text-lg">{ui.contactPrompt}</p>
        {/* ContactModal opens from any element with the contact-trigger class */}
        <button
          type="button"
          className="contact-trigger rounded-md px-6 py-3 font-medium bg-slate-800 text-white hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-300"
        >
          {ui.contactButton}
        </button>
      </div>
    </section>
  );
};
