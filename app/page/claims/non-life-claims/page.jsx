"use client";

import { useState } from "react";
import {
  Flame,
  Car,
  Plane,
  Scale,
  Ship,
  FileSignature,
  HardHat,
  HeartPulse,
  Briefcase,
  ChevronDown,
  MapPin,
  Phone,
  Mail,
  Check,
  Info,
} from "lucide-react";

const CONTACT = {
  address: "121 Independencia St. Brgy. 51, Tacloban City 6500",
  mobile: { label: "+63 917 867 6837", href: "tel:+639178676837" },
  landlines: [
    { label: "+63 (53) 832-1782", href: "tel:+63538321782" },
    { label: "832-3567", href: "tel:+63538323567" },
  ],
  email: "maxin.machicagroup@gmail.com",
};

const CLAIMS = [
  {
    id: "fire-allied-perils",
    title: "Fire and Allied Perils (Typhoon, Earthquake, Flood) Insurance Claim",
    short: "Fire and Allied Perils",
    Icon: Flame,
    sections: [
      { heading: "1. REPORT A CLAIM", subheading: "Contact Information:", items: [] },
      {
        heading: "2. SUBMIT COMPLETE CLAIM REQUIREMENTS",
        subheading: "For Building Claim:",
        items: [
          "Photocopy of Transfer Certificate of Title and/or Tax Declaration",
          "Fire report coming from BFP (for fire insurance claim)",
          "Photocopy of floor plan",
          "Photocopy of building permit",
          "Estimate cost of damage duly signed by a licensed engineer or contractor",
          "Picture of damaged property",
          "Affidavit of loss signed by the insured",
          "Claim letter to insurance company signed by the insured",
        ],
      },
      {
        subheading: "For Stocks/Content Claim:",
        items: [
          "List of inventory duly signed by the insured",
          "List of damaged items duly signed by the insured",
          "Fire report coming from BFP (for fire insurance claim)",
          "Copy of official receipts/invoice to support the unit cost",
          "Business permits (for stocks claim)",
          "Certificate of Registration from BIR",
          "Affidavit of loss signed by the insured",
          "Claim letter to insurance company signed by the insured",
          "Pictures of damaged items",
        ],
      },
    ],
  },
  {
    id: "motor-car",
    title: "Motor Car Insurance Claim",
    short: "Motor Car",
    Icon: Car,
    sections: [
      { heading: "1. REPORT A CLAIM", subheading: "Contact Information:", items: [] },
      {
        heading: "2. SUBMIT COMPLETE CLAIM REQUIREMENTS",
        subheading: "Own Damage:",
        items: [
          "Picture of the damaged unit",
          "Police report and/or affidavit of accident",
          "Latest LTO OR and CR",
          "Driver’s License of the driver",
          "Repair estimate",
        ],
      },
      {
        subheading: "Third Party Liability (TPL):",
        items: [
          "Picture of the damaged unit",
          "Police report and/or affidavit of accident",
          "Latest LTO OR and CR",
          "Driver’s License of the driver",
          "Repair estimate",
          "Driver’s License of the other party",
          "Certificate of No Insurance Claim coming from the insurance provider of the other party. (if applicable)",
        ],
      },
    ],
  },
  {
    id: "travel",
    title: "Travel Insurance Claim",
    short: "Travel",
    Icon: Plane,
    sections: [
      { heading: "1. REPORT A CLAIM", subheading: "Contact Information:", items: [] },
      {
        heading: "2. SUBMIT COMPLETE CLAIM REQUIREMENTS",
        subheading: "Documentary Requirements:",
        items: [
          "Complete and signed claim form provided by Insurance Provider.",
          "A copy of your Airline Ticket",
          "A copy of your identification document (e.g., passport, driver's license).",
          "Copies of your original flight tickets or booking confirmation showing the scheduled departure and arrival times.",
          "Copies of boarding passes or any other documents provided by the airline indicating your attempt to board the delayed flight.",
          "A written confirmation from the airline stating the reason for the flight delay, the duration of the delay, and any compensation offered (if applicable).",
          "Supply client’s bank account information so that payments can be made if reimbursement for costs is needed.",
          "Any other relevant documentation related to the flight delay or any travel claim.",
        ],
      },
      {
        subheading: "Note:",
        note: true,
        items: [
          "Ensure that you submit all required documentation accurately and promptly to expedite the claims process. If you have any questions or need further assistance, don't hesitate to contact us for guidance.",
        ],
      },
    ],
  },
  {
    id: "comprehensive-liability",
    title: "Comprehensive Liability Claim",
    short: "Comprehensive Liability",
    Icon: Scale,
    sections: [
      { heading: "1. REPORT A CLAIM", subheading: "Contact Information:", items: [] },
      {
        heading: "2. SUBMIT COMPLETE CLAIM REQUIREMENTS",
        items: [
          "Completed and signed claim form.",
          "Detailed account of the incident leading to the claim.",
          "Copy of the contract with the client.",
          "Copy of any relevant agreements or terms of engagement.",
          "Copy of the insurance policy or certificate",
          "Any correspondence related to the claim, including letters, emails, and communications with the client or third parties.",
          "Copies of any advice or recommendations provided that are related to the claim.",
          "Documentation showing any steps taken to mitigate the damage or issue.",
          "Evidence of financial loss incurred, such as invoices, receipts, or loss of revenue reports.",
          "Any additional evidence supporting the claim, such as witness statements or expert reports.",
          "Details of any settlement offers or agreements made in relation to the claim.",
        ],
      },
    ],
  },
  {
    id: "marine",
    title: "Marine Insurance Claim",
    short: "Marine",
    Icon: Ship,
    sections: [
      { heading: "1. REPORT A CLAIM", subheading: "Contact Information:", items: [] },
      {
        heading: "2. SUBMIT COMPLETE CLAIM REQUIREMENTS",
        subheading:
          "To evaluate your claim and determine the Insurer's liability under the policy, we need the following information and documents:",
        items: [
          "Formal Claim against the Insurer, showing the computation of loss.",
          "Acknowledged copy of the Formal Claim against the Shipping Company/Airline.",
          'Acknowledged copy of the Formal Claim against the "Name of Contractor."',
          'Reply from the "Name of Contractor."',
          "Duplicate copy of Delivery Receipt of a Customs Broker/Trucking Co.",
          "Reply of Lighterage/Customs Broker/Trucking Co.",
          "Original Marine Cargo Policy/Risk Note",
          "Original Bill of Lading/Master Air Waybill",
          "Original Packing List",
          "Original Commercial Invoice",
          "Bad Order Certificate",
          "Master’s Marine Protest",
          "Chemical Analysis Report",
          "Any other documents which you feel can have any help in evaluating your claim",
        ],
      },
      {
        subheading:
          "The company reserves the right to require such additional proof as it may be considered necessary to support the claim.",
        note: true,
        items: [],
      },
    ],
  },
  {
    id: "bonds",
    title: "Bonds Insurance Claim",
    short: "Bonds",
    Icon: FileSignature,
    sections: [
      { heading: "1. REPORT A CLAIM", subheading: "Contact Information:", items: [] },
      {
        heading: "SUBMIT COMPLETE CLAIM REQUIREMENTS",
        subheading: "1. Issuance of Written Notice:",
        items: [
          "Prepare a detailed written notice specifying the claim amount and the cause or reason for the claim.",
          "Attach all relevant supporting documents and communications.",
        ],
      },
      {
        subheading: "2. Notification to Principal:",
        items: [
          "The surety notifies the principal of the claim, providing a 5-day period for the principal to respond.",
        ],
      },
      {
        subheading: "3. Position of Surety:",
        items: [
          "Request for additional documents or information.",
          "Decision to honor or reject the claim.",
          "Proposal for a conference or meeting to discuss the matter further.",
        ],
      },
    ],
  },
  {
    id: "engineering",
    title: "Engineering Insurance Claim",
    short: "Engineering",
    Icon: HardHat,
    sections: [
      { heading: "1. REPORT A CLAIM", subheading: "Contact Information:", items: [] },
      {
        heading: "2. SUBMIT COMPLETE CLAIM REQUIREMENTS",
        subheading: "Contractors All Risk",
        items: [
          "Sworn Statement of Claim: Completed and notarized (provided by adjuster).",
          "Non-Waiver Agreement: Completed and notarized (provided by adjuster).",
          "Incident Report: Detailed account of the incident.",
          "Weather and Rainfall Report: Official report from the nearest PAGASA weather station (if applicable).",
          "Contract Documents: Copy of Contract Agreement with Bid Estimates, Copy of Notice of Award, Copy of Notice of Commencement.",
          "Business Documentation: Copies of business registration, permits, etc.",
          "Survey of Damages: Based on standard engineering practices (including plans, survey data, PERT CPM, etc.).",
          "Projected Cash Flow: Cash flow projections for the project.",
          "Loss and Damage Computation: Detailed calculation to restore the damaged portions to their original condition.",
          "Accomplishment/Progress Reports: Certified copies of recent and previous monthly reports, including backup computations.",
          "Billing Reports: Certified copies of recent and previous billing reports.",
          "Repair/Replacement Documents: Invoices, receipts, and other documents supporting the actual cost of repair/replacement.",
          "Panoramic Photos: Clear, annotated photos taken immediately after the loss.",
        ],
      },
      {
        subheading: "Damaged POS Machine",
        items: [
          "Incident Report: Detailed account of the incident.",
          "Repair Estimates/Quotations: Estimates or quotations for repair.",
          "Photos: Clear pictures of the damaged machine.",
          "IBM Technical Report: Technical assessment report from IBM.",
        ],
      },
    ],
  },
  {
    id: "personal-accident",
    title: "Personal Accident Insurance Claim",
    short: "Personal Accident",
    Icon: HeartPulse,
    sections: [
      { heading: "REPORT A CLAIM", subheading: "Contact Information:", items: [] },
      {
        heading: "SUBMIT COMPLETE CLAIM REQUIREMENTS",
        subheading: "Death Claim",
        items: [
          "Police Investigation Report or Statement of Witness/es (If not available, provide an Affidavit or Incident Report)",
          "Valid ID of the Beneficiary/ies with date of birth, signature, and photo-present the actual ID(s) and submit photocopy(ies)",
          "Complete Medical records of Insured",
          "Newspaper Clippings (if any)",
          "Attending Physician’s Medical Certificate",
          "Birth Certificate - Certified True Copy (Insured)",
          "Death Certificate - Certified True Copy (Insured)",
          "Marriage Contract",
          "Burial Receipts",
          "Pictures (if any)",
        ],
      },
      {
        subheading: "Medical Reimbursement for Bodily Injuries or Disability Claim",
        items: [
          "Police Investigation Report or Statement of Witness/es",
          "Attending Physician’s Medical Certificate",
          "Doctor’s Prescription",
          "Hospital Statement of Account",
          "Medical Bills and Receipts (originals)",
          "Policy Owner, Assignee & irrevocable beneficiary/ies (if any)",
          "Duly Signed Police Surrender / Full Withdrawal Application Form",
        ],
      },
    ],
  },
  {
    id: "professional-indemnity",
    title: "Professional Indemnity Insurance Claim",
    short: "Professional Indemnity",
    Icon: Briefcase,
    sections: [
      { heading: "REPORT A CLAIM", subheading: "Contact Information:", items: [] },
      {
        heading: "SUBMIT COMPLETE CLAIM REQUIREMENTS",
        items: [
          "Completed and signed claim form.",
          "Detailed account of the incident leading to the claim.",
          "Copy of the contract with the client.",
          "Copy of any relevant agreements or terms of engagement.",
          "Copy of the insurance policy or certificate.",
          "Any correspondence related to the claim, including letters, emails, and communications with the client or third parties.",
          "Professional Advice Documentation: Copies of any advice or recommendations provided that are related to the claim.",
          "Documentation showing any steps taken to mitigate the damage or issue.",
          "Evidence of financial loss incurred, such as invoices, receipts, or loss of revenue reports.",
          "Any additional evidence supporting the claim, such as witness statements or expert reports.",
          "Details of any settlement offers or agreements made in relation to the claim.",
        ],
      },
    ],
  },
];

/* ---------- Helpers ---------- */
const isReportSection = (section) =>
  Boolean(section.heading) && /report a claim/i.test(section.heading);

const cleanHeading = (text) => text.replace(/^\s*\d+\.\s*/, "").trim();

const claimToText = (claim) =>
  claim.sections
    .filter((s) => !isReportSection(s))
    .map((s) => [s.subheading, ...s.items].filter(Boolean).join(" "))
    .join(" ");

// Structured data for search engines
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "InsuranceAgency",
      name: "MAXIN Insurance Agency",
      description:
        "Life, non-life, HMO and investment solutions in Tacloban City, Philippines.",
      email: CONTACT.email,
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
      "@type": "FAQPage",
      mainEntity: CLAIMS.map((claim) => ({
        "@type": "Question",
        name: `What are the requirements for a ${claim.title.replace(/ Claim$/i, "")} claim?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: claimToText(claim),
        },
      })),
    },
  ],
};

/* ---------- Pieces ---------- */
function ContactCard() {
  const itemClass = "flex items-start gap-3";
  const iconWrap =
    "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#1d4e9e] shadow-sm ring-1 ring-[#cfdaee]";
  const linkClass =
    "font-semibold text-[#1d4e9e] underline-offset-4 hover:underline focus:outline-none focus-visible:underline";

  return (
    <div className="rounded-2xl border border-[#cfdaee] bg-[#f3f8fe] p-5">
      <ul className="grid gap-4 md:grid-cols-2">
        <li className={`${itemClass} md:col-span-2`}>
          <span className={iconWrap}>
            <MapPin className="h-4 w-4" aria-hidden="true" />
          </span>
          <address className="pt-1.5 text-[15px] not-italic leading-relaxed text-slate-800 sm:text-base">
            {CONTACT.address}
          </address>
        </li>

        <li className={itemClass}>
          <span className={iconWrap}>
            <Phone className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="pt-1.5 text-[15px] leading-relaxed text-slate-800 sm:text-base">
            <p>
              Mobile:{" "}
              <a href={CONTACT.mobile.href} className={linkClass}>
                {CONTACT.mobile.label}
              </a>
            </p>
            <p>
              Landline:{" "}
              <a href={CONTACT.landlines[0].href} className={linkClass}>
                {CONTACT.landlines[0].label}
              </a>{" "}
              |{" "}
              <a href={CONTACT.landlines[1].href} className={linkClass}>
                {CONTACT.landlines[1].label}
              </a>
            </p>
          </div>
        </li>

        <li className={itemClass}>
          <span className={iconWrap}>
            <Mail className="h-4 w-4" aria-hidden="true" />
          </span>
          <a
            href={`mailto:${CONTACT.email}`}
            className={`${linkClass} break-all pt-1.5 text-[15px] sm:text-base`}
          >
            {CONTACT.email}
          </a>
        </li>
      </ul>
    </div>
  );
}

function RequirementList({ items }) {
  return (
    <ul className="grid gap-2.5">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm"
        >
          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#d6e6fb] text-[#1d4e9e]">
            <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
          </span>
          <span className="text-[15px] leading-relaxed text-slate-800 sm:text-base">
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}

function Note({ children }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
      <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />
      <p className="text-[15px] leading-relaxed text-slate-800 sm:text-base">
        {children}
      </p>
    </div>
  );
}

/* ---------- Component ---------- */
export default function ClaimsAccordion() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section
      id="non-life-claims"
      aria-labelledby="non-life-claims-heading"
      className="mx-auto w-full max-w-5xl py-10 md:py-14"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      <header className="mb-8 max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-[#1d4e9e]">
          Non-life insurance
        </p>
        <h2
          id="non-life-claims-heading"
          className="mt-2 text-2xl font-bold tracking-tight text-slate-900 md:text-3xl"
        >
          Non-Life Claims
        </h2>
        <p className="mt-3 text-base text-slate-600 md:text-lg">
          Select your type of insurance to see how to report a claim and the
          documents you need to submit.
        </p>
      </header>

      <div className="flex flex-col gap-4">
        {CLAIMS.map((claim, index) => {
          const isOpen = openIndex === index;
          const { Icon } = claim;
          const buttonId = `claim-button-${claim.id}`;
          const panelId = `claim-panel-${claim.id}`;
          let step = 0;

          return (
            <article
              key={claim.id}
              id={claim.id}
              className={`scroll-mt-28 overflow-hidden rounded-2xl border bg-white transition-shadow duration-300 ${
                isOpen
                  ? "border-[#1d4e9e]/40 shadow-lg"
                  : "border-slate-200 shadow-sm hover:shadow-md"
              }`}
            >
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className={`flex w-full items-center gap-4 px-5 py-5 text-left transition-colors duration-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-[#1a9cc4]/40 sm:px-6 ${
                    isOpen ? "bg-[#d6e6fb]" : "bg-white hover:bg-[#f3f8fe]"
                  }`}
                >
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${
                      isOpen
                        ? "bg-[#1d4e9e] text-white"
                        : "bg-[#d6e6fb] text-[#1d4e9e]"
                    }`}
                  >
                    <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                  </span>

                  <span className="flex-1 text-[16px] font-bold leading-snug text-[#1d4e9e] md:text-lg">
                    {claim.title}
                  </span>

                  <ChevronDown
                    aria-hidden="true"
                    className={`h-6 w-6 shrink-0 text-[#1d4e9e] transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </h3>

              {/* Content stays in the DOM so search engines can read it */}
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className={`grid transition-[grid-template-rows,visibility] duration-300 ease-in-out ${
                  isOpen
                    ? "visible grid-rows-[1fr]"
                    : "invisible grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="space-y-4 border-t border-[#cfdaee] px-5 py-6 sm:px-6">
                    {claim.sections.map((section, i) => {
                      const hasHeading = Boolean(section.heading);
                      if (hasHeading) step += 1;

                      return (
                        <div key={i} className="space-y-4">
                          {hasHeading && (
                            <h4 className="flex items-center gap-3 pt-2 text-[15px] font-bold uppercase tracking-wide text-slate-900 sm:text-base">
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1d4e9e] text-sm font-bold text-white">
                                {step}
                              </span>
                              {cleanHeading(section.heading)}
                            </h4>
                          )}

                          {isReportSection(section) ? (
                            <ContactCard />
                          ) : (
                            <>
                              {section.subheading && !section.note && (
                                <h5 className="border-l-4 border-[#1d4e9e] pl-3 text-[16px] font-bold leading-snug text-slate-900 sm:text-[17px]">
                                  {section.subheading}
                                </h5>
                              )}

                              {section.note && section.items.length === 0 && (
                                <Note>{section.subheading}</Note>
                              )}

                              {section.note &&
                                section.items.map((item) => (
                                  <Note key={item}>{item}</Note>
                                ))}

                              {!section.note && section.items.length > 0 && (
                                <RequirementList items={section.items} />
                              )}
                            </>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}