import { useTranslation } from "react-i18next";
import { Activity, Check, FolderOpen, Landmark, ShieldCheck, Tags, UserCheck, type LucideIcon } from "lucide-react";
import { ReportingFlow } from "../Verified/ReportingFlow";
import { ListingsAccessForm } from "../Forms/ListingsAccessForm";

const BENEFITS: { key: string; icon: LucideIcon }[] = [
  { key: "compliant", icon: ShieldCheck },
  { key: "reporting", icon: Activity },
  { key: "pricing", icon: Tags },
  { key: "custodians", icon: Landmark },
  { key: "access", icon: UserCheck },
  { key: "documents", icon: FolderOpen },
];

/** The hardware key: a picture of the closed device, so managers see what they get before the allocator section. */
export const SignerShowcase = () => {
  const { t } = useTranslation();
  const points = t("home.signer.points", { returnObjects: true }) as string[];
  return (
    <section className="marketing-section signer-section" aria-labelledby="signer-title">
      <div className="wrap signer-grid">
        <div className="signer-media">
          <img
            src="/images/Signer/sereel-signer.webp"
            srcSet="/images/Signer/sereel-signer-800.webp 800w, /images/Signer/sereel-signer.webp 1600w"
            sizes="(max-width: 900px) 100vw, 55vw"
            width={1600}
            height={1000}
            alt={t("home.signer.alt")}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="signer-copy">
          <span className="story-eyebrow mono lit">{t("home.signer.eyebrow")}</span>
          <h2 id="signer-title">{t("home.signer.heading")}</h2>
          <p>{t("home.signer.body")}</p>
          <ul className="signer-points">
            {points.map((point) => (
              <li key={point}>
                <Check size={16} strokeWidth={2} aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export const Benefits = () => {
  const { t } = useTranslation();
  return (
    <section className="marketing-section wrap" aria-labelledby="benefits-title">
      <div className="section-copy compact">
        <h2 id="benefits-title">{t("home.benefits.heading")}</h2>
      </div>
      <ul className="benefit-grid">
        {BENEFITS.map(({ key, icon: Icon }) => (
          <li key={key} className="benefit-tile">
            <span className="benefit-icon">
              <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
            </span>
            <strong>{t(`home.benefits.items.${key}.title`)}</strong>
            <small>{t(`home.benefits.items.${key}.line`)}</small>
          </li>
        ))}
      </ul>
    </section>
  );
};

export const ReportingSection = () => {
  const { t } = useTranslation();
  return (
    <section className="marketing-section reporting-section" aria-labelledby="reporting-title">
      <div className="wrap">
        <div className="section-copy compact">
          <h2 id="reporting-title">{t("home.flow.heading")}</h2>
        </div>
        <ReportingFlow />
      </div>
    </section>
  );
};

export const ListingsBand = () => {
  const { t } = useTranslation();
  return (
    <section className="listings-band" id="view-listings" aria-labelledby="listings-band-title">
      <div className="wrap listings-band-grid">
        <div>
          <h2 id="listings-band-title">{t("home.listingsBand.heading")}</h2>
          <p>{t("home.listingsBand.lede")}</p>
        </div>
        <ListingsAccessForm compact />
      </div>
    </section>
  );
};
