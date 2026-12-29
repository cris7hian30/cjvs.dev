import { useContent } from "@/constants/content";

export const Tools = () => {
  const { toolGroups } = useContent();

  return (
    <div className="flex flex-col gap-8 print:gap-2">
      {toolGroups.map(({ title, note, tools }) => (
        <div key={title}>
          <h3 className="text-xl font-medium mb-4 print:mb-1 text-slate-800 dark:text-slate-100">
            {title}
          </h3>
          <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-4 print:gap-y-1">
            {tools.map(({ name, logo }) => (
              <li key={name} className="flex items-center gap-3">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  fillRule="evenodd"
                  aria-hidden="true"
                  className="w-6 h-6 print:w-4 print:h-4 shrink-0"
                >
                  <path d={logo} />
                </svg>
                {name}
              </li>
            ))}
          </ul>
          {note && <p className="mt-4 print:mt-1">{note}</p>}
        </div>
      ))}
    </div>
  );
};
