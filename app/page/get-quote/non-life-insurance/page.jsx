"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import Container from "../../../../Layout/container";
import FireInsuranceForm from "../../../../components/get_quote_form/non-life_insurance/fire_insurance";
import MotorCarInsurance from "../../../../components/get_quote_form/non-life_insurance/motor_car_insurance";
import TravelInsurance from "../../../../components/get_quote_form/non-life_insurance/travel_insurance";
import PersonaLInccident from "../../../../components/get_quote_form/non-life_insurance/personal_accident";
import MarineInsurance from "../../../../components/get_quote_form/non-life_insurance/marine_insurance";
import BondSurety from "../../../../components/get_quote_form/non-life_insurance/bonds_surety";
import Engineering from "../../../../components/get_quote_form/non-life_insurance/engineering_insurance";
import GeneralLiablity from "../../../../components/get_quote_form/non-life_insurance/general_liability";
import IndemnityInsurance from "../../../../components/get_quote_form/non-life_insurance/professional_insurance";

const products = [
  "Fire Insurance",
  "Motor Car Insurance",
  "Travel Insurance",
  "Personal Accident Insurance",
  "Marine Insurance",
  "Bonds & Surety",
  "Engineering Insurance",
  "Comprehensive General Liability",
  "Professional Indemnity Insurance",
];

const forms = {
  "Fire Insurance": <FireInsuranceForm />,
  "Motor Car Insurance": <MotorCarInsurance />,
  "Travel Insurance": <TravelInsurance />,
  "Personal Accident Insurance": <PersonaLInccident />,
  "Marine Insurance": <MarineInsurance />,
  "Bonds & Surety": <BondSurety />,
  "Engineering Insurance": <Engineering />,
  "Comprehensive General Liability": <GeneralLiablity />,
  "Professional Indemnity Insurance": <IndemnityInsurance />,
};

function NoneLifeInsuranceContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const productParam = searchParams.get("product");
  const initial = products.includes(productParam) ? productParam : "Fire Insurance";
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
      `${pathname}?tab=nonlife&product=${encodeURIComponent(name)}`,
      { scroll: false }
    );
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#f4f8fd] to-white py-10 lg:py-16">
      <Container>
        {/* Page header */}
        <header className="mx-auto mb-8 max-w-3xl text-center lg:mb-10">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#1a9cc4]">
            Non-Life Insurance
          </p>
          <h1 className="text-3xl font-extrabold leading-tight text-[#012289] sm:text-4xl lg:text-5xl">
            Get a Non-Life Insurance Quote
          </h1>
          <p className="mt-4 text-base leading-relaxed text-gray-600 sm:text-lg">
            Pick the coverage you need, fill in the form, and a MAXIN advisor will get back to you
            with your options.
          </p>
        </header>

        {/* Product tabs */}
        <nav
          aria-label="Select a non-life insurance product"
          className="mx-auto mb-10 flex max-w-full flex-wrap justify-center gap-2.5 lg:mb-12"
        >
          {products.map((name) => {
            const isActive = name === selected;
            return (
              <button
                key={name}
                type="button"
                onClick={() => handleSelect(name)}
                aria-pressed={isActive}
                className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition focus:outline-none focus-visible:ring-4 focus-visible:ring-[#1a9cc4]/30 sm:text-base ${
                  isActive
                    ? "border-[#012289] bg-[#012289] text-white shadow-md shadow-[#012289]/20"
                    : "border-gray-200 bg-white text-[#012289] hover:border-[#1a9cc4] hover:text-[#1a9cc4]"
                }`}
              >
                {name}
              </button>
            );
          })}
        </nav>

        {/* Form for the selected product */}
        <section aria-live="polite" className="mx-auto w-full max-w-full">
          <div key={selected}>{forms[selected] ?? null}</div>
        </section>
      </Container>
    </main>
  );
}

// useSearchParams requires a Suspense boundary in the App Router
export default function NoneLifeInsurance() {
  return (
    <Suspense fallback={null}>
      <NoneLifeInsuranceContent />
    </Suspense>
  );
}