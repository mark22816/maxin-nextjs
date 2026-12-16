"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { FaQuoteRight } from "react-icons/fa";
import Container from "../../../Layout/container";

const AUTOPLAY_MS = 5000;
const WHEEL_COOLDOWN_MS = 600;
const SWIPE_THRESHOLD = 50;

const testimonials = [
  {
    quote:
      "We hold MAXIN Insurance Agency in the high regard as far as customer service goes. We are among the agency's early patrons who are happy with the level of service, not only in keeping with our insurance needs, but also in assisting us with claims settlements.",
    name: "Ms. Leticia Y. Ruiz",
    company: "SL Ruiz Group",
    role: "Treasurer",
    image: "/images/testimonials/leticia-ruiz.png",
  },
  {
    quote:
      "The Machica Group's consulting segment is our major professional services provider in our Philippine subsidiary. From incorporating and obtaining corporate licenses, they are with us in providing accounting, tax, regulatory compliance support services, and corporate secretarial functions at very competitive prices.",
    name: "Mr. Anthony Sewell",
    company: "Scott Chemicals Holdings Ltd.",
    role: "Former E.D.",
    image: "/images/testimonials/anthony-sewell.png",
  },
  {
    quote:
      "As an ecosystem advocate, I admire Machica Group's business consulting model which promotes and supports environmentally-sustainable client's projects. Its founder, Dr Machica, is the leading figure of the Economy for the Common Good – Asia Pacific Chapter which advocates a more ethical economic model in which the well being of people and the environment become the ultimate goal of business.",
    name: "Michael Klammer",
    company: "",
    role: "3D Artist / Ecosystem Advocate",
    image: "/images/testimonials/michael-klammer.png",
  },
];

function getInitials(name) {
  return name
    .replace(/^(Mr|Ms|Mrs|Dr)\.?\s+/i, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

function Card({ item, active, onClick }) {
  return (
    <div
      onClick={active ? undefined : onClick}
      className={`flex flex-col items-center text-center transition-opacity duration-500 ${
        active
          ? "opacity-100"
          : "cursor-pointer opacity-35 hover:opacity-60"
      }`}
    >
      {/* Avatar */}
      <div
        className={`relative mb-8 h-24 w-24 shrink-0 overflow-hidden rounded-full bg-gray-200 ${
          active ? "" : "grayscale"
        }`}
      >
        {item.image ? (
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="96px"
            className="object-cover"
          />
        ) : (
          <span className="flex h-full w-full items-center justify-center text-xl font-semibold text-gray-500">
            {getInitials(item.name)}
          </span>
        )}
      </div>

      {/* Quote */}
      <p
        className={`mb-4 max-w-sm leading-relaxed ${
          active ? "text-[15px] text-gray-800" : "text-sm text-gray-500"
        }`}
      >
        {item.quote}
      </p>

      {/* Quote icon */}
      <FaQuoteRight
        className={`mb-3 text-2xl ${
          active ? "text-[#012289]" : "text-[#012289]/50"
        }`}
        aria-hidden="true"
      />

      {/* Name / company / role */}
      <p
        className={`text-sm font-bold leading-5 ${
          active ? "text-gray-900" : "text-gray-500"
        }`}
      >
        {item.name}
      </p>
      {item.company && (
        <p
          className={`max-w-[16rem] text-sm font-bold leading-5 ${
            active ? "text-gray-900" : "text-gray-500"
          }`}
        >
          {item.company}
        </p>
      )}
      <p
        className={`max-w-[16rem] text-xs italic leading-5 ${
          active ? "text-gray-600" : "text-gray-400"
        }`}
      >
        {item.role}
      </p>
    </div>
  );
}

export default function CustomerExperience() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = testimonials.length;

  const lastWheel = useRef(0);
  const touchStartX = useRef(null);

  const goPrev = () => setIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  const goNext = () => setIndex((prev) => (prev === total - 1 ? 0 : prev + 1));

  // Auto-scroll; restarts whenever the active card changes
  useEffect(() => {
    if (paused) return;
    const timer = setTimeout(() => {
      setIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
    }, AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [index, paused, total]);

  // Mouse wheel / trackpad: horizontal scroll or Shift + wheel moves the slide
  const handleWheel = (e) => {
    const delta = e.shiftKey && e.deltaX === 0 ? e.deltaY : e.deltaX;
    if (Math.abs(delta) < 15) return;
    // Ignore mostly-vertical scrolls so normal page scrolling still works
    if (!e.shiftKey && Math.abs(e.deltaX) < Math.abs(e.deltaY)) return;

    const now = Date.now();
    if (now - lastWheel.current < WHEEL_COOLDOWN_MS) return;
    lastWheel.current = now;

    if (delta > 0) goNext();
    else goPrev();
  };

  // Touch swipe
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(diff) < SWIPE_THRESHOLD) return;
    if (diff < 0) goNext();
    else goPrev();
  };

  const prevIndex = (index - 1 + total) % total;
  const nextIndex = (index + 1) % total;

  return (
    <section className="relative flex min-h-[70vh] w-full items-center overflow-hidden bg-gray-50 py-16 md:py-26">
      <Container className="w-full">
        <div className="mx-auto mb-12 max-w-3xl px-4 text-center">
          <h2 className="mb-4 text-2xl font-extrabold tracking-tight text-[#1a9cc4] sm:text-3xl lg:text-4xl">
            Customer Experience
          </h2>
          <p className="text-base text-gray-600 sm:text-[18px]">
            What Our Clients Say About Us
          </p>
        </div>

        {/* Cards: fixed-height area so the section never resizes or shifts.
            3 cards on desktop (center active), 1 on mobile. */}
        <div
          className="mx-auto grid h-[31rem] max-w-6xl grid-cols-1 items-start gap-10 px-4  md:grid-cols-3"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onWheel={handleWheel}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="hidden md:block">
            <Card item={testimonials[prevIndex]} onClick={goPrev} />
          </div>

          <Card item={testimonials[index]} active />

          <div className="hidden md:block">
            <Card item={testimonials[nextIndex]} onClick={goNext} />
          </div>
        </div>
      </Container>
    </section>
  );
}