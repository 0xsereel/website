import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { SEO } from "../../components/SEO";
import { generateOrganizationSchema, generateWebSiteSchema } from "../../components/SEO/StructuredData";
import { useLang } from "../../i18n/LanguageProvider";
import { LogoStory } from "../../components/Home/LogoStory";
import { SignerShowcase } from "../../components/Home/HomeSections";
import { Credentials } from "../../components/Credentials/Credentials";
import { Block, Closing } from "../../components/Page/PageBlocks";

export const Home = () => {
  const { t } = useTranslation();
  const { localize } = useLang();

  return (
    <main className="marketing-page home-page">
      <SEO
        title={t("home.seo.title")}
        description={t("home.seo.description")}
        canonical={localize("/")}
        hreflangPath="/"
        structuredData={[generateOrganizationSchema(), generateWebSiteSchema()]}
      />
      <LogoStory />
      <SignerShowcase />
      <div className="wrap">
        <Block id="credentials" heading={t("home.credentials.heading")}>
          <Credentials />
        </Block>
        <Closing heading={t("home.closing.heading")} body={t("home.closing.body")} cta={t("home.closing.cta")}>
          <Link className="closing-investors" to={localize("/listings")}>
            {t("home.closing.investors")}
          </Link>
        </Closing>
      </div>
    </main>
  );
};
