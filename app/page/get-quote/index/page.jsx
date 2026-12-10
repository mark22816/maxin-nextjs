"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import Image from "next/image";
import Container from "../../../../Layout/container";
import { IMAGES } from "../../../../constants/images";
import LifeMutualFunds from "../../../../components/get_quote_form/life_insurance/life_mutual_funds";
import HmoHealthInsurance from "../hmo_health_insurance/page";
import NoneLifeInsurance from "../non-life-insurance/page";

const links = [
  { key: "life", label: "Life, Variable Life & Mutual Funds" },
  { key: "nonlife", label: "Non-Life Insurance" },
  { key: "hmo", label: "HMO / Health Insurance" },
];

const validTabs = links.map((l) => l.key);

const forms = {
  life: <LifeMutualFunds />,
  nonlife: <NoneLifeInsurance />,
  hmo: <HmoHealthInsurance />,
};

function GetQuoteContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const tabParam = searchParams.get("tab");
  const [active, setActive] = useState(
    validTabs.includes(tabParam) ? tabParam : "life"
  );

  // Sync when the URL's ?tab= changes
  useEffect(() => {
    if (validTabs.includes(tabParam)) {
      setActive(tabParam);
    }
  }, [tabParam]);

  const handleTabChange = (key) => {
    setActive(key);
    // Switching tabs clears the old ?product= so it doesn't leak between tabs
    router.replace(`${pathname}?tab=${key}`, { scroll: false });
  };

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[60vh] w-full items-center justify-center overflow-hidden mt-20 lg:mt-25">
        <div className="absolute inset-0">
          <Image
            src={IMAGES.GetQuote}
            alt="get quote"
            fill
            priority
            quality={75}
            sizes="auto"
            className="object-cover object-center"
          />

          <div className="absolute inset-0 bg-[#012289]/85" />
          {/* Grid lines */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.10) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.10) 1px, transparent 1px)",
          backgroundSize: "48px 34px",
        }}
      />

          <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />
          <div className="absolute -bottom-20 -right-20 h-96 w-96 rounded-full bg-blue-400/10 blur-3xl" />
        </div>

        <div className="w-full">
          <Container>
            <div className="relative z-10 py-12 text-center lg:w-1/2 lg:pr-1">
              <div className="mb-2 hidden min-[1080px]:flex justify-center lg:justify-start gap-3">
                <span className="h-1 w-16 rounded-full bg-white" />
                <span className="h-1 w-3 rounded-full bg-white/50" />
              </div>
              <h2 className="mb-6 text-4xl sm:text-5xl text-center lg:text-start font-semibold leading-tight tracking-tight text-white">
                <span className="block">Get Insurance Solutions</span>
                <span className="block">Tailored to Your Needs</span>
              </h2>

              <p className="mx-auto mb-8 max-w-xl text-center text-[16px] sm:text-[18px] leading-6 sm:leading-7 text-white lg:mx-0 lg:text-justify">
                Fill out our quick and easy forms to apply for insurance or request a service. Our team will guide you every step of the way, ensuring you have the protection you need.
              </p>
            </div>
          </Container>
        </div>
      </section>

      {/* Buttons: switch the form below */}
      <section className="w-full bg-white py-10">
        <Container>
          <div className="mx-auto grid w-full grid-cols-1 gap-6 lg:grid-cols-3">
            {links.map((link) => (
              <button
                key={link.key}
                type="button"
                onClick={() => handleTabChange(link.key)}
                className={`w-full rounded-md border px-6 py-3 text-center text-[16px] sm:text-[18px] font-medium text-white transition-colors duration-300 hover:border-[#1a9cc4] hover:bg-[#1a9cc4] ${
                  active === link.key
                    ? "border-[#1a9cc4] bg-[#1a9cc4]"
                    : "border-[#012289] bg-[#012289]"
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>
        </Container>
      </section>

      {forms[active]}
    </>
  );
}

export default function GetQuote() {
  return (
    <Suspense fallback={null}>
      <GetQuoteContent />
    </Suspense>
  );
}