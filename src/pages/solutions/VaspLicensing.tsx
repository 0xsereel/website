import { Link } from "react-router-dom";
import { Check, ClipboardList, FileSignature, ListChecks, Route, Send, MessagesSquare, X } from "lucide-react";
import { SEO, generateServiceSchema } from "../../components/SEO";

// English only, like the blog: the audience is firms applying in Kenya.
const TITLE = "Kenya VASP licence application support";
const DESCRIPTION =
  "Sereel helps firms applying for a Kenyan VASP licence: a paid gap assessment, then the technical half of the application, alongside your own lawyers.";

const AUDIENCE = [
  "You provide virtual asset services in or from Kenya, or plan to",
  "You intend to apply for a licence, or have already started",
  "You have a lawyer on the application, or will appoint one",
  "You can fund the work to get ready. Most licence categories also require minimum paid-up and liquid capital, and the amount depends on the category",
];

const DELIVERABLES = [
  {
    icon: ClipboardList,
    title: "Gap assessment",
    body: "This comes first and is paid. It is a written list of what stands between your firm and a licence application.",
  },
  {
    icon: Route,
    title: "A plan to close each gap",
    body: "The plan says what has to change for each gap, who does it and in what order.",
  },
  {
    icon: FileSignature,
    title: "The technical half of the application",
    body: "The documents on your systems and controls, prepared with your lawyers so they match the legal half.",
  },
];

const TECHNICAL_TOPICS = [
  "ICT systems and how they are run",
  "Cybersecurity",
  "Safeguarding of client assets, where you hold them",
  "Anti-money laundering, counter terrorism and proliferation financing controls, including transaction monitoring",
  "Business continuity and disaster recovery",
  "Data protection",
  "Record keeping",
];

const STEPS = [
  { icon: MessagesSquare, title: "First conversation", body: "You tell us what your firm does and where the application stands." },
  { icon: ClipboardList, title: "Gap assessment", body: "We review your systems, controls and documents, then give you the gaps and the plan." },
  { icon: ListChecks, title: "Close the gaps", body: "Your team makes the changes in the plan." },
  { icon: FileSignature, title: "Technical half", body: "We draft the technical documents with your team and your lawyers." },
  { icon: Send, title: "You apply", body: "Your firm submits the application. The regulator decides." },
];

const ROLES = [
  {
    title: "Sereel",
    items: [
      "Runs the gap assessment",
      "Writes the plan to close the gaps",
      "Prepares the technical half of the application",
      "Works with your lawyer so the technical and legal parts agree",
    ],
  },
  {
    title: "Your lawyer",
    items: [
      "Gives the legal advice",
      "Confirms which licence you need",
      "Prepares the legal half of the application",
      "Handles legal questions from the regulator",
    ],
  },
];

const NOT_INCLUDED = [
  "Legal advice. Sereel does not give any.",
  "A promise of a licence or approval. The regulator decides.",
  "Any capital your firm needs to hold",
  "Independent audits, penetration tests or certifications",
];

export const VaspLicensing = () => (
  <main className="wrap inner-page">
    <SEO
      title={TITLE}
      description={DESCRIPTION}
      canonical="/solutions/vasp-licensing"
      structuredData={[
        generateServiceSchema({
          name: TITLE,
          description: DESCRIPTION,
          serviceType: "Licence application support",
          areaServed: "Kenya",
        }),
      ]}
    />

    <section className="page-hero">
      <div className="mono eyebrow lit">[ Solutions · Kenya VASP licensing ]</div>
      <h1>Operate, grow volume and take on institutional clients in Kenya</h1>
      <p className="lede">
        To do that as a virtual asset firm, you need a licence. Sereel helps you get your application ready. We find
        what is missing, then prepare the technical half with your lawyers.
      </p>
      <div className="hero-actions">
        <Link className="market-cta primary" to="/contact">
          Ask about a gap assessment
        </Link>
      </div>
    </section>

    <section className="section" aria-labelledby="audience-heading">
      <div className="sec-head">
        <div>
          <div className="mono eyebrow lit">[ Who it is for ]</div>
          <h2 id="audience-heading">Firms applying for a VASP licence in Kenya</h2>
        </div>
      </div>
      <ul className="means-list">
        {AUDIENCE.map((item) => (
          <li key={item}>
            <Check size={16} aria-hidden="true" /> {item}
          </li>
        ))}
      </ul>
    </section>

    <section className="section" aria-labelledby="deliverables-heading">
      <div className="sec-head">
        <div>
          <div className="mono eyebrow lit">[ What you get ]</div>
          <h2 id="deliverables-heading">A gap list, a plan and the technical half</h2>
        </div>
      </div>
      <ul className="benefit-grid">
        {DELIVERABLES.map(({ icon: Icon, title, body }) => (
          <li key={title} className="benefit-tile">
            <span className="benefit-icon">
              <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
            </span>
            <strong>{title}</strong>
            <small>{body}</small>
          </li>
        ))}
      </ul>
      <h3 style={{ margin: "40px 0 14px" }}>What the technical half covers</h3>
      <ul className="means-list">
        {TECHNICAL_TOPICS.map((item) => (
          <li key={item}>
            <Check size={16} aria-hidden="true" /> {item}
          </li>
        ))}
      </ul>
      <p style={{ marginTop: 20 }}>
        Your application also needs an independent information systems audit, including a vulnerability assessment and
        penetration test. Sereel does not provide these.
      </p>
    </section>

    <section className="section" aria-labelledby="steps-heading">
      <div className="sec-head">
        <div>
          <div className="mono eyebrow lit">[ How it works ]</div>
          <h2 id="steps-heading">From first conversation to application</h2>
        </div>
      </div>
      <ol className="access-steps">
        {STEPS.map(({ icon: Icon, title, body }, index) => (
          <li key={title}>
            <span className="access-step-icon">
              <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
            </span>
            <span className="mono" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <strong>{title}</strong>
            <small>{body}</small>
          </li>
        ))}
      </ol>
    </section>

    <section className="section" aria-labelledby="roles-heading">
      <div className="sec-head">
        <div>
          <div className="mono eyebrow lit">[ Who does what ]</div>
          <h2 id="roles-heading">What Sereel does and what your lawyer does</h2>
        </div>
      </div>
      <div className="means-grid">
        {ROLES.map(({ title, items }) => (
          <div key={title}>
            <h3>{title}</h3>
            <ul className="means-list">
              {items.map((item) => (
                <li key={item}>
                  <Check size={16} aria-hidden="true" /> {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>

    <section className="section" aria-labelledby="nyansa-heading">
      <div className="sec-head">
        <div>
          <div className="mono eyebrow lit">[ Nyansa ]</div>
          <h2 id="nyansa-heading">Sereel's compliance engineer</h2>
        </div>
      </div>
      <p>
        Nyansa is Sereel's compliance engineer for different VASP jurisdictions. Kenya is first. South Africa, Nigeria,
        Ghana and Rwanda are in preparation.
      </p>
      <div className="hero-actions">
        <a className="market-cta secondary" href="https://nyansa.sereel.com">
          Visit the Nyansa site
        </a>
      </div>
    </section>

    <section className="section" aria-labelledby="not-heading">
      <div className="sec-head">
        <div>
          <div className="mono eyebrow lit">[ Not included ]</div>
          <h2 id="not-heading">What this does not cover</h2>
        </div>
      </div>
      <ul className="means-list is-not">
        {NOT_INCLUDED.map((item) => (
          <li key={item}>
            <X size={16} aria-hidden="true" /> {item}
          </li>
        ))}
      </ul>
    </section>

    <section className="section" aria-labelledby="start-heading">
      <div className="sec-head">
        <div>
          <div className="mono eyebrow lit">[ Start ]</div>
          <h2 id="start-heading">Start with the gap assessment</h2>
        </div>
      </div>
      <div className="hero-actions">
        <Link className="market-cta primary" to="/contact">
          Ask about a gap assessment
        </Link>
      </div>
    </section>
  </main>
);
