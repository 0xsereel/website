import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useLang } from "../../i18n/LanguageProvider";
import { SOLUTION_LINKS } from "./navigationData";
import { track } from "../../utils/track";

// Open state is saved, not :hover, because touch Safari drops hover before the link's click.
export const SolutionsMenu = () => {
  const { t } = useTranslation();
  const { localize } = useLang();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    if (!open) return;
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (rootRef.current?.contains(document.activeElement)) triggerRef.current?.focus();
      setOpen(false);
    };
    document.addEventListener("pointerdown", closeOnOutsideClick);
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <div className="nav-menu" ref={rootRef}>
      <button
        ref={triggerRef}
        type="button"
        className="institutional-nav-trigger"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {t("nav.solutions")}
      </button>
      {open && (
        <ul>
          {SOLUTION_LINKS.map((link) => (
            <li key={link.key}>
              <NavLink to={localize(link.href)} onClick={() => {
                  if (link.key === "issuers") track("issuer_cta_click", { from: "nav" });
                  setOpen(false);
                }}
              >
                {t(`nav.${link.key}`)}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
