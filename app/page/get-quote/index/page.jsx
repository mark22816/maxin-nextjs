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
      <section className="relative flex min-h-[70vh] w-full items-center overflow-hidden  pt-20 sm:pt-26">
        <style>{`
          @keyframes hero-bounce {
            0%, 100% { transform: translateY(0); animation-timing-function: cubic-bezier(0.8, 0, 1, 1); }
            50% { transform: translateY(-18px); animation-timing-function: cubic-bezier(0, 0, 0.2, 1); }
          }
          .hero-bounce {
            animation: hero-bounce 9.5s infinite;
          }
          @media (prefers-reduced-motion: reduce) {
            .hero-bounce { animation: none; }
          }
        `}</style>

        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[#012289]" />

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
          <Container className="relative z-10 flex  w-full items-center py-10">
            <div className="relative z-10 grid w-full grid-cols-1 items-center justify-items-center gap-10 py-12 text-center lg:grid-cols-2 lg:justify-items-start lg:text-left">
              {/* Left Content */}
              <div className="max-w-3xl text-center lg:text-left">
                <div className="mb-2 hidden min-[1080px]:flex justify-center lg:justify-start gap-3">
                  <span className="h-1 w-16 rounded-full bg-white" />
                  <span className="h-1 w-3 rounded-full bg-white/50" />
                </div>
                <h2 className="mb-6 text-4xl sm:text-5xl text-center lg:text-start font-semibold leading-tight tracking-tight text-white">
                  <span className="block">Get Insurance Solutions</span>
                  <span className="block">Tailored to Your Needs</span>
                </h2>

                <p className="mx-auto mb-0 max-w-xl text-center text-[16px] sm:text-[18px] leading-6 sm:leading-7 text-white lg:mx-0 lg:text-justify">
                  Fill out our quick and easy forms to apply for insurance or request a service. Our team will guide you every step of the way, ensuring you have the protection you need.
                </p>
              </div>

              {/* Right Image */}
              <div className="flex w-full items-center justify-center px-4 sm:px-0">
                <div className="mx-auto flex w-full max-w-xs flex-col gap-4 sm:max-w-md lg:max-w-lg xl:max-w-xl">
                  {/* Upper design line */}
                  <div className="flex items-center justify-end gap-2">
                    <span className="h-px flex-1 bg-white/30" />
                    <span className="h-1 w-3 rounded-full bg-white/50" />
                    <span className="h-1 w-16 rounded-full bg-white" />
                  </div>

                  <div className="hero-bounce relative aspect-[5/4] w-full overflow-hidden rounded-tl-xl rounded-br-xl rounded-tr-[60px] rounded-bl-[60px] sm:rounded-tr-[90px] sm:rounded-bl-[90px] lg:rounded-tr-[120px] lg:rounded-bl-[120px]">
                    <Image
                      src={IMAGES.Qoute}
                      alt="Get quote"
                      fill
                      quality={90}
                      sizes="(min-width: 1280px) 576px, (min-width: 1024px) 512px, (min-width: 640px) 448px, 320px"
                      className="object-cover"
                    />
                  </div>

                  {/* Lower design line */}
                  <div className="flex items-center justify-start gap-2">
                    <span className="h-1 w-16 rounded-full bg-white" />
                    <span className="h-1 w-3 rounded-full bg-white/50" />
                    <span className="h-px flex-1 bg-white/30" />
                  </div>
                </div>
              </div>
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