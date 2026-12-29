import { useContent } from "@/constants/content";
import { classNames } from "@/utils/strings";
import Image from "next/image";

type ProfileProps = {
  homepage?: boolean;
};

export const Profile = ({ homepage = false }: ProfileProps) => {
  const { fullName, jobTitle } = useContent();

  return (
    <div
      className={classNames(
        "flex flex-col print:pl-4",
        homepage ? "items-center text-center px-4" : "pl-2 lg:pl-8 print:pl-3",
      )}
    >
      {homepage && (
        <Image
          src="/images/profile.webp"
          alt={fullName}
          height={256}
          width={256}
          className={classNames(
            "rounded-full shadow-md",
            homepage ? "w-56 mb-8" : "w-40 mb-4 lg:block hidden",
          )}
        />
      )}
      <h1
        className={classNames(
          "font-semibold mb-2 tracking-wide text-slate-800 dark:text-slate-100 print:text-4xl",
          homepage ? "text-5xl lg:text-7xl" : "text-5xl",
        )}
      >
        {fullName}
      </h1>
      <h3
        className={classNames(
          "font-medium pl-2 print:pl-0 text-slate-500 dark:text-slate-300 tracking-wide print:text-2xl",
          homepage ? "text-2xl lg:text-3xl" : "text-2xl",
        )}
      >
        {jobTitle}
      </h3>
    </div>
  );
};
