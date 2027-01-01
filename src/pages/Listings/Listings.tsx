import { useTranslation } from "react-i18next";
import { KeyRound, Mail, SearchCheck } from "lucide-react";
import { SEO } from "../../components/SEO";
import { useLang } from "../../i18n/LanguageProvider";
import { ListingsAccessForm } from "../../components/Forms/ListingsAccessForm";

const STEP_ICONS = [Mail, SearchCheck, KeyRound];

export const Listings = () => {
  const { t } = useTranslation();
  const { localize } = useLang();
  const steps = t("listings.steps", { returnObjects: true }) as string[];

  return (
    <main className="wrap inner-page">
      <SEO
        title={t("listings.seo.title")}
        description={t("listings.seo.description")}
        canonical={localize("/listings")}
        hreflangPath="/listings"
      />
      <section className="page-hero">
        <h1>{t("listings.heading")}</h1>
        <p className="lede">{t("listings.lede")}</p>
      </section>

      <section className="section">
        <ol className="access-steps">
          {steps.map((step, index) => {
            const Icon = STEP_ICONS[index];
            return (
              <li key={step}>
                <span className="access-step-icon">
                  <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <span className="mono">{String(index + 1).padStart(2, "0")}</span>
                <p>{step}</p>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="section">
        <ListingsAccessForm />
      </section>
    </main>
  );
};
