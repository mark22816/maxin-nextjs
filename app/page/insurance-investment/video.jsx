"use client";

import { useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

import Container from "../../../Layout/container";

// Paste your public Facebook video links here
const videos = [
  {
    title: "Video 1",
    url: "https://www.facebook.com/reel/1109266768643757",
  },
  {
    title: "Video 2",
    url: "https://www.facebook.com/reel/1162302466744935",
  },
  {
    title: "Video 3",
    url: "https://www.facebook.com/reel/1572642791573027",
  },
  {
    title: "Video 4",
    url: "https://www.facebook.com/reel/1790400295320864",
  },
  {
    title: "Video 5",
    url: "https://www.facebook.com/reel/2058556708134533",
  },
  {
    title: "Video 6",
    url: "https://www.facebook.com/reel/904517515615723",
  },
];

const embedSrc = (url) =>
  `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(
    url
  )}&show_text=false&width=560`;

// Scale / opacity by distance from the center card (0, 1, 2)
const SCALE = [1, 0.85, 0.7];
const OPACITY = [1, 0.85, 0.6];

// Equal gap between every pair of cards (% of card width). 0 = touching.
const GAP = 2;

// Center position of each card from the middle (% of card width),
// calculated from the scaled widths so every gap is the same.
const POSITIONS = [0];
for (let d = 1; d < SCALE.length; d++) {
  POSITIONS[d] =
    POSITIONS[d - 1] + ((SCALE[d - 1] + SCALE[d]) / 2) * 100 + GAP;
}

export default function VideoCarousel() {
  const [index, setIndex] = useState(0);
  const total = videos.length;

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  // Position of a card relative to the active one (shortest way around the loop)
  const getOffset = (i) => {
    let d = i - index;
    if (d > total / 2) d -= total;
    if (d < -total / 2) d += total;
    return d;
  };

  return (
    <section className="w-full bg-white py-20 mb-10 ">
      <Container>
        {/* HEADER */}
        <div className="mx-auto mb-10 max-w-3xl text-center md:mb-14">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#012289] ">
            Insured and Chill! 
          </h2>
          <p className="mt-3 text-base text-gray-600 sm:text-[18px]">
            Sit back and relax. Our videos make insurance easy to understand!
          </p>
        </div>

        {/* CAROUSEL */}
        <div className="relative">
          {/* Stage height = center card height (card width x 16/9):
              160px -> 284px, 200px -> 356px, 240px -> 427px */}
          <div className="relative h-[284px] w-full overflow-x-clip sm:h-[356px] md:h-[427px]">
            {videos.map((video, i) => {
              const offset = getOffset(i);
              const distance = Math.abs(offset);
              const isActive = offset === 0;
              const isVisible = distance <= 2;

              const clamped = Math.min(distance, SCALE.length - 1);
              const x = Math.sign(offset) * POSITIONS[clamped];

              return (
                <div
                  key={video.url}
                  className="absolute left-1/2 top-1/2 w-[160px] transition-all duration-500 ease-out sm:w-[200px] md:w-[240px]"
                  style={{
                    transform: `translate(calc(-50% + ${x}%), -50%) scale(${SCALE[clamped]})`,
                    opacity: isVisible ? OPACITY[distance] : 0,
                    zIndex: 30 - distance * 5,
                    pointerEvents: isVisible ? "auto" : "none",
                  }}
                >
                  <div
                    className={`relative aspect-[9/16] w-full overflow-hidden rounded-md ring-2 ring-[#1a9cc4] transition-shadow duration-500 ${
                      isActive ? "" : "shadow-lg"
                    }`}
                  >
                    {/* Only load the 5 visible cards */}
                    {isVisible && (
                      <iframe
                        src={embedSrc(video.url)}
                        title={video.title}
                        className="absolute inset-0 h-full w-full border-0"
                        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                        allowFullScreen
                        loading="lazy"
                      />
                    )}

                    {/* Click overlay on side videos */}
                    {!isActive && isVisible && (
                      <button
                        type="button"
                        onClick={() => setIndex(i)}
                        aria-label={`Show ${video.title}`}
                        className="absolute inset-0 z-10 cursor-pointer bg-transparent"
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* ARROWS */}
          <button
            type="button"
            onClick={prev}
            aria-label="Previous video"
            className="absolute left-0 top-1/2 z-40 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[#012289] text-white shadow-lg transition-colors hover:bg-[#1a9cc4] md:h-10 md:w-10"
          >
            <FaChevronLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next video"
            className="absolute right-0 top-1/2 z-40 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[#012289] text-white shadow-lg transition-colors hover:bg-[#1a9cc4] md:h-10 md:w-10"
          >
            <FaChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* DOTS */}
        <div className="mt-8 flex items-center justify-center gap-2">
          {videos.map((video, i) => (
            <button
              key={video.url}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Go to ${video.title}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                i === index
                  ? "w-6 bg-[#012289]"
                  : "w-2.5 bg-gray-300 hover:bg-[#1a9cc4]"
              }`}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}