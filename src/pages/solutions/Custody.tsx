import { useTranslation } from "react-i18next";
import { ArrowUpRight } from "lucide-react";
import { SEO, generateServiceSchema } from "../../components/SEO";
import { useLang } from "../../i18n/LanguageProvider";
import { SignerImage } from "../../components/Brand/SignerImage";
import { Block, Closing, Entries, PageHero, Paragraphs, Steps, type Entry } from "../../components/Page/PageBlocks";

const NIST_NOTICE = "https://csrc.nist.gov/News/2026/accelerating-cryptographic-algorithm-transition";

export const Custody = () => {
  const { t } = useTranslation();
  const { localize } = useLang();
  const list = <T,>(key: string) => t(key, { returnObjects: true }) as T[];

  return (
    <main className="wrap inner-page">
      <SEO
        title={t("custody.seo.title")}
        description={t("custody.seo.description")}
        canonical={localize("/solutions/custody")}
        hreflangPath="/solutions/custody"
        structuredData={[
          generateServiceSchema({
            name: t("custody.seo.title"),
            description: t("custody.seo.description"),
            serviceType: "Custody technology",
          }),
        ]}
      />
      <PageHero
        heading={t("custody.hero.heading")}
        body={t("custody.hero.body")}
        cta={t("custody.hero.cta")}
        to="/contact"
      >
        <SignerImage eager />
      </PageHero>

      <Block id="audience" heading={t("custody.audience.heading")}>
        <Paragraphs items={list<string>("custody.audience.paragraphs")} />
      </Block>

      <Block id="problem" heading={t("custody.problem.heading")}>
        <Paragraphs items={list<string>("custody.problem.paragraphs")} />
        <a className="text-link" href={NIST_NOTICE} target="_blank" rel="noopener noreferrer">
          {t("custody.problem.link")} <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </Block>

      <Block id="get" heading={t("custody.get.heading")}>
        <Entries items={list<Entry>("custody.get.items")} />
      </Block>

      <Block id="networks" heading={t("custody.networks.heading")}>
        <p>{t("custody.networks.body")}</p>
        <table className="network-table" aria-labelledby="networks-heading">
          <thead className="sr-only">
            <tr>
              <th scope="col">{t("custody.networks.columns.network")}</th>
              <th scope="col">{t("custody.networks.columns.status")}</th>
            </tr>
          </thead>
          <tbody>
            {list<{ network: string; status: string }>("custody.networks.rows").map(({ network, status }) => (
              <tr key={network}>
                <th scope="row">{network}</th>
                <td>{status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Block>

      <Block id="steps" heading={t("custody.steps.heading")}>
        <Steps items={list<string>("custody.steps.items")} />
      </Block>

      <Block id="roles" heading={t("custody.roles.heading")}>
        <p>{t("custody.roles.body")}</p>
      </Block>

      <Closing heading={t("custody.closing.heading")} cta={t("custody.closing.cta")} />
    </main>
  );
};
