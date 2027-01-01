import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { SEO } from "../../SEO";
import { useLang } from "../../../i18n/LanguageProvider";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQSection {
  title: string;
  items: FAQItem[];
}

export const FAQ = () => {
  const { t } = useTranslation();
  const { localize } = useLang();

  const faqSections = t("faq.groups", { returnObjects: true }) as FAQSection[];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqSections
      .flatMap((section) => section.items)
      .map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
  };

  return (
    <>
      <SEO
        title={t("faq.seo.title")}
        description={t("faq.seo.description")}
        canonical={localize("/faq")}
        hreflangPath="/faq"
        structuredData={faqSchema}
      />
      <main className="wrap">
        <section className="page-hero">
          <h1>{t("faq.heading")}</h1>
          <p className="lede">{t("faq.lede")}</p>
        </section>

        {faqSections.map((section, sectionIndex) => (
          <section
            key={sectionIndex}
            className="faq"
            style={{ paddingTop: sectionIndex === 0 ? "64px" : "0" }}
          >
            {/* Category heading */}
            <motion.div
              className="mono eyebrow"
              style={{ marginBottom: "0", paddingBottom: "0" }}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              viewport={{ once: true }}
            >
              <h2 className="lit">{section.title}</h2>
            </motion.div>

            <div className="list">
              {section.items.map((faq, index) => (
                <motion.details
                  key={index}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: index * 0.06 }}
                  viewport={{ once: true }}
                >
                  <summary>
                    {faq.question}
                    <span className="plus">+</span>
                  </summary>
                  <div className="a">{faq.answer}</div>
                </motion.details>
              ))}
            </div>
          </section>
        ))}
      </main>

      {/* CTA */}
      <section className="section">
        <div className="wrap">
          <div className="end">
            <div className="card">
              <h2>{t("faq.cta.heading")}</h2>
              <div className="row">
                <p
                  style={{
                    color: "rgba(247, 248, 244, 0.75)",
                    position: "relative",
                    fontSize: "17px",
                    lineHeight: "1.6",
                    maxWidth: "48ch",
                  }}
                >
                  {t("faq.cta.description")}
                </p>
                <Link to={localize("/contact")} className="pill lg">
                  <span className="dot" />
                  {t("faq.cta.button")}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
