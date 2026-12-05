"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { BsChevronCompactLeft, BsChevronCompactRight } from "react-icons/bs";
import { FaPhoneAlt, FaStar } from "react-icons/fa";
import { WaveBottom } from "../WaveDivider/WaveDivider";
import Igraliste1 from "../../assets/Home/Igraliste1.jpg";
import Igraliste2 from "../../assets/Home/Igraliste2.jpg";
import Igraliste3 from "../../assets/Home/Igraliste3.jpg";

function Carousel({
  eyebrow = "IGRAONICA IGRALIŠTE · NOVI SAD",
  title = "",
  subtitle = "",
  ctaLabel = "Pogledaj cenovnik",
  ctaHref = "/cenovnik",
  secondaryLabel = "",
  secondaryHref = "",
  compact = false,
  waveFill = "#FFFFFF",
}) {
  const slides = [
    { url: Igraliste1.src, alt: "Dečija igraonica Igralište Novi Sad" },
    { url: Igraliste2.src, alt: "Prostor za igru i zabavu mališana" },
    { url: Igraliste3.src, alt: "Rođendaonica i kafić Igralište" },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const intervalIdRef = useRef(null);

  useEffect(() => {
    if (!isHovered) {
      intervalIdRef.current = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
      }, 5000);
    } else if (intervalIdRef.current) {
      clearInterval(intervalIdRef.current);
      intervalIdRef.current = null;
    }

    return () => {
      if (intervalIdRef.current) {
        clearInterval(intervalIdRef.current);
      }
    };
  }, [isHovered, slides.length]);

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? slides.length - 1 : prevIndex - 1
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
  };

  return (
    <section
      className={`relative isolate flex w-full items-end overflow-hidden ${
        compact
          ? "min-h-[380px] pb-20 pt-20 sm:min-h-[460px] lg:min-h-[500px]"
          : "min-h-[540px] pb-24 pt-24 sm:min-h-[640px] sm:pb-28 sm:pt-28 lg:min-h-[720px]"
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Full-bleed Background Photo */}
      <div
        style={{ backgroundImage: `url(${slides[currentIndex].url})` }}
        className="absolute inset-0 w-full h-full bg-center bg-cover transition-all duration-700"
        role="img"
        aria-label={slides[currentIndex].alt}
      />

      {/* Soft Left-Side Gradient Scrim (Kofer-style readability while keeping photo bright) */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#1E2B37]/75 via-[#1E2B37]/35 to-transparent" />

      {/* Bottom-Left Aligned Hero Copy */}
      {title && (
        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl text-white">
            {eyebrow && (
              <div className="mb-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/95 text-ink text-xs sm:text-sm font-extrabold uppercase tracking-[0.14em] shadow-sm">
                <FaStar className="text-sunny-500" />
                <span>{eyebrow}</span>
              </div>
            )}
            <h1 className="font-display text-3xl font-extrabold leading-tight sm:text-5xl lg:text-6xl drop-shadow-sm">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-4 max-w-xl text-base leading-7 text-white/95 sm:mt-5 sm:text-xl sm:leading-8">
                {subtitle}
              </p>
            )}
            {(ctaLabel || secondaryLabel) && (
              <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3.5">
                {ctaLabel && (
                  <Link
                    href={ctaHref}
                    className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-berry-500 hover:bg-berry-600 text-white font-bold text-base sm:text-lg transition-colors shadow-lg"
                  >
                    {ctaLabel}
                  </Link>
                )}
                {secondaryLabel && (
                  <a
                    href={secondaryHref}
                    className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-white hover:bg-tealbrand-50 text-ink font-bold text-base sm:text-lg transition-colors shadow-lg"
                  >
                    <FaPhoneAlt className="text-sm text-tealbrand-600" />
                    <span>{secondaryLabel}</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Arrows */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Prethodna slika"
        className="hidden md:flex items-center justify-center absolute top-1/2 -translate-y-1/2 left-5 w-11 h-11 rounded-full bg-black/25 hover:bg-black/45 text-white transition-colors z-10"
      >
        <BsChevronCompactLeft size={26} />
      </button>

      <button
        type="button"
        onClick={nextSlide}
        aria-label="Sledeća slika"
        className="hidden md:flex items-center justify-center absolute top-1/2 -translate-y-1/2 right-5 w-11 h-11 rounded-full bg-black/25 hover:bg-black/45 text-white transition-colors z-10"
      >
        <BsChevronCompactRight size={26} />
      </button>

      {/* Bottom Organic Wave Cutout */}
      <WaveBottom
        fill={waveFill}
        className="absolute bottom-0 inset-x-0 z-10"
      />
    </section>
  );
}

export default Carousel;
