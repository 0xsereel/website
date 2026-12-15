import { useTranslation } from "react-i18next";
import { FileLock2, Fingerprint, UserLock, type LucideIcon } from "lucide-react";
import { VERTICALS } from "../Verticals/verticals";
import { VerifiedCard } from "../Verified/VerifiedCard";

/** The three takeaways the logo's petals point at (encrypt, sign, tokenize), shared by the animated and static story. */

export const IssuePanel = () => {
  const { t } = useTranslation();
  return (
    <div className="story-panel-body">
      <span className="story-eyebrow mono lit">{t("home.story.issue.eyebrow")}</span>
      <h2>{t("home.story.issue.heading")}</h2>
      <p>{t("home.story.issue.body")}</p>
      <ul className="vertical-tiles">
        {VERTICALS.map(({ key, icon: Icon }) => (
          <li key={key}>
            <div className="vertical-tile">
              <span className="vertical-tile-icon">
                <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
              </span>
              <strong>{t(`verticals.items.${key}.name`)}</strong>
              <small>{t(`verticals.items.${key}.line`)}</small>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export const CheckPanel = () => {
  const { t } = useTranslation();
  return (
    <div className="story-panel-body is-check">
      <div>
        <span className="story-eyebrow mono lit">{t("home.story.check.eyebrow")}</span>
        <h2>{t("home.story.check.heading")}</h2>
        <p>{t("home.story.check.body")}</p>
      </div>
      <VerifiedCard showNote={false} showSample={false} />
    </div>
  );
};

const ENCRYPTED: { key: string; icon: LucideIcon }[] = [
  { key: "records", icon: UserLock },
  { key: "documents", icon: FileLock2 },
  { key: "keys", icon: Fingerprint },
];

export const EncryptPanel = () => {
  const { t } = useTranslation();
  return (
    <div className="story-panel-body">
      <span className="story-eyebrow mono lit">{t("home.story.encrypt.eyebrow")}</span>
      <h2>{t("home.story.encrypt.heading")}</h2>
      <p>{t("home.story.encrypt.body")}</p>
      <ul className="settle-tiles">
        {ENCRYPTED.map(({ key, icon: Icon }) => (
          <li key={key} className="settle-tile">
            <span className="vertical-tile-icon">
              <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
            </span>
            <strong>{t(`home.story.encrypt.items.${key}.title`)}</strong>
            <small>{t(`home.story.encrypt.items.${key}.line`)}</small>
          </li>
        ))}
      </ul>
    </div>
  );
};
