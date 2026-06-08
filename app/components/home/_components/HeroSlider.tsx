"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";

type Slide = {
  type: "person" | "investment" | "ussd" | "careers";
  title: string;
  subtitle?: string;
  highlight?: string;
  description: string;
  image: string;
  buttonText?: string;
};

const slides: Slide[] = [
  {
    type: "person",
    title: "The Future of Finance",
    subtitle: "Manage your",
    highlight: "wealth",
    description: "Modern cards, banking, expenses, accounting, and more",
    image: "/images/hero-man.png",
    buttonText: "Open Account",
  },
  {
    type: "investment",
    title: "Open a وديعه (wadiah)",
    subtitle: "Savings Account",
    description:
      "Access investment products that help you preserve and grow your wealth.",
    image: "/images/investment-bg.jpg",
    buttonText: "Open Account",
  },
  {
    type: "ussd",
    title: "*773#",
    description:
      "Access essential banking services instantly with *773#, no internet required.",
    image: "/images/ussd-bg.jpg",
  },
  {
    type: "careers",
    title: "Careers",
    description:
      "Work alongside talented professionals committed to innovation and customer excellence.",
    image: "/images/careers-bg.jpg",
    buttonText: "Read More",
  },
];

const INTERVAL = 5000;

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [visible, setVisible] = useState(true);
  const [key, setKey] = useState(0); // used to reset interval

  const slide = slides[current];

  const goTo = useCallback((index: number) => {
    if (index === current) return;
    setVisible(false);
    setTimeout(() => {
      setCurrent(index);
      setVisible(true);
    }, 300);
    setKey((k) => k + 1); // reset the auto-advance timer
  }, [current]);

  // Auto-advance — restarts whenever `key` changes (i.e. on manual click)
  useEffect(() => {
    const timer = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setCurrent((prev) => (prev + 1) % slides.length);
        setVisible(true);
      }, 300);
    }, INTERVAL);

    return () => clearInterval(timer);
  }, [key]);

  const isLight = slide.type === "ussd";
  const isDark = slide.type !== "person" && !isLight;

  return (
    <section className="relative min-h-screen overflow-hidden bg-white">
      {/* ── Slide content ─────────────────────────────────── */}
      <div
        className="min-h-screen transition-opacity duration-300"
        style={{ opacity: visible ? 1 : 0 }}
      >
        {slide.type === "person" ? (
          /* ── Person slide ── */
          <div className="min-h-screen bg-white pt-24">
            <div className="mx-auto flex min-h-[calc(100vh-96px)] max-w-7xl items-center gap-8 px-6 lg:px-8">
              {/* Left */}
              <div className="w-full md:w-1/2">
                <h1 className="text-4xl font-semibold leading-tight text-primary md:text-5xl lg:text-6xl">
                  {slide.title}
                  <br />
                  {slide.subtitle}{" "}
                  <span className="text-[#f5c42f]">{slide.highlight}</span>
                </h1>
                <p className="mt-5 max-w-md text-base text-[#000059] md:text-lg">
                  {slide.description}
                </p>
                <button className="mt-8 flex items-center gap-3 rounded-md bg-[#000059] px-7 py-3.5 text-sm font-semibold text-white shadow-xl transition-opacity hover:opacity-90">
                  {slide.buttonText}
                  <span className="text-lg">→</span>
                </button>
              </div>

              {/* Right */}
              <div className="hidden w-full justify-end md:flex md:w-1/2">
                <Image
                  src={slide.image}
                  alt={slide.title}
                  width={560}
                  height={560}
                  priority
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        ) : (
          /* ── Background image slides ── */
          <div className="relative min-h-screen pt-24">
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              priority
              className="object-cover"
            />
            <div
              className={`absolute inset-0 ${isLight ? "bg-white/20" : "bg-black/45"}`}
            />

            <div className="relative z-10 mx-auto flex min-h-[calc(100vh-96px)] max-w-7xl items-center px-6 lg:px-8">
              <div className="max-w-2xl">
                <h1
                  className={`font-bold leading-tight ${
                    isLight
                      ? "text-6xl text-primary md:text-7xl"
                      : "text-4xl text-white md:text-5xl lg:text-6xl"
                  }`}
                >
                  {slide.title}
                  {slide.subtitle && (
                    <>
                      <br />
                      <span className="text-[#f5c42f]">{slide.subtitle}</span>
                    </>
                  )}
                </h1>

                <p
                  className={`mt-5 max-w-xl text-base md:text-lg ${
                    isLight ? "text-[#000059]" : "text-white"
                  }`}
                >
                  {slide.description}
                </p>

                {slide.buttonText && (
                  <button
                    className={`mt-8 flex items-center gap-3 rounded-md px-7 py-3.5 text-sm font-semibold shadow-xl transition-opacity hover:opacity-90 ${
                      slide.type === "careers"
                        ? "bg-[#f5c42f] text-[#000059]"
                        : "bg-[#000059] text-white"
                    }`}
                  >
                    {slide.buttonText}
                    <span className="text-lg">→</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ── Indicators with progress ───────────────────────── */}
      <div className="absolute bottom-8 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goTo(index)}
            aria-label={`Go to slide ${index + 1}`}
            className="cursor-pointer relative h-[3px] w-8 overflow-hidden rounded-full bg-white/40"
          >
            {current === index && (
              <span
                className="absolute left-0 top-0 h-full rounded-full bg-[#f5c42f]"
                style={{
                  animation: `progress ${INTERVAL}ms linear forwards`,
                }}
              />
            )}
            {current !== index && (
              <span
                className={`absolute left-0 top-0 h-full w-full rounded-full ${
                  index < current ? "bg-[#f5c42f]" : "bg-white/40"
                }`}
              />
            )}
          </button>
        ))}
      </div>

      {/* Progress bar keyframe */}
      <style>{`
        @keyframes progress {
          from { width: 0% }
          to   { width: 100% }
        }
      `}</style>
    </section>
  );
}