import { useTranslation } from "react-i18next";

export const SignerImage = ({ eager = false }: { eager?: boolean }) => {
  const { t } = useTranslation();
  return (
    <div className="signer-media">
      <img
        src="/images/Signer/sereel-signer.webp"
        srcSet="/images/Signer/sereel-signer-800.webp 800w, /images/Signer/sereel-signer.webp 1600w"
        sizes="(max-width: 900px) 100vw, 55vw"
        width={1600}
        height={1000}
        alt={t("home.signer.alt")}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
      />
    </div>
  );
};
