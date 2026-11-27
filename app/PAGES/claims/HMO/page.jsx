"use client";

import { useState } from "react";
import Container from "../../../../Layout/container";

const reminders = [
  "Reimbursements must be filed within 30 days from the date of availment or date of discharge. Otherwise, the reimbursement will be forfeited.",
  "Not all procedures may be reimbursed (i.e. consultations, dental are not reimbursable).",
  "Reimbursements are only allowed for emergency cases availed at non-accredited hospitals/clinics.",
];

const documents = [
  "Duly Accomplished (CIF) Customer Information Form.",
  "Filled-out Claims Reimbursement Form",
  "Medical Certificate indicating the diagnosis and procedure(s) done (if any)",
  "Original BIR-registered Official Receipt(s) / Sales Invoice with TIN",
  "Statement of Account (summary of hospital bill charges)",
  "Charge slips or detailed itemized breakdown of charges (charges per item paid)",
  "Police report for cases of assault or vehicular accidents",
  "Operative report for surgical cases",
  "Clinical Abstract / History",
  "Certification of non-availability of medicines for hospital pharmacy and original prescriptions signed by the attending physician (for IP medicines bought outside the hospital)",
];

// Hero navigation links
const navLinks = [
  { id: "hmo-reminders", label: "Important Reminders" },
  { id: "hmo-documents", label: "Required Documents" },
  { id: "hmo-contact", label: "Where to Submit" },
];

// Structured data for search engines
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "InsuranceAgency",
      name: "MAXIN Insurance Agency",
      description:
        "Life, non-life, HMO and investment solutions in Tacloban City, Philippines.",
      email: "maxin.machicagroup@gmail.com",
      telephone: ["+63-917-867-6837", "+63-53-832-1782", "+63-53-832-3567"],
      address: {
        "@type": "PostalAddress",
        streetAddress: "121 Independencia St. Brgy. 51",
        addressLocality: "Tacloban City",
        postalCode: "6500",
        addressCountry: "PH",
      },
    },
    {
      "@type": "ItemList",
      name: "Required documents for HMO reimbursement claims",
      description:
        "Documents members must submit when filing an HMO reimbursement claim with MAXIN.",
      itemListOrder: "https://schema.org/ItemListUnordered",
      numberOfItems: documents.length,
      itemListElement: documents.map((doc, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: doc,
      })),
    },
  ],
};

/* ---------- Icons (inline SVG, no dependencies) ---------- */
const iconProps = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true",
};

const PinIcon = ({ className = "h-6 w-6" }) => (
  <svg {...iconProps} className={className}>
    <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const PhoneIcon = ({ className = "h-6 w-6" }) => (
  <svg {...iconProps} className={className}>
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8.1 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z" />
  </svg>
);

const MailIcon = ({ className = "h-6 w-6" }) => (
  <svg {...iconProps} className={className}>
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-10 6L2 7" />
  </svg>
);

const ClockIcon = ({ className = "h-5 w-5" }) => (
  <svg {...iconProps} className={className}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 6v6l4 2" />
  </svg>
);

const FileIcon = ({ className = "h-5 w-5" }) => (
  <svg {...iconProps} className={className}>
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
    <path d="M14 2v6h6" />
  </svg>
);

const AlertIcon = ({ className = "h-5 w-5" }) => (
  <svg {...iconProps} className={className}>
    <path d="m21.7 18-8-14a2 2 0 0 0-3.4 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3Z" />
    <path d="M12 9v4M12 17h.01" />
  </svg>
);

const HospitalIcon = ({ className = "h-5 w-5" }) => (
  <svg {...iconProps} className={className}>
    <path d="M12 6v4M10 8h4" />
    <path d="M5 21V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v14" />
    <path d="M3 21h18M10 21v-4h4v4" />
  </svg>
);

/* ---------- Shared styles ---------- */
const sectionClass = "scroll-mt-24";
const eyebrowClass =
  "text-sm font-semibold uppercase tracking-widest text-[#1d4e9e]";
const h2Class =
  "mt-2 text-2xl font-bold tracking-tight text-slate-900 md:text-3xl";
const leadClass = "mt-3 max-w-2xl text-base text-slate-600 md:text-lg";

const navBaseClass =
  "rounded-full px-5 py-2.5 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1a9cc4] focus-visible:ring-offset-2";
const navActiveClass =
  "border border-[#1a9cc4] bg-[#1a9cc4] text-white shadow-sm hover:bg-[#1a9cc4] hover:text-white";
const navIdleClass =
  "border border-[#cfdaee] bg-white text-[#1d4e9e] hover:border-[#1a9cc4] hover:bg-[#1a9cc4] hover:text-white";

export default function HmoClaims() {
  const [activeLink, setActiveLink] = useState(navLinks[0].id);

  return (
    <section
      id="hmo-claims"
      aria-labelledby="hmo-claims-heading"
      className="w-full bg-white"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      {/* ================= HERO ================= */}
      <header className="relative overflow-hidden bg-gradient-to-br from-[#eaf2fd] via-white to-[#d6e6fb]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#1d4e9e]/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-sky-300/20 blur-3xl"
        />

        <Container>
          <div className="relative mx-auto max-w-5xl py-14 text-center md:py-20">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#cfdaee] bg-white px-4 py-1.5 text-sm font-medium text-[#1d4e9e] shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#1d4e9e]" />
              MAXIN Insurance Agency
            </span>

            <h1
              id="hmo-claims-heading"
              className="mt-6 text-3xl font-extrabold tracking-tight text-slate-900 md:text-5xl"
            >
              HMO <span className="text-[#1d4e9e]">Claims</span>
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 md:text-lg">
              Information and requirements for members filing reimbursement
              claims.
            </p>

            <dl className="mx-auto mt-10 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-white/60 bg-white/80 p-4 shadow-sm backdrop-blur">
                <dt className="flex items-center justify-center gap-2 text-sm text-slate-500">
                  <ClockIcon className="h-4 w-4" /> Filing deadline
                </dt>
                <dd className="mt-1 text-lg font-bold text-slate-900">
                  Within 30 days
                </dd>
              </div>
              <div className="rounded-xl border border-white/60 bg-white/80 p-4 shadow-sm backdrop-blur">
                <dt className="flex items-center justify-center gap-2 text-sm text-slate-500">
                  <HospitalIcon className="h-4 w-4" /> Eligible cases
                </dt>
                <dd className="mt-1 text-lg font-bold text-slate-900">
                  Emergency, non-accredited
                </dd>
              </div>
              <div className="rounded-xl border border-white/60 bg-white/80 p-4 shadow-sm backdrop-blur">
                <dt className="flex items-center justify-center gap-2 text-sm text-slate-500">
                  <FileIcon className="h-4 w-4" /> Documents
                </dt>
                <dd className="mt-1 text-lg font-bold text-slate-900">
                  {documents.length} items to submit
                </dd>
              </div>
            </dl>

            <nav
              aria-label="On this page"
              className="mt-8 flex flex-wrap items-center justify-center gap-3"
            >
              {navLinks.map(({ id, label }) => {
                const isActive = activeLink === id;
                return (
                  <a
                    key={id}
                    href={`#${id}`}
                    onClick={() => setActiveLink(id)}
                    aria-current={isActive ? "true" : undefined}
                    className={`${navBaseClass} ${
                      isActive ? navActiveClass : navIdleClass
                    }`}
                  >
                    {label}
                  </a>
                );
              })}
            </nav>
          </div>
        </Container>
      </header>

      <Container>
        <div className="mx-auto w-full max-w-6xl space-y-20 py-14 md:space-y-24 md:py-20">
          {/* ================= IMPORTANT REMINDERS ================= */}
          <section
            id="hmo-reminders"
            aria-labelledby="hmo-reminders-heading"
            className={sectionClass}
          >
            <p className={eyebrowClass}>Before you file</p>
            <h2 id="hmo-reminders-heading" className={h2Class}>
              Important Reminders
            </h2>
            <p className={leadClass}>
              Please read these carefully to avoid delays or a forfeited claim.
            </p>

            <ol className="mt-10 grid gap-6 md:grid-cols-3">
              {reminders.map((text, i) => (
                <li
                  key={text}
                  className="relative rounded-2xl border border-amber-200 bg-amber-50 p-6 shadow-sm"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                    <AlertIcon />
                  </span>
                  <p className="mt-4 text-sm font-semibold uppercase tracking-widest text-amber-700">
                    Reminder {i + 1}
                  </p>
                  <p className="mt-2 text-[15px] leading-relaxed text-slate-800">
                    {text}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          {/* ================= REQUIRED DOCUMENTS ================= */}
          <section
            id="hmo-documents"
            aria-labelledby="hmo-documents-heading"
            className={sectionClass}
          >
            <p className={eyebrowClass}>Checklist</p>
            <h2 id="hmo-documents-heading" className={h2Class}>
              Required Documents
            </h2>
            <p className={leadClass}>
              Members filing for reimbursement must submit the complete
              documents as follows:
            </p>

            <ol className="mt-10 grid gap-4 md:grid-cols-2">
              {documents.map((doc, i) => (
                <li
                  key={doc}
                  className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1a9cc4] text-sm font-bold uppercase text-white shadow-sm">
                    {String.fromCharCode(97 + i)}
                  </span>
                  <span className="pt-1 text-[15px] leading-relaxed text-slate-800">
                    {doc}
                  </span>
                </li>
              ))}
            </ol>
          </section>

          {/* ================= WHERE TO SUBMIT ================= */}
          <section
            id="hmo-contact"
            aria-labelledby="hmo-contact-heading"
            className={sectionClass}
          >
            <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#1d4e9e] to-[#12346b] p-12 text-white shadow-lg md:p-20">
              <p className="text-sm font-semibold uppercase tracking-widest text-sky-200">
                Submit your claim
              </p>
              <h2
                id="hmo-contact-heading"
                className="mt-2 text-2xl font-bold tracking-tight md:text-3xl"
              >
                Where to Submit
              </h2>
              <p className="mt-3 max-w-2xl text-base text-sky-100 md:text-lg">
                Submit the complete reimbursement documents to the following
                address or you may email.
              </p>

              <div className="mt-8 grid gap-4 md:grid-cols-3">
                {/* Visit */}
                <div className="rounded-2xl bg-white/10 p-5 ring-1 ring-white/20 backdrop-blur">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
                    <PinIcon />
                  </span>
                  <h3 className="mt-4 text-base font-bold">Visit our office</h3>
                  <address className="mt-2 text-[15px] not-italic leading-relaxed text-sky-100">
                    121 Independencia St. Brgy. 51, Tacloban City 6500
                  </address>
                </div>

                {/* Call */}
                <div className="rounded-2xl bg-white/10 p-5 ring-1 ring-white/20 backdrop-blur">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
                    <PhoneIcon />
                  </span>
                  <h3 className="mt-4 text-base font-bold">Call us</h3>
                  <ul className="mt-2 space-y-1 text-[15px] text-sky-100">
                    <li>
                      Mobile:{" "}
                      <a
                        href="tel:+639178676837"
                        className="font-medium text-white underline-offset-4 hover:underline"
                      >
                        +63 917 867 6837
                      </a>
                    </li>
                    <li>
                      Landline:{" "}
                      <a
                        href="tel:+63538321782"
                        className="font-medium text-white underline-offset-4 hover:underline"
                      >
                        +63 (53) 832-1782
                      </a>{" "}
                      |{" "}
                      <a
                        href="tel:+63538323567"
                        className="font-medium text-white underline-offset-4 hover:underline"
                      >
                        832-3567
                      </a>
                    </li>
                  </ul>
                </div>

                {/* Email */}
                <div className="rounded-2xl bg-white/10 p-5 ring-1 ring-white/20 backdrop-blur">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
                    <MailIcon />
                  </span>
                  <h3 className="mt-4 text-base font-bold">Email us</h3>
                  <a
                    href="mailto:maxin.machicagroup@gmail.com"
                    className="mt-2 inline-block break-all text-[15px] font-medium text-white underline-offset-4 hover:underline"
                  >
                    maxin.machicagroup@gmail.com
                  </a>
                </div>
              </div>

              
            </div>
          </section>
        </div>
      </Container>
    </section>
  );
}