"use client";

import { useState } from "react";
import Container from "../../../../Layout/container";

const basicRequirements = [
  "Beneficiary’s Statement",
  "Death Certificate",
  "Valid ID of the Beneficiary/ies",
  "Proof of account",
];

const conditionalRequirements = [
  {
    title: "If death occurred at the hospital during confinement:",
    items: [
      "Death Claim Form (Attending Physician's Statement)",
      "Complete Medical Records of Insured (copy of actual admitting history, discharge summary, and all laboratory or workup results of inpatient or outpatient consultation from clinics or hospitals)",
    ],
  },
  {
    title: "If cause of death is due to accident or violent incident:",
    items: [
      "Police Report",
      "Death Claim Form (Attending Physician's Statement) (only if the claim is within two years from policy effective date)",
    ],
  },
  {
    title: "If death happened abroad:",
    items: [
      "Report of Death issued by the Philippine Embassy, Consulate, or apostilled documents.",
      "All documents related to the claim coming from abroad should be duly authenticated by the Philippine Embassy or Consulate nearest the residence of the claimant.",
      "All documents must be translated into English.",
    ],
  },
  {
    title: "If any of the beneficiaries had passed away:",
    items: [
      "Philippine Statistics Authority (PSA) or Local Civil Registry-issued Death Certificate",
    ],
  },
  {
    title: "If spouse is beneficiary:",
    items: ["Marriage Certificate"],
  },
  {
    title: "If beneficiary is a minor:",
    items: [
      "Philippine Statistics Authority (PSA) or Local Civil Registry-issued Birth Certificate of the child",
      "Notarized Affidavit of Legal Guardianship along with valid ID of the Legal Guardian (if insurance share of minor is less than or equal to Php 500,000)",
    ],
  },
  {
    title: "If claimant is a representative of beneficiary:",
    items: ["Special Power of Attorney (SPA)"],
  },
];

const process = [
  {
    number: "1",
    title: "Submit Complete Requirements",
    description:
      "Download and fill out the Claim Form. Send the necessary documents to our office.",
  },
  {
    number: "2",
    title: "Your Request Will Be Processed",
    description:
      "Once we receive your documents, an evaluation will be done. You will receive an update within five (5) working days.",
  },
  {
    number: "3",
    title: "Expect to Hear From Us",
    description:
      "We will advise you if your claim request needs additional documents, or if your application is approved or declined.",
  },
  {
    number: "4",
    title: "Receive Your Payout",
    description:
      "Once approved, you will receive your claims payout through your preferred payment method.",
  },
];

// Hero navigation links
const navLinks = [
  { id: "claims-process", label: "Claims Process" },
  { id: "required-documents", label: "Required Documents" },
  { id: "contact-claims", label: "Contact Us" },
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
      telephone: ["+63-916-516-2548", "+63-53-832-1782", "+63-53-832-3567"],
      address: {
        "@type": "PostalAddress",
        streetAddress: "121 Independencia St. Brgy. 51",
        addressLocality: "Tacloban City",
        postalCode: "6500",
        addressCountry: "PH",
      },
    },
    {
      "@type": "HowTo",
      name: "How to file a life insurance claim with MAXIN",
      description:
        "A simple four-step guide to filing a life insurance claim, preparing the required documents, and receiving your benefits.",
      step: process.map((step, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        name: step.title,
        text: step.description,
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

const CheckIcon = ({ className = "h-5 w-5" }) => (
  <svg {...iconProps} className={className}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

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

const ListIcon = ({ className = "h-5 w-5" }) => (
  <svg {...iconProps} className={className}>
    <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />
  </svg>
);

/* ---------- Shared styles ---------- */
const sectionClass = "scroll-mt-24";
const eyebrowClass =
  "text-sm font-semibold uppercase tracking-widest text-[#1d4e9e]";
const h2Class =
  "mt-2 text-2xl font-bold tracking-tight text-slate-900 md:text-3xl";
const leadClass = "mt-3 max-w-2xl text-base text-slate-600 md:text-lg";
const cardClass =
  "rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md";

const navBaseClass =
  "rounded-full px-5 py-2.5 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4e9e] focus-visible:ring-offset-2";
const navActiveClass =
  "border border-[#1d4e9e] bg-[#1d4e9e] text-white shadow-sm hover:bg-[#163c7a]";
const navIdleClass =
  "border border-[#cfdaee] bg-white text-[#1d4e9e] hover:bg-[#eaf2fd]";

export default function LifeClaims() {
  const [activeLink, setActiveLink] = useState(navLinks[0].id);

  return (
    <section
      id="life-claims"
      aria-labelledby="life-claims-heading"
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
              id="life-claims-heading"
              className="mt-6 text-3xl font-extrabold tracking-tight text-slate-900 md:text-5xl"
            >
              Life Insurance <span className="text-[#1d4e9e]">Claims</span>
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 md:text-lg">
              Filing a claim during a difficult time should be simple. Here is
              everything you need to know: the steps, the documents, and who to
              call.
            </p>

            <dl className="mx-auto mt-10 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-white/60 bg-white/80 p-4 shadow-sm backdrop-blur">
                <dt className="flex items-center justify-center gap-2 text-sm text-slate-500">
                  <ListIcon className="h-4 w-4" /> Simple process
                </dt>
                <dd className="mt-1 text-lg font-bold text-slate-900">
                  4 easy steps
                </dd>
              </div>
              <div className="rounded-xl border border-white/60 bg-white/80 p-4 shadow-sm backdrop-blur">
                <dt className="flex items-center justify-center gap-2 text-sm text-slate-500">
                  <ClockIcon className="h-4 w-4" /> Status update
                </dt>
                <dd className="mt-1 text-lg font-bold text-slate-900">
                  Within 5 working days
                </dd>
              </div>
              <div className="rounded-xl border border-white/60 bg-white/80 p-4 shadow-sm backdrop-blur">
                <dt className="flex items-center justify-center gap-2 text-sm text-slate-500">
                  <FileIcon className="h-4 w-4" /> Requirements
                </dt>
                <dd className="mt-1 text-lg font-bold text-slate-900">
                  Basic + case-specific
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
          {/* ================= CLAIMS PROCESS ================= */}
          <section
            id="claims-process"
            aria-labelledby="claims-process-heading"
            className={sectionClass}
          >
            <p className={eyebrowClass}>Step by step</p>
            <h2 id="claims-process-heading" className={h2Class}>
              Claims Process
            </h2>
            <p className={leadClass}>
              Follow these four simple steps to process your claim.
            </p>

            <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {process.map((step) => (
                <li key={step.number} className={`${cardClass} relative`}>
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1d4e9e] text-lg font-bold text-white shadow-md">
                    {step.number}
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-slate-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-slate-600">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          {/* ================= REQUIRED DOCUMENTS ================= */}
          <section
            id="required-documents"
            aria-labelledby="required-documents-heading"
            className={sectionClass}
          >
            <p className={eyebrowClass}>Checklist</p>
            <h2 id="required-documents-heading" className={h2Class}>
              Required Documents
            </h2>
            <p className={leadClass}>
              Prepare the following documents to facilitate your insurance claim
              application.
            </p>

            {/* Basic */}
            <div className="mt-10 rounded-2xl border border-[#cfdaee] bg-[#f3f8fe] p-6 md:p-8">
              <h3 className="text-xl font-bold text-slate-900">
                Basic Requirements
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Needed for every claim.
              </p>

              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {basicRequirements.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1d4e9e] text-white">
                      <CheckIcon className="h-4 w-4" />
                    </span>
                    <span className="text-[16px] font-medium text-slate-900">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Conditional */}
            <div className="mt-12">
              <h3 className="text-xl font-bold text-slate-900">
                Conditional Requirements
              </h3>
              <p className="mt-1 text-slate-600">
                Submit additional requirements appropriate to your case.
              </p>

              <div className="mt-6 grid gap-6 md:grid-cols-2">
                {conditionalRequirements.map((group) => (
                  <article key={group.title} className={cardClass}>
                    <h4 className="border-l-4 border-[#1d4e9e] pl-3 text-[17px] font-bold leading-snug text-slate-900">
                      {group.title}
                    </h4>
                    <ul className="mt-4 space-y-3">
                      {group.items.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#d6e6fb] text-[#1d4e9e]">
                            <CheckIcon className="h-3.5 w-3.5" />
                          </span>
                          <span className="text-[15px] leading-relaxed text-slate-700">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* ================= CONTACT ================= */}
          <section
            id="contact-claims"
            aria-labelledby="contact-claims-heading"
            className={sectionClass}
          >
            <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#1d4e9e] to-[#12346b] p-8 text-white shadow-lg md:p-12">
              <p className="text-sm font-semibold uppercase tracking-widest text-sky-200">
                We’re here to help
              </p>
              <h2
                id="contact-claims-heading"
                className="mt-2 text-2xl font-bold tracking-tight md:text-3xl"
              >
                Contact Information
              </h2>
              <p className="mt-3 max-w-2xl text-base text-sky-100 md:text-lg">
                For questions and assistance regarding your insurance claims,
                please contact our office.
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
                        href="tel:+639165162548"
                        className="font-medium text-white underline-offset-4 hover:underline"
                      >
                        +63 916 516 2548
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

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="tel:+639165162548"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#1d4e9e] shadow-sm transition hover:bg-sky-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1d4e9e]"
                >
                  <PhoneIcon className="h-4 w-4" /> Call now
                </a>
                <a
                  href="mailto:maxin.machicagroup@gmail.com"
                  className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1d4e9e]"
                >
                  <MailIcon className="h-4 w-4" /> Send an email
                </a>
              </div>
            </div>
          </section>
        </div>
      </Container>
    </section>
  );
}