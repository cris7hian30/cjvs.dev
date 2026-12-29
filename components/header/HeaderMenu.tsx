import { useContent } from "@/constants/content";
import { classNames } from "@/utils/strings";
import Link from "next/link";
import { LanguageToggle } from "./LanguageToggle";

export const HeaderMenu = () => {
  const { links } = useContent();

  return (
    <div className="flex items-center gap-2 lg:gap-4">
      <ul className="flex gap-2 lg:gap-4">
        {links.map(({ label, url }) => (
          <li
            key={url}
            className={classNames(
              "uppercase font-light text-xs sm:text-sm lg:text-md whitespace-nowrap",
            )}
          >
            <Link
              href={url}
              className={classNames(
                "hover:underline",
                url === "#contact" ? "contact-trigger" : "",
              )}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
      <LanguageToggle />
    </div>
  );
};
