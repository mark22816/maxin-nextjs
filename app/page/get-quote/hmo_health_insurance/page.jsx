"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import Container from "../../../../Layout/container";
import Business from "../../../../components/get_quote_form/hmo_health_insurance/business";
import Individual from "../../../../components/get_quote_form/hmo_health_insurance/personal";
import Family from "../../../../components/get_quote_form/hmo_health_insurance/family";
import HealthCard from "../../../../components/get_quote_form/hmo_health_insurance/prepaid-health-card";


const products = [
  "I'm a business",
  "I'm a Individual",
  "Families",
  "Prepaid Health Card",
];

// Add the other forms here as you build them (key = product name)
const forms = {
  "I'm a business": <Business />,
  "I'm a Individual": <Individual />,
  "Families": <Family />,
  "Prepaid Health Card": <HealthCard />,

};

function HmoInsuranceContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const productParam = searchParams.get("product");
  const initial = products.includes(productParam) ? productParam : "I'm a business";
  const [selected, setSelected] = useState(initial);

  // Sync state when the URL's ?product= changes
  useEffect(() => {
    if (products.includes(productParam)) {
      setSelected(productParam);
    }
  }, [productParam]);

  // Update state + URL when a product button is clicked
  const handleSelect = (name) => {
    setSelected(name);
    router.replace(
      `${pathname}?tab=hmo&product=${encodeURIComponent(name)}`,
      { scroll: false }
    );
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#f4f8fd] to-white py-10 lg:py-16">
      <Container>
        {/* Page header */}
        <header className="mx-auto mb-8 max-w-3xl text-center lg:mb-10">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-maxin-cyan">
            HMO Health Insurance
          </p>
          <h2 className="text-3xl font-extrabold leading-tight text-[#012289] sm:text-4xl lg:text-5xl">
            Get an HMO Health Insurance Quote
          </h2>
          <p className="mt-4 text-base leading-relaxed text-gray-600 sm:text-lg">
            Pick the plan that fits you, fill in the form, and a MAXIN advisor will get back to you
            with your options.
          </p>
        </header>

        {/* Product tabs */}
        <nav
          aria-label="Select an HMO health insurance product"
          className="mx-auto mb-10 flex max-w-5xl flex-wrap justify-center gap-2.5 lg:mb-12"
        >
          {products.map((name) => {
            const isActive = name === selected;
            return (
              <button
                key={name}
                type="button"
                onClick={() => handleSelect(name)}
                aria-pressed={isActive}
                className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition focus:outline-none focus-visible:ring-4 focus-visible:ring-maxin-cyan/30 sm:text-base ${
                  isActive
                    ? "border-[#012289] bg-[#012289] text-white shadow-md shadow-maxin-blue/20"
                    : "border-gray-200 bg-white text-[#012289] hover:border-maxin-cyan hover:text-maxin-cyan"
                }`}
              >
                {name}
              </button>
            );
          })}
        </nav>

        {/* Form for the selected product */}
        <section aria-live="polite" className="mx-auto w-full">
          <div key={selected}>{forms[selected] ?? null}</div>
        </section>
      </Container>
    </main>
  );
}

// useSearchParams requires a Suspense boundary in the App Router
export default function HmoInsurance() {
  return (
    <Suspense fallback={null}>
      <HmoInsuranceContent />
    </Suspense>
  );
}