"use client";

import Image from "next/image";

import {
  FaUmbrella,
  FaCarSide,
  FaHeartbeat,
  FaHandshake,
} from "react-icons/fa";


import Container from "../../../Layout/container";

const partners = [
  { src: "/images/AXA Logo.png", alt: "AXA Logo" },
  { src: "/images/FAMI.png", alt: "FAMI Logo" },
  { src: "/images/pioneer_logo.png", alt: "Pioneer Logo" },
  { src: "/images/Bethel.png", alt: "Bethel Logo" },
  { src: "/images/Malayan.png", alt: "Malayan Insurance Logo" },
  { src: "/images/BPIMS.png", alt: "BPI MS Logo" },
  { src: "/images/Stronghold.png", alt: "Stronghold Logo" },
  { src: "/images/prodencial.png", alt: "Prudential Logo" },
  { src: "/images/intellicare.png", alt: "Intellicare Logo" },
  { src: "/images/maxicare.png", alt: "Maxicare Logo" },
  { src: "/images/medicard.png", alt: "Medicard Logo" },
  { src: "/images/AVEGA.png", alt: "Avega Logo" },
  { src: "/images/philcare.png", alt: "PhilCare Logo" },
  { src: "/images/IMS.png", alt: "IMS Logo" },
  { src: "/images/pacific-cross.png", alt: "Pacific Cross Logo" },
  { src: "/images/Consulting.png", alt: "Machica Group Consulting Logo" },
  { src: "/images/pma.png", alt: "PMA Logo" },
  { src: "/images/RFP.webp", alt: "RFP Logo" },
];




export default function ProductsAndPartners() {
  return (
    <section className="relative w-full overflow-hidden bg-gray-100 py-14 md:py-26">
      <Container>
        <div className="relative">
          {/* HEADER */}
          <div className="mx-auto mb-12 max-w-3xl text-center md:mb-16">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#1a9cc4]">
              Our Trusted Partners
            </h2>
          </div>

          {/* LOGOS (5 per row, incomplete rows stay centered) */}
          <div className="flex flex-wrap justify-center gap-y-8 md:gap-y-12">
            {partners.map((partner) => (
              <div
                key={partner.alt}
                className="flex w-1/2 items-center justify-center px-4 sm:w-1/3 lg:w-1/5"
              >
                <div className="relative h-20 w-full max-w-[180px]  sm:h-24">
                  <Image
                    src={partner.src}
                    alt={partner.alt}
                    fill
                    sizes="(min-width: 1024px) 180px, 33vw"
                    className="object-contain object-center"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}