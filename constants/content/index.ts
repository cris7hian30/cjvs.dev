import { useRouter } from "next/router";
import { en } from "./en";
import { es } from "./es";

/** Content in the language of the current URL: English at /, Spanish at /es. */
export const useContent = () => (useRouter().locale === "es" ? es : en);
