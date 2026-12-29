import { useContent } from "@/constants/content";
import { classNames } from "@/utils/strings";
import { motion } from "framer-motion";
import { useRouter } from "next/router";

const LANGUAGES = ["en", "es"];

export const LanguageToggle = () => {
  const router = useRouter();
  const { ui } = useContent();
  const current = router.locale === "es" ? "es" : "en";
  const next = current === "es" ? "en" : "es";

  const switchLanguage = () => {
    // Next.js reads this cookie before the browser language when opening "/"
    document.cookie = `NEXT_LOCALE=${next}; path=/; max-age=31536000; samesite=lax`;
    router.push(router.asPath, undefined, { locale: next, scroll: false });
  };

  return (
    <motion.button
      type="button"
      onClick={switchLanguage}
      whileTap={{ scale: 0.94 }}
      aria-label={ui.switchLanguage}
      title={ui.switchLanguage}
      className="group relative flex shrink-0 rounded-full p-1 bg-slate-200 dark:bg-slate-800 ring-1 ring-slate-300 dark:ring-slate-600 hover:ring-slate-500 dark:hover:ring-slate-300 transition-shadow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
    >
      <motion.span
        aria-hidden="true"
        className="absolute top-1 left-1 h-6 w-8 rounded-full bg-slate-800 dark:bg-slate-100 shadow"
        initial={false}
        animate={{ x: current === "es" ? "100%" : "0%" }}
        transition={{ type: "spring", stiffness: 420, damping: 28 }}
      />
      {LANGUAGES.map((language) => (
        <span
          key={language}
          aria-hidden="true"
          className={classNames(
            "relative w-8 h-6 flex items-center justify-center text-xs font-medium uppercase transition-colors duration-200",
            language === current
              ? "text-white dark:text-slate-900"
              : "text-slate-600 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white",
          )}
        >
          {language}
        </span>
      ))}
    </motion.button>
  );
};
