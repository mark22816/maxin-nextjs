"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpenText,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import Container from "../../../Layout/container";
import { IMAGES } from "../../../constants/images";

const slides = [
  IMAGES.image4,
  IMAGES.image5,
  IMAGES.image6,
  IMAGES.image7,
  IMAGES.image8,
].filter(Boolean);

export default function Hero1() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    if (slides.length === 0) return;

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-[90vh] overflow-hidden flex items-center mt-20 sm:mt-24  py-18 sm:py-30">
      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-white via-blue-50/40 to-cyan-50/30" />

      {/* Mouse glow (desktop only) */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 hidden opacity-70 lg:block"
        style={{
          background: `radial-gradient(
            500px circle at ${mousePosition.x}px ${mousePosition.y}px,
            rgba(37, 99, 235, 0.08),
            transparent 45%
          )`,
        }}
      />

      {/* Decorative shapes */}
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-blue-500/10 blur-3xl" />
      <div className="absolute -bottom-40 -left-32 w-[500px] h-[500px] rounded-full bg-cyan-400/10 blur-3xl" />
      <div className="absolute right-0 top-0 hidden h-full w-[35%] overflow-hidden lg:block">
        <div className="absolute right-[-120px] top-[20%] h-[500px] w-[500px] rounded-full border border-blue-300" />
        <div className="absolute right-[-80px] top-[25%] h-[400px] w-[400px] rounded-full border border-blue-300" />
        <div className="absolute right-[-40px] top-[30%] h-[300px] w-[300px] rounded-full border border-blue-300" />
      </div>

      <Container className="relative w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2  gap-10  items-center">
          {/* ================= LEFT CONTENT ================= */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl 2xl:text-[4.2rem] font-bold tracking-tight leading-[1.08] mb-6">
              <span className="block text-gray-900">Protect What</span>

              <span className="block bg-gradient-to-r from-[#002288] via-[#1a9cc4] to-cyan-500 bg-clip-text text-transparent">
                Matters Most.
              </span>

              <span className="block text-gray-900">Invest in Your Future.</span>
            </h1>

            <p className="text-gray-600 text-[16px] sm:text-[18px] leading-6 sm:leading-7 max-w-xl mx-auto lg:mx-0 mb-8">
              Find the right insurance and investment plan. With local
              expertise and trusted partners, MAXIN makes it easy to compare
              your options and get started today.
            </p>

            <div className="flex flex-col sm:flex-row items-center lg:justify-start justify-center gap-4 mb-10">
              <Link
                href="/page/get-quote/index"
                className="group w-full sm:w-auto px-7 py-4 rounded-xl bg-[#002288] text-white font-semibold shadow-lg shadow-blue-900/20 hover:bg-[#1a9cc4] hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <span>Get a Quote</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="/about-us"
                className="group w-full sm:w-auto px-7 py-4 rounded-xl border border-blue-200 bg-white text-[#002288] font-semibold hover:bg-blue-50 hover:border-blue-300 hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <BookOpenText className="w-5 h-5" />
                <span>Learn More</span>
              </Link>
            </div>

            <div className="flex flex-wrap justify-center lg:justify-start gap-x-8 gap-y-4 text-sm text-gray-500">
              <div className="flex items-center gap-2 text-left">
                <div className="w-8 h-8 shrink-0 rounded-full bg-blue-100 flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4 text-[#002288]" />
                </div>
                <div>
                  <p className="font-bold text-gray-800">
                    Our expertise, your solution
                  </p>
                  <p>Since 1999</p>
                </div>
              </div>

              <div className="hidden xl:block w-px h-10 bg-gray-200" />

              <div className="flex items-center gap-2 text-left">
                <div className="w-8 h-8 shrink-0 rounded-full bg-cyan-100 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-cyan-600" />
                </div>
                <div>
                  <p className="font-bold text-gray-800">Trusted</p>
                  <p>Insurance Solutions</p>
                </div>
              </div>
            </div>
          </div>

          {/* ================= RIGHT CAROUSEL ================= */}
          <div className="relative w-full">
            <div className="relative">
              <div className="absolute -top-2 -right-2 sm:-top-4 sm:-right-4 w-full h-full bg-blue-100/60 rotate-2" />
              <div className="absolute -bottom-2 -left-2 sm:-bottom-4 sm:-left-4 w-full h-full  bg-cyan-100/50 -rotate-2" />

              {/* Change aspect-[4/3] if your images use a different ratio */}
              <div className="relative w-full aspect-[3/3] overflow-hidden  shadow-2xl border border-white bg-blue-50 rounded">
                {slides.map((img, index) => (
                  <div
                    key={index}
                    className={`absolute inset-0 transition-opacity duration-[1200ms] ease-in-out ${
                      index === currentSlide ? "opacity-100" : "opacity-0"
                    }`}
                    style={{ zIndex: index === currentSlide ? 2 : 1 }}
                  >
                    {/* Blurred fill: removes empty bands */}
                    <Image
                      src={img}
                      alt=""
                      aria-hidden="true"
                      fill
                      sizes="25vw"
                      className="object-contain object-center scale-110 blur-2xl opacity-70 rounded"
                    />

                    {/* Full image, no cropping */}
                    <Image
                      src={img}
                      alt={`MAXIN insurance and investment slide ${index + 1}`}
                      fill
                      priority={index === 0}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-contain object-center p-2 sm:p-3 drop-shadow-xl rounded"
                    />
                  </div>
                ))}

                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-[6] flex items-center gap-2 px-3 py-2 rounded-full bg-black/25 backdrop-blur-md">
                  {slides.map((_, index) => (
                    <button
                      key={index}
                      type="button"
                      aria-label={`Go to slide ${index + 1}`}
                      onClick={() => setCurrentSlide(index)}
                      className={`rounded-full transition-all duration-300 ${
                        index === currentSlide
                          ? "w-7 h-2 bg-white"
                          : "w-2 h-2 bg-white/50 hover:bg-white/80"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}