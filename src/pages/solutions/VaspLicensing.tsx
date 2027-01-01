import { useTranslation } from "react-i18next";
import { SEO, generateServiceSchema } from "../../components/SEO";
import { useLang } from "../../i18n/LanguageProvider";
import { Block, Closing, Entries, Lines, PageHero, Steps, type Entry } from "../../components/Page/PageBlocks";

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
        label={t("licensing.hero.label")}
        heading={t("licensing.hero.heading")}
        body={t("licensing.hero.body")}
        cta={t("licensing.hero.cta")}
        to="/contact"
      />

      <Block id="problem" label={t("licensing.problem.label")} heading={t("licensing.problem.heading")}>
        {list<string>("licensing.problem.paragraphs").map((text) => (
          <p key={text}>{text}</p>
        ))}
      </Block>

      <Block id="audience" label={t("licensing.audience.label")} heading={t("licensing.audience.heading")}>
        <Lines items={list<string>("licensing.audience.items")} />
      </Block>

      <Block id="get" label={t("licensing.get.label")} heading={t("licensing.get.heading")}>
        <Entries items={list<Entry>("licensing.get.items")} />
        <h3>{t("licensing.get.coversHeading")}</h3>
        <Lines items={list<string>("licensing.get.covers")} />
        <p>{t("licensing.get.audit")}</p>
      </Block>

      <Block id="steps" label={t("licensing.steps.label")} heading={t("licensing.steps.heading")}>
        <Steps items={list<Entry>("licensing.steps.items")} />
      </Block>

      <Block id="roles" label={t("licensing.roles.label")} heading={t("licensing.roles.heading")}>
        <div className="role-columns">
          {list<{ title: string; items: string[] }>("licensing.roles.columns").map(({ title, items }) => (
            <div key={title}>
              <h3>{title}</h3>
              <Lines items={items} />
            </div>
          ))}
        </div>
        <p>{t("licensing.roles.note")}</p>
      </Block>

      <Block id="nyansa" label={t("licensing.nyansa.label")} heading={t("licensing.nyansa.heading")}>
        <p>{t("licensing.nyansa.body")}</p>
        <div className="hero-actions">
          <a className="market-cta secondary" href="https://nyansa.sereel.com">
            {t("licensing.nyansa.link")}
          </a>
        </div>
      </Block>

      <Closing heading={t("licensing.closing.heading")} cta={t("licensing.hero.cta")} />
    </main>
  );
};
