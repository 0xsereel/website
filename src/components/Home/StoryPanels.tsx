import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowRight } from "lucide-react";
import { useLang } from "../../i18n/LanguageProvider";
import { SOLUTION_LINKS } from "../Header/navigationData";

/** One takeaway per petal of the mark, one petal per product. Shared by the animated and static story. */
export const ProductPanel = ({ product }: { product: (typeof SOLUTION_LINKS)[number] }) => {
  const { t } = useTranslation();
  const { localize } = useLang();
  const key = `home.story.${product.key}`;
  const facts = t(`${key}.facts`, { returnObjects: true }) as string[];

  return (
    <div className="story-panel-body">
      <span className="story-eyebrow mono lit">{t(`${key}.eyebrow`)}</span>
      <h2>{t(`${key}.heading`)}</h2>
      <p>{t(`${key}.body`)}</p>
      <ul className="rule-list">
        {facts.map((fact) => (
          <li key={fact}>{fact}</li>
        ))}
      </ul>
      <Link className="text-link" to={localize(product.href)}>
        {t(`${key}.link`)} <ArrowRight size={14} aria-hidden="true" />
      </Link>
    </div>
  );
};
