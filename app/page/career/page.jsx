"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Container from "../../../Layout/container";
import Offices from "../../../components/map";
import MesssageUs from "../../../components/messageus";
import { supabase } from "../../../lib/supabase";

const FALLBACK_IMAGE = "/images/careers/staffs.jpg";

const culture = [
  {
    title: "We take care of our team members!",
    image: "/images/activity/take-care.jpg",
    description:
      "At MAXIN, we value our employees by providing benefits that support their health, security, and work-life balance. These include HMO coverage and life insurance from Day 1, SSS, PhilHealth, and Pag-IBIG contributions, as well as vacation, sick, and compassionate leaves. We are committed to creating a workplace where our people feel valued and supported.",
  },
  {
    title: "We believe in work-life balance!",
    image: "/images/activity/summerouting.jpg",
    description:
      "At MAXIN, we create opportunities to connect, celebrate, and grow together. Through engaging activities, team-building experiences, and meaningful celebrations, we foster a positive workplace built on teamwork, camaraderie, and shared success. We work with purpose and make time to enjoy the journey together!",
  },
  {
    title: "We grow through learning!",
    image: "/images/activity/seminar.jpg",
    description:
      "At MAXIN, we believe that continuous learning drives personal and professional growth. We encourage our team to participate in seminars, training sessions, and industry events that broaden their knowledge, enhance their skills, and keep them updated with the latest industry developments. We invest in learning because better knowledge leads to better service!",
  },
  {
    title: "Sharing the joy of giving!",
    image: "/images/activity/sharing-gift.png",
    description:
      "MAXIN joyfully celebrates the Christmas season with its team, embracing the spirit of gratitude, generosity, and togetherness. Beyond the workplace, MAXIN extends the joy of the season to the community through meaningful acts of kindness and giving. It is a celebration of shared blessings, stronger connections, and the importance of making a positive difference in the lives of others.",
  },
];

export default function Hero() {
  const [careers, setCareers] = useState([]);
  const [loadingJobs, setLoadingJobs] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const loadJobs = async () => {
      const { data, error } = await supabase
        .from("job_postings")
        .select("id, title, image, positions")
        .eq("is_active", true)
        .order("created_at", { ascending: true });

      if (cancelled) return;
      if (error) console.error(error.message);
      setCareers(data ?? []);
      setLoadingJobs(false);
    };

    loadJobs();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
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

        <Container className="relative z-10 flex min-h-[60vh] w-full !pb-0">
          <div className="grid w-full items-start sm:items-center gap-12 lg:grid-cols-2 pt-20 sm:pt-20">
            {/* Content: centered on small/md, left-aligned on lg+ */}
            <div className="mx-auto lg:mx-0 max-w-3xl text-center lg:text-left pt-20 pb-10">
              {/* Heading */}
              <h1 className="text-4xl sm:text-5xl font-semibold text-white pb-3 ">
                A New Generation of Insurance Leaders
              </h1>

              {/* Description */}
              <p className="mx-auto lg:mx-0 mb-8 max-w-2xl text-base leading-8 text-white sm:text-[18px] ">
                At MAXIN, we bring together young, ambitious, and driven professionals who are passionate about
                making a difference in the insurance industry. We foster a culture of growth, teamwork, and excellence,
                empowering our people to develop their potential while helping individuals, families, and businesses
                secure a better future.
                <span>
                  <br />
                </span>
              </p>
            </div>

            {/* Right Image: sits on the bottom edge */}
            <div className="flex justify-center lg:justify-end self-end -mt-20 lg:mt-0">
              <Image
                src="/images/maxin-employees.png"
                alt="MAXIN team"
                width={600}
                height={500}
                priority
                className="block h- w-full max-w-md lg:max-w-full object-contain object-bottom"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Careers */}
      <section className="w-full bg-white py-16 sm:py-28">
        <Container>
          {loadingJobs ? (
            <p className="text-center text-gray-500">Loading openings...</p>
          ) : careers.length === 0 ? (
            <p className="text-center text-gray-500">
              There are no open positions at the moment. Please check back soon.
            </p>
          ) : (
            <div className="grid gap-4 md:grid-cols-3">
              {careers.map((career) => (
                <div
                  key={career.id}
                  className="overflow-hidden rounded-md bg-white shadow-[0_4px_16px_rgba(0,0,0,0.15)]"
                >
                  {/* Card image */}
                  <div className="relative h-[200px] w-full">
                    <Image
                      src={career.image || FALLBACK_IMAGE}
                      alt={career.title}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>

                  {/* Card body */}
                  <div className="px-4 pb-4 pt-4">
                    <h3 className="text-[18px] font-semibold text-maxin-cyan">
                      {career.title}
                    </h3>
                    <p className="mt-8 text-[15px] text-gray-800">
                      Positions: {career.positions}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Container>
      </section>

      {/* Culture */}
      <section className="w-full bg-white pb-16 sm:pb-28">
        <Container>
          {/* Header */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="mb-3 h-1.5 w-9 bg-[#012289]" />
              <h2 className="text-2xl font-semibold text-[#012289] sm:text-3xl">
                Experience the MAXIN Culture
              </h2>
            </div>
          </div>

          {/* Cards */}
          <div className=" mt-5 grid gap-8 to gap-y-24 md:grid-cols-2 pt-15">
            {culture.map((item) => (
              <div key={item.title}>
                <div className="relative h-[280px] w-full overflow-hidden rounded-md sm:h-[370px]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <h3 className="mt-6 text-base font-bold text-[#1a9cc4]">
                  {item.title}
                </h3>
                <p className="mt-1 text-base leading-7 text-gray-700">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <MesssageUs />
    </>
  );
}