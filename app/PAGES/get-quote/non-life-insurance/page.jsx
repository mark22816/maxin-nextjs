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

  // Update state + URL when a sidebar button is clicked
  const handleSelect = (name) => {
    setSelected(name);
    router.replace(
      `${pathname}?tab=nonlife&product=${encodeURIComponent(name)}`,
      { scroll: false }
    );
  };

  return (
    <Container>
      <main className="grid items-start md:grid-cols-[22rem_1fr] gap-10 bg-white py-18 min-h-screen">
        {/* Left: product list */}
        <aside>
          <h2 className="mb-4 text-[18px] sm:text-xl font-bold text-[#012289]">
            Select Products
          </h2>

          <nav className="flex flex-col gap-2">
            {products.map((name) => {
              const isActive = name === selected;
              return (
                <button
                  key={name}
                  type="button"
                  onClick={() => handleSelect(name)}
                  aria-pressed={isActive}
                  className={`w-full rounded-md px-7 py-2.5 text-left text-md sm:text-lg font-bold transition-colors ${
                    isActive
                      ? "bg-[#1a9cc4] text-white"
                      : "bg-gray-200 text-[#1a9cc4] hover:bg-gray-300"
                  }`}
                >
                  {name}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Right: form for the selected product */}
        <section>{forms[selected] ?? null}</section>
      </main>
    </Container>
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