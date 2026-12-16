"use client";

import Image from "next/image";
import Container from "../../../Layout/container";

const partners = [
  { src: "/images/intellicare.png", alt: "Intellicare" },
  { src: "/images/maxicare.png", alt: "Maxicare" },
  { src: "/images/medicard.png", alt: "Medicard" },
  { src: "/images/philcare.png", alt: "PhilCare" },
  { src: "/images/IMS.png", alt: "IMS" },
  { src: "/images/AVEGA.png", alt: "Avega" },
];

export default function Hero() {
  return (
    <section className="relative flex min-h-[70vh] w-full items-center overflow-hidden  mt-20 sm:mt-26">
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

      {/* Background image */}
      <Image
        src="/images/HMO.png"
        alt="HMO Health Insurance"
        fill
        priority
        className="object-cover object-center"
      />

      {/* Dark overlay */}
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

      {/* Decorative Glow */}
      <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-cyan-400/10 blur-[100px]" />
      <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-blue-300/10 blur-[120px]" />

      <Container className="relative z-10 flex min-h-[70vh] w-full items-center py-20 sm:py-24">
        <div className="grid w-full grid-cols-1 items-center justify-center justify-items-center gap-10 text-center lg:grid-cols-2 lg:justify-items-start lg:text-left">
          {/* Left Content */}
          <div className="max-w-3xl text-center lg:text-left">
            {/* Accent */}
            <div className="mb-2 hidden min-[1080px]:flex justify-center lg:justify-start gap-3">
              <span className="h-1 w-16 rounded-full bg-white" />
              <span className="h-1 w-3 rounded-full bg-white/50" />
            </div>

            {/* Heading */}
            <h1 className="mb-6 text-4xl sm:text-5xl font-semibold text-white">
              HMO / Health Insurance
            </h1>

            {/* Description */}
            <p className="mx-auto mb-0 max-w-xl text-base leading-6 sm:leading-7 text-white/95 sm:text-[18px] lg:mx-0 lg:text-justify">
              Discover peace of mind with our HMO/ Health Insurance plan. Enjoy
              low premiums and access to a vast network of providers for
              comprehensive care. Say goodbye to high medical bills and hello to
              worry-free healthcare today!
              <span>
                <br />
              </span>
              Our health insurance packages are available for individuals,
              families, or businesses. It can be tailored to fit your budget.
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
                  src="/images/health.jpg"
                  alt="HMO Health Insurance"
                  fill
                  quality={100}
                 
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
    </section>
  );
}