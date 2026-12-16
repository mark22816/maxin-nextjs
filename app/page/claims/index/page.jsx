"use client";

import { useState } from "react";
import Image from "next/image";
import { CheckCircle2, ArrowRight } from "lucide-react";
import Container from "../../../../Layout/container";
import { IMAGES } from "../../../../constants/images";
import ClaimsAccordion from "../non-life-claims/page";
import LifeClaims from "../life-claims/page";
import HMOClaims from "../HMO/page";

export default function GetQuote() {
    const [active, setActive] = useState("nonlife");

    const links = [
        {
            key: "nonlife",
            label: "Non-Life Claims",
            hint: "Property, fire, motor and more",
            image: "/images/claims/non-life.jpg",
        },
        {
            key: "life",
            label: "Life Claims",
            hint: "Benefits for you and your family",
            image: "/images/claims/life.jpg",
        },
        {
            key: "hmo",
            label: "HMO",
            hint: "Health and medical coverage",
            image: "/images/claims/hmo.jpg",
        },
    ];

    // Content shown below the buttons
    const content = {
        nonlife: (
            <Container>
                <ClaimsAccordion />
            </Container>
        ),
        life: <LifeClaims />,
        hmo: <HMOClaims />
    };

    return (
        <>
            {/* Hero */}
            <section className="relative flex min-h-[70vh] w-full items-center overflow-hidden mt-20 sm:mt-26">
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

                    {/* Soft glow effects */}
                    <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />
                    <div className="absolute -bottom-20 -right-20 h-96 w-96 rounded-full bg-blue-400/10 blur-3xl" />
                </div>

                <div className="w-full">
                    <Container className="relative z-10 flex  w-full items-center py-12">
                        <div className="relative z-10 grid w-full grid-cols-1 items-center justify-items-center gap-10 py-12 text-center lg:grid-cols-2 lg:justify-items-start lg:text-left">
                            {/* Left Content */}
                            <div className="max-w-3xl text-center lg:text-left">
                                {/* Accent */}
                                <div className="mb-2 hidden min-[1080px]:flex justify-center lg:justify-start gap-3">
                                    <span className="h-1 w-16 rounded-full bg-white" />
                                    <span className="h-1 w-3 rounded-full bg-white/50" />
                                </div>

                                <h1 className="pt-2 mb-6 text-4xl sm:text-5xl font-semibold text-white">
                                    Claims
                                </h1>

                                <p className="mx-auto mb-0 max-w-xl text-center text-base leading-6 sm:leading-7 text-white sm:text-[18px] lg:mx-0 lg:text-justify">
                                    <span className="block">
                                        Insurance claims can be complex, but we simplify the process for you. Whether it's Life, HMO, Non-Life or Health Insurance, we ensure a smooth experience.
                                        From securing life insurance benefits to settling property damage claims swiftly, we're dedicated to efficiency and professionalism.
                                    </span>
                                    <span className="block mt-4">
                                        Trust us with your insurance needs; your claims are in capable hands. Don't wait until it's too late. Secure your future with MAXIN Insurance today!
                                    </span>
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
                                            src={IMAGES.Claims}
                                            alt="Claims"
                                            fill
                                            priority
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

            {/* Buttons: switch the content below */}
            <section className="w-full bg-white py-10">
                <Container >
                    <div className="flex flex-col items-center py-12 text-center">
                        <div className="mx-auto mt-5 h-1 w-10 rounded-full bg-[#1a9cc4]" />
                        <h2 className="pt-4 text-3xl sm:text-4xl font-extrabold  tracking-wide text-[#1a9cc4]">
                            Claims Requirements
                        </h2>
                        <p className="mt-3 max-w-xl text-base text-gray-600 sm:text-lg">
                            Choose your claim type to see the steps and documents you need.
                        </p>
                    </div>

                    <div
                        role="tablist"
                        aria-label="Claim type"
                        className="mx-auto grid max-w-6xl grid-cols-1 gap-5 md:grid-cols-3 md:gap-6"
                    >
                        {links.map(({ key, label, hint, image }) => {
                            const isActive = active === key;
                            return (
                                <button
                                    key={key}
                                    id={`claims-tab-${key}`}
                                    type="button"
                                    role="tab"
                                    aria-selected={isActive}
                                    aria-controls="claims-panel"
                                    onClick={() => setActive(key)}
                                    className={`group relative flex cursor-pointer flex-col shadow-md  overflow-hidden rounded-2xl border- bg-white text-left   focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1a9cc4]/40  ${
                                        isActive
                                            ? "border-[#012289] shadow-xl -translate-y-1"
                                            : ""
                                    }`}
                                >
                                    {/* Image */}
                                    <span className="relative block h-38 w-full overflow-hidden sm:h-40">
                                        <Image
                                            src={image}
                                            alt=""
                                            fill
                                            sizes="(min-width: 768px) 33vw, 100vw"
                                            className="object-cover"
                                        />

                                        {/* Overlay */}
                                        <span
                                            aria-hidden="true"
                                            className={`absolute inset-0 transition-colors duration-300 ${
                                                isActive
                                                    ? "bg-gradient-to-t from-[#012289]/80 via-[#012289]/20 to-transparent"
                                                    : "bg-gradient-to-t from-black/50 via-black/10 to-transparent"
                                            }`}
                                        />

                                        {/* Active check */}
                                        {isActive && (
                                            <span className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#012289] shadow-md">
                                                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                                                Selected
                                            </span>
                                        )}
                                    </span>

                                    {/* Text */}
                                    <span className="flex items-center justify-between gap-3 p-5">
                                        <span className="flex flex-col">
                                            <span
                                                className={`text-lg font-bold transition-colors duration-200 ${
                                                    isActive ? "text-[#012289]" : "text-gray-800"
                                                }`}
                                            >
                                                {label}
                                            </span>
                                            <span className="mt-1 text-sm text-gray-500">
                                                {hint}
                                            </span>
                                        </span>

                                        <span
                                            aria-hidden="true"
                                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                                                isActive
                                                    ? "bg-[#012289] text-white"
                                                    : "bg-[#1a9cc4]/10 text-[#1a9cc4] group-hover:bg-[#1a9cc4] group-hover:text-white"
                                            }`}
                                        >
                                            <ArrowRight className="h-4 w-4" />
                                        </span>
                                    </span>

                                    {/* Active bottom bar */}
                                  
                                </button>
                            );
                        })}
                    </div>
                </Container>
            </section>

            <section
                id="claims-panel"
                role="tabpanel"
                aria-labelledby={`claims-tab-${active}`}
                className="w-full bg-white py-10 mt-10"
            >
                {content[active]}
            </section>
        </>
    );
}