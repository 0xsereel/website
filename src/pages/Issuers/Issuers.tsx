import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { SEO, generateServiceSchema } from "../../components/SEO";
import { useLang } from "../../i18n/LanguageProvider";
import { Credentials } from "../../components/Credentials/Credentials";
import { IssuerIntakeForm } from "../../components/Forms/IssuerIntakeForm";
import { Block, Entries, Lines, PageHero, Steps, type Entry } from "../../components/Page/PageBlocks";

/**
 * Layout.tsx resets scroll to top on every pathname change via
 * useLayoutEffect, ignoring the hash. Since all useLayoutEffects in the tree
 * fire before any useEffect, this plain useEffect reliably runs after that
 * reset and wins — no edit to shared Layout.tsx needed.
 */
const useHashScrollAndFocus = () => {
  const { hash, key } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const target = document.getElementById(hash.slice(1));
    if (!target) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" });
    target.focus({ preventScroll: true });
  }, [hash, key]);
};

export const Issuers = () => {
  const { t } = useTranslation();
  const { localize } = useLang();
  useHashScrollAndFocus();
  const list = <T,>(key: string) => t(key, { returnObjects: true }) as T[];

  return (
    <main className="wrap inner-page">
      <SEO
        title={t("issuers.seo.title")}
        description={t("issuers.seo.description")}
        canonical={localize("/issuers")}
        hreflangPath="/issuers"
        structuredData={[
          generateServiceSchema({
            name: t("issuers.seo.title"),
            description: t("issuers.seo.description"),
            serviceType: "Fund tokenisation",
          }),
        ]}
      />
      <PageHero
        label={t("issuers.hero.label")}
        heading={t("issuers.hero.heading")}
        body={t("issuers.hero.body")}
        cta={t("issuers.hero.cta")}
        to="/issuers#start"
      >
        <div className="signer-media">
          <img src="/images/Hero/tokenization-details.webp" width={770} height={428} alt={t("issuers.hero.alt")} />
        </div>
      </PageHero>

      <Block id="audience" label={t("issuers.audience.label")} heading={t("issuers.audience.heading")}>
        <Lines items={list<string>("issuers.audience.items")} />
      </Block>

      <Block id="problem" label={t("issuers.problem.label")} heading={t("issuers.problem.heading")}>
        {list<string>("issuers.problem.paragraphs").map((text) => (
          <p key={text}>{text}</p>
        ))}
      </Block>

      <Block id="get" label={t("issuers.get.label")} heading={t("issuers.get.heading")}>
        <Entries items={list<Entry>("issuers.get.items")} />
      </Block>

      <Block id="steps" label={t("issuers.steps.label")} heading={t("issuers.steps.heading")}>
        <Steps items={list<Entry>("issuers.steps.items")} />
      </Block>

      <Block id="roles" heading={t("issuers.roles.label")}>
        <Entries items={list<Entry>("issuers.roles.columns")} />
        <p>{t("issuers.roles.note")}</p>
      </Block>

      <Block id="credentials" heading={t("issuers.credentials.heading")}>
        <Credentials />
      </Block>

      <section className="block" id="start" tabIndex={-1} aria-labelledby="start-heading">
        <header>
          <h2 id="start-heading">{t("issuers.formHeading")}</h2>
        </header>
        <div className="block-body">
          <IssuerIntakeForm />
        </div>
      </section>
    </main>
  );
};
