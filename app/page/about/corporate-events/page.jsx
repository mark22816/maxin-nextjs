import Image from "next/image";
import { FaPlay } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";

import Container from "../../../../Layout/container";

export const metadata = {
  title: "AXA Prime Convention Korea 2025 | MAXIN",
  description:
    "MAXIN has qualified for the prestigious AXA Prime Convention Korea 2025 in Seoul, South Korea.",
};

const video = {
  src: "/images/corporate-events/axa-prime-6.jpg",
  alt: "Seoul, South Korea highlight video",
  href: "https://drive.google.com/file/d/1LQhyMOfzrIwiWslBiK7dxFOBhoqT3zxE/view?usp=sharing",
};

const image = {
  src: "/images/corporate-events/axa-bohol.jpg",
  alt: "axa lifecon ph",
  position: "object-center",
};

const images = [
  {
    src: "/images/corporate-events/axa-prime-3.jpg",
    alt: "Dr. Michael Machica at the AXA Prime booth",
    position: "object-top",
  },
  {
    src: "/images/corporate-events/axa-prime-4.jpg",
    alt: "AXA Prime Convention Korea 2025 main hall",
    position: "object-center",
  },
  {
    src: "/images/corporate-events/axa-prime-5.jpg",
    alt: "AXA Prime Convention Korea 2025 audience",
    position: "object-center",
  },
  {
    src: "/images/corporate-events/axa-prime-6.jpg",
    alt: "AXA Prime Convention Korea 2025 stage",
    position: "object-center",
  },
];

const imagesbohol = [
  {
    src: "/images/corporate-events/axa-bohol-1.jpg",
    alt: "Rhea and Dhea photobooth",
    position: "object-top",
  },
  {
    src: "/images/corporate-events/axa-bohol-2.jpg",
    alt: "AXA Prime Convention Korea 2025 main hall",
    position: "object-center",
  },
  {
    src: "/images/corporate-events/axa-bohol-3.jpg",
    alt: "AXA Prime Convention Korea 2025 audience",
    position: "object-center",
  },
  {
    src: "/images/corporate-events/axa-bohol-4.jpg",
    alt: "AXA Prime Convention Korea 2025 stage",
    position: "object-center",
  },
];

export default function AxaPrimeConventionKorea2025() {
  return (
    <main className="w-full bg-white">
      <section className="relative min-h-[60vh] w-full overflow-hidden">
        {/* Background image (fixed on scroll) */}
        <div
          role="img"
          aria-label="Machica Group building"
          className="absolute inset-0 bg-cover bg-center bg-no-repeat md:bg-fixed"
          style={{ backgroundImage: "url('/images/MachicaBuilding.png')" }}
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-[#012289]/85" />

        {/* Decorative Glow */}
        <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-cyan-400/10 blur-[100px]" />
        <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-blue-300/10 blur-[120px]" />

        {/* Decorative Lines */}
        <div className="absolute right-0 top-0 hidden h-full w-[35%] overflow-hidden lg:block">
          <div className="absolute right-[-120px] top-[20%] h-[500px] w-[500px] rounded-full border border-white/10" />
          <div className="absolute right-[-80px] top-[25%] h-[400px] w-[400px] rounded-full border border-white/10" />
          <div className="absolute right-[-40px] top-[30%] h-[300px] w-[300px] rounded-full border border-white/10" />
        </div>

        <Container className="relative z-10 flex min-h-[60vh] w-full items-center">
          <div className="grid w-full grid-cols-1 items-start sm:items-center gap-12 lg:grid-cols-1 pt-20 sm:pt-20">
            {/* Center Content */}
            <div className="mx-auto max-w-3xl text-center pt-10">
              {/* Heading */}
              <h1 className="text-4xl sm:text-5xl font-semibold text-white pb-3 ">
                Corporate Events
              </h1>

              {/* Description */}
              <p className="mx-auto mb-8 max-w-2xl text-base leading-8 text-white sm:text-[18px] text-center">
                A Gallery of Celebrations and Achievements
                <span>
                  <br />
                </span>
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* TITLE BAND */}
      <section className="w-full bg-[#eef6fa] py-16 md:py-20">
        <Container>
          <h1 className="mx-auto max-w-full text-center text-3xl font-light leading-tight text-[#012289] sm:text-4xl lg:text-5xl">
            AXA Prime Convention{" "}
            <span className="text-[#1a9cc4]">Korea 2025</span>
          </h1>
        </Container>
      </section>

      {/* VIDEO + TEXT */}
      <section className="w-full py-12 md:py-16 mt-5">
        <Container>
          <div className="mx-auto grid max-w-full grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,480px)_1fr] md:gap-10">
            {/* VIDEO */}
            <a
              href={video.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={video.alt}
              className="group relative block aspect-video w-full overflow-hidden bg-gray-100 rounded"
            >
              <Image
                src={video.src}
                alt={video.alt}
                fill
                priority
                sizes="(min-width: 768px) 480px, 100vw"
                className="object-cover object-center rounded"
              />
              <div className="absolute inset-0 bg-black/15 transition-colors duration-300 group-hover:bg-black/25" />
              <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#012289] shadow-xl transition-transform duration-300 group-hover:scale-110">
                <FaPlay className="ml-1 h-5 w-5" />
              </span>
              <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur">
                <FiExternalLink className="h-4 w-4" />
              </span>
            </a>

            <div className="space-y-4 text-[14px] sm:text-[16px] leading-5 sm:leading-6 text-gray-700">
              <p>
                <strong className="font-semibold text-gray-900">MAXIN</strong>,
                a leading insurance agency, has qualified for the prestigious{" "}
                <strong className="font-semibold text-gray-900">
                  AXA Prime Convention Korea 2025
                </strong>{" "}
                in Seoul, South Korea. This exclusive event brings together
                AXA’s top financial professionals from across Southeast Asia.
              </p>

              <p>
                <strong className="font-semibold text-gray-900">
                  MAXIN’s
                </strong>{" "}
                qualification is a testament to its strong performance and
                commitment to excellence. According to{" "}
                <strong className="font-semibold text-gray-900">
                  Dr. Michael Machica
                </strong>
                , the{" "}
                <strong className="font-semibold text-gray-900">
                  soliciting official
                </strong>
                ,{" "}
                <em>
                  “this is a unique opportunity to engage with AXA’s elite
                  leaders and showcase our innovative approach to insurance.”
                </em>
              </p>

              <p>
                The agency looks forward to contributing to the future of
                financial services through this meaningful partnership.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* GALLERY (4 grid) */}
      <section className="w-full pb-16 md:pb-24">
        <Container>
          <div className=" grid grid-cols-1   sm:grid-cols-2 gap-3  md:grid-cols-4 md:gap-4">
            {images.map((item) => (
              <div
                key={item.src}
                className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100 rounded"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 768px) 25vw, 50vw"
                  className={`object-cover ${item.position}`}
                />
              </div>
            ))}
          </div>
        </Container>
      </section>

       {/* TITLE BAND */}
      <section className="w-full bg-[#eef6fa] py-16 md:py-20">
        <Container>
          <h1 className="mx-auto max-w-full text-center text-3xl font-light leading-tight text-[#012289] sm:text-4xl lg:text-5xl">
           AXA Life Congress 2025{" "}
            <span className="text-[#1a9cc4]">in Bohol</span>
          </h1>
        </Container>
      </section>
      {/* image + TEXT */}
      <section className="w-full py-12 md:py-16 mt-5">
        <Container>
          <div className="mx-auto grid max-w-full grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,480px)_1fr] md:gap-10">
           
            {/* IMAGE */}
            <div className="relative aspect-video w-full rounded overflow-hidden bg-gray-100">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 768px) 480px, 100vw"
                className={`object-cover ${image.position}`}
              />
            </div>

            <div className="space-y-4 text-[14px] sm:text-[16px] leading-5 sm:leading-6 text-gray-700">
              <p>
                <strong className="font-semibold text-gray-900">MAXIN Insurance Agency</strong>,
                joined other AXA delegates as they proudly participated in the{" "}
                <strong className="font-semibold text-gray-900">
                  Life Congress 2025,
                </strong>{" "}
                held on the beautiful island of{" "}
                <strong className="font-semibold text-gray-900">
                  Bohol.
                </strong>{" "}
             
                 The event brought together financial advisors from various life insurance 
                companies across the country to celebrate achievements, share insights, 
                and strengthen industry collaboration. Inspiring keynote speeches from 
                renowned public figures highlighted the congress, as they shared their 
                journeys and success stories with fellow professionals.
                </p>
                <p>
                 Representing MAXIN were{" "}
                <strong className="font-semibold text-gray-900">
                  Rhea Reyes Mirante (Manager){" "} 
                </strong>
                and{" "}
                <strong className="font-semibold text-gray-900">
                   Zebediah Amicane Duran (Agency Officer)
                </strong>
                ,{" "}
              
                whose dedication reflects the company’s ongoing commitment to excellence. 
                </p>
                <p>
                As an AXA partner, {" "} 
                <strong className="font-semibold text-gray-900">
                    MAXIN
                </strong>
                ,{" "}
                remains focused on providing smart and reliable insurance and investment solutions to help secure the future of every Filipino.
              </p>

              
            </div>
          </div>
        </Container>
      </section>
      {/* GALLERY (4 grid) */}
      <section className="w-full pb-16 md:pb-24">
        <Container>
          <div className=" grid grid-cols-1   sm:grid-cols-2 gap-3  md:grid-cols-4 md:gap-4">
            {imagesbohol.map((item) => (
              <div
                key={item.src}
                className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100 rounded"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 768px) 25vw, 50vw"
                  className={`object-cover ${item.position}`}
                />
              </div>
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}