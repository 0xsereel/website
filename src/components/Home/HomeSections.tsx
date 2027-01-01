import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useLang } from "../../i18n/LanguageProvider";
import { SignerImage } from "../Brand/SignerImage";

export const SignerShowcase = () => {
  const { t } = useTranslation();
  const { localize } = useLang();
  return (
    <section className="marketing-section signer-section" aria-labelledby="signer-title">
      <div className="wrap signer-grid">
        <SignerImage />
        <div className="signer-copy">
          <h2 id="signer-title">{t("home.signer.heading")}</h2>
          <p>{t("home.signer.body")}</p>
          <div className="hero-actions">
            <Link className="market-cta secondary" to={localize("/contact")}>
              {t("home.signer.cta")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
