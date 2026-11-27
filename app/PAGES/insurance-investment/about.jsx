"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import Container from "../../../Layout/container";
import { IMAGES } from "../../../constants/images";

export default function About (){
  
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // animate only once
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      ref={sectionRef}
      className="w-full py-24 sm:py-26 lg:py-28 bg-white overflow-hidden"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 rounded-2xl bg-gray-50 p-6 sm:p-10 shadow-xl lg:p-12 lg:gap-10 items-center">

          {/* Image (below text on mobile, right on large screens) */}
          <div
            className={`relative order-2 lg:order-2 transition-all duration-1000 ease-out ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-12"
            }`}
          >
            <Image
              src={IMAGES.aboutimage}
              width={1200}
              height={900}
              quality={90}
              sizes="(max-width: 1024px) 100vw, 50vw"
              alt="MAXIN insurance agency helping clients in the Philippines compare and choose insurance coverage"
              className="relative w-full aspect-[4/3] rounded-2xl object-cover object-center shadow-lg"
            />
          </div>

          {/* Text (top on mobile, left on large screens) */}
          <div
            className={`order-1 lg:order-1 flex flex-col justify-center transition-all duration-1000 ease-out delay-150 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-12"
            }`}
          >

            <h2
              id="about-heading"
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-[#002288] mb-5 leading-tight"
            >
              Find optimal insurance solutions with MAXIN
            </h2>

            <p className="max-w-prose text-[16px] sm:text-[18px] leading-7  tracking-wide text-gray-700 mb-8 text-left">
            At MAXIN, we make it easy to find great insurance in the Philippines.
            We work with top insurance companies to compare all your options.
            Trust us to help you pick the right insurance for you, so you can
            feel secure. With our expertise and support, you'll have peace of
            mind knowing you're making the best choice for your needs.
            </p>

            {/* Highlight points */}
            <ul className="grid grid-cols-1 gap-4 mb-8">
              {[
                "Compare top insurers side by side",
                "Personalized coverage guidance",
                "Fast, hassle-free application",
                "Dedicated support every step",
              ].map((point, i) => (
                <li
                  key={i}
                  className={`flex items-start gap-3 transition-all duration-700 ease-out ${
                    isVisible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-4"
                  }`}
                  style={{ transitionDelay: isVisible ? `${300 + i * 120}ms` : "0ms" }}
                >
                  <CheckCircle2
                    aria-hidden="true"
                    className="w-5 h-5 text-[#002288] shrink-0 mt-1"
                  />
                  <span className="min-w-0 =  text-[16px] sm:text-[18px] leading-6 sm:leading-7  text-gray-700">
                    {point}
                  </span>
                </li>
              ))}
            </ul>

          </div>
        </div>
      </Container>
    </section>
  );
};