import { useContent } from "@/constants/content";
import { getSeo } from "@/constants/seo";
import { classNames } from "@/utils/strings";
import { NextSeo } from "next-seo";
import Head from "next/head";
import { useRouter } from "next/router";
import { PropsWithChildren } from "react";
import { ContactModal } from "../header/ContactModal";

type PageWrapperProps = PropsWithChildren & {
  className?: string;
};

export const PageWrapper = ({ children, className }: PageWrapperProps) => {
  const { locale = "en", pathname } = useRouter();
  const { seo } = useContent();

  return (
    <>
      <NextSeo {...getSeo(seo, locale, pathname)} />
      <Head>
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <article
        className={classNames("min-h-fit py-8", className ? className : "")}
      >
        {children}
      </article>
      <ContactModal />
    </>
  );
};
