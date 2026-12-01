"use client";

import Link from "next/link";
import { Flame, Car, Plane, Accessibility, Ship, Handshake, HandCoins, HardHat, UserLock } from "lucide-react";
import Container from "../../../Layout/container";

// URL of the Get Quote page
const FORM_PATH = "/PAGES/get-quote/index";

// `name` must match the names in PRODUCTS in the non-life page exactly
const products = [
  { id: "fire-insurance", name: "Fire Insurance", label: "Fire\nInsurance", icon: Flame },
  { id: "motor-car-insurance", name: "Motor Car Insurance", label: "Motor Car\nInsurance", icon: Car },
  { id: "travel-insurance", name: "Travel Insurance", label: "Travel\nInsurance", icon: Plane },
  { id: "personal-accident-insurance", name: "Personal Accident Insurance", label: "Personal Accident\nInsurance", icon: Accessibility },
  { id: "marine-insurance", name: "Marine Insurance", label: "Marine\nInsurance", icon: Ship },
  { id: "bonds-surety", name: "Bonds & Surety", label: "Bonds \n& Surety", icon: Handshake },
  { id: "engineering-insurance", name: "Engineering Insurance", label: "Engineering \nInsurance", icon: HardHat },
  { id: "comprehensive-general-liability", name: "Comprehensive General Liability", label: "Comprehensive \nGeneral Liability", icon: UserLock },
  { id: "professional-indemnity-insurance", name: "Professional Indemnity Insurance", label: "Professional \nIndemnity Insurance", icon: HandCoins },
];

export default function ProductsServices() {
  return (
    <section className="relative bg-gradient-to-br from-[#1a9cc4] via-[#14678d] to-[#012289] py-16 sm:py-20 w-full">
      <Container className="relative w-full">
        <h2 className="text-center text-white font-bold tracking-wide text-xl sm:text-2xl lg:text-3xl mb-10 sm:mb-12">
          OUR PRODUCTS
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {products.map(({ id, name, label, icon: Icon }) => (
            <Link
              key={id}
              href={`${FORM_PATH}?tab=nonlife&product=${encodeURIComponent(name)}`}
              className="group flex items-center gap-4 rounded-xl bg-white hover:bg-slate-100 hover:-translate-y-1 hover:shadow-md transition-all duration-300 ease-out px-6 py-4 text-left animate-flip-horizontal animate-duration-1000 animate-fill-mode-both shadow-sm"
            >
              <Icon
                className="shrink-0 w-6 h-6 text-[#14678d] transition-transform duration-300 ease-out group-hover:scale-110"
                strokeWidth={2}
              />
              <span className="font-bold text-[#012289] group-hover:text-[#14678d] transition-colors duration-300 ease-out leading-snug whitespace-pre-line text-[16px] sm:text-[18px]">
                {label}
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}