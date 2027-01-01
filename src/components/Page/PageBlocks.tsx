import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { useLang } from "../../i18n/LanguageProvider";

/** The type-and-rules blocks shared by the solution pages. */

export type Entry = { title: string; body: string };

export const PageHero = ({
  heading,
  body,
  cta,
  to,
  children,
}: {
  heading: string;
  body: string;
  cta: string;
  to: string;
  children?: ReactNode;
}) => {
  const { localize } = useLang();
  return (
    <section className={`page-hero solution-hero${children ? " has-media" : ""}`}>
      <div>
        <h1>{heading}</h1>
        <p className="lede">{body}</p>
        <div className="hero-actions">
          <Link className="market-cta primary" to={localize(to)}>
            {cta}
          </Link>
        </div>
      </div>
      {children}
    </section>
  );
};

export const Block = ({
  id,
  heading,
  children,
}: {
  id: string;
  heading: string;
  children?: ReactNode;
}) => (
  <section className="block" id={id} aria-labelledby={`${id}-heading`}>
    <header>
      <h2 id={`${id}-heading`}>{heading}</h2>
    </header>
    <div className="block-body">{children}</div>
  </section>
);

export const Lines = ({ items }: { items: string[] }) => (
  <ul className="rule-list">
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

export const Entries = ({ items }: { items: Entry[] }) => (
  <ul className="entry-list">
    {items.map(({ title, body }) => (
      <li key={title}>
        <h3>{title}</h3>
        <p>{body}</p>
      </li>
    ))}
  </ul>
);

export const Paragraphs = ({ items }: { items: string[] }) =>
  items.map((text) => <p key={text}>{text}</p>);

export const Steps = ({ items }: { items: string[] }) => (
  <ol className="step-list">
    {items.map((item) => (
      <li key={item}>
        <p>{item}</p>
      </li>
    ))}
  </ol>
);

export const Closing = ({
  heading,
  body,
  cta,
  children,
}: {
  heading: string;
  body?: string;
  cta: string;
  children?: ReactNode;
}) => {
  const { localize } = useLang();
  return (
    <section className="closing" aria-labelledby="closing-heading">
      <h2 id="closing-heading">{heading}</h2>
      {body && <p>{body}</p>}
      <div className="hero-actions">
        <Link className="market-cta primary" to={localize("/contact")}>
          {cta}
        </Link>
      </div>
      {children}
    </section>
  );
};
