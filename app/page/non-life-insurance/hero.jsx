import Image from "next/image";
import Container from "../../../Layout/container";
import { IMAGES } from "../../../constants/images";

export default function Hero() {
  return (
    <section className="relative min-h-[75vh]  w-full overflow-hidden">
      {/* Background image */}
      <Image src={IMAGES.service2} alt=""fill priority className="object-cover object-center" />

      {/* Dark overlay */}
      <div className="absolute inset-0  bg-[#012289]/65" />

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

     

      <Container className="relative z-10 flex min-h-[70vh]  w-full items-center">
         <div className="grid w-full grid-cols-1  justify-center justify-items-center gap-10 pt-20 sm:pt-22 text-center lg:justify-items-start lg:text-left">

          {/* Left Content */}
          <div className="max-w-3xl text-center lg:text-left pt-12">

            {/* Accent */}
            <div className="mb-2 hidden  min-[1080px]:flex justify-center lg:justify-start gap-3">
              <span className="h-1 w-16 rounded-full bg-white" />
              <span className="h-1 w-3 rounded-full bg-white/50" />
            </div>

            {/* Heading */}
            <h1 className="mb-6 text-4xl sm:text-5xl font-semibold text-white">
              Non-life Insurance
            </h1>

            {/* Description */}
             <p className=" mx-auto mb-8 lg:text-justify max-w-xl text-base leading-6 sm:leading-7 text-white/95 sm:text-[18px] lg:mx-0">
              Non-life insurance provides financial protection against a wide
              range of risks, including vehicles, travel, homes, businesses,
              marine operations, engineering projects, and liability exposures.
              Our solutions are designed to provide dependable coverage for
              both personal and business needs.
            </p>
          </div>

          {/* Right Floating Panel */}

        </div>
      </Container>
    </section>
  );
}