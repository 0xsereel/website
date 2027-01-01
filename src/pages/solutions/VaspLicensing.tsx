import { useTranslation } from "react-i18next";
import { SEO, generateServiceSchema } from "../../components/SEO";
import { useLang } from "../../i18n/LanguageProvider";
import { Block, Closing, Entries, Lines, PageHero, Paragraphs, Steps, type Entry } from "../../components/Page/PageBlocks";

export const VaspLicensing = () => {
  const { t } = useTranslation();
  const { localize } = useLang();
  const list = <T,>(key: string) => t(key, { returnObjects: true }) as T[];

  return (
    <main className="wrap inner-page">
      <SEO
        title={t("licensing.seo.title")}
        description={t("licensing.seo.description")}
        canonical={localize("/solutions/vasp-licensing")}
        hreflangPath="/solutions/vasp-licensing"
        structuredData={[
          generateServiceSchema({
            name: t("licensing.seo.title"),
            description: t("licensing.seo.description"),
            serviceType: "Licence application support",
            areaServed: "Kenya",
          }),
        ]}
      />
      <PageHero
        heading={t("licensing.hero.heading")}
        body={t("licensing.hero.body")}
        cta={t("licensing.hero.cta")}
        to="/contact"
      />

      <Block id="nyansa" heading={t("licensing.nyansa.heading")}>
        <p>{t("licensing.nyansa.body")}</p>
        <div className="hero-actions">
          <a className="market-cta secondary" href="https://nyansa.sereel.com">
            {t("licensing.nyansa.link")}
          </a>
        </div>
      </Block>

      <Block id="problem" heading={t("licensing.problem.heading")}>
        <Paragraphs items={list<string>("licensing.problem.paragraphs")} />
      </Block>

      <Block id="audience" heading={t("licensing.audience.heading")}>
        <Paragraphs items={list<string>("licensing.audience.paragraphs")} />
      </Block>

      <Block id="get" heading={t("licensing.get.heading")}>
        <Entries items={list<Entry>("licensing.get.items")} />
        <h3>{t("licensing.get.coversHeading")}</h3>
        <Lines items={list<string>("licensing.get.covers")} />
        <p>{t("licensing.get.audit")}</p>
      </Block>

      <Block id="steps" heading={t("licensing.steps.heading")}>
        <Steps items={list<string>("licensing.steps.items")} />
      </Block>

      <Block id="roles" heading={t("licensing.roles.heading")}>
        <Paragraphs items={list<string>("licensing.roles.paragraphs")} />
      </Block>

      <Closing heading={t("licensing.closing.heading")} cta={t("licensing.hero.cta")} />
    </main>
  );
};
