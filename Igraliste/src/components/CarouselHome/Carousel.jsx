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
      className={`relative w-full overflow-hidden ${
        compact
          ? "h-[360px] sm:h-[420px] md:h-[460px]"
          : "h-[520px] sm:h-[580px] md:h-[630px]"
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background Photo */}
      <div
        style={{ backgroundImage: `url(${slides[currentIndex].url})` }}
        className="w-full h-full bg-center bg-cover transition-all duration-700"
        role="img"
        aria-label={slides[currentIndex].alt}
      />

      {/* Crisp Modern Scrim (keeps right side bright & airy!) */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#1E2B37]/80 via-[#1E2B37]/45 to-transparent" />

      {/* Left-Aligned Hero Copy */}
      {title && (
        <div className="absolute inset-0 flex items-center pb-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 w-full">
            <div className="max-w-xl text-white space-y-4">
              {eyebrow && (
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 text-ink text-xs font-extrabold tracking-wide shadow-sm">
                  <FaStar className="text-sunny-500" />
                  <span>{eyebrow}</span>
                </div>
              )}
              <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold leading-[1.12] drop-shadow-sm">
                {title}
              </h1>
              {subtitle && (
                <p className="text-sm sm:text-base md:text-[17px] text-white/95 leading-relaxed max-w-lg">
                  {subtitle}
                </p>
              )}
              {(ctaLabel || secondaryLabel) && (
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  {ctaLabel && (
                    <Link
                      href={ctaHref}
                      className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-berry-500 hover:bg-berry-600 text-white font-bold text-sm sm:text-[15px] transition-colors shadow-lg"
                    >
                      {ctaLabel}
                    </Link>
                  )}
                  {secondaryLabel && (
                    <a
                      href={secondaryHref}
                      className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-tealbrand-50 text-ink font-bold text-sm sm:text-[15px] transition-colors shadow-lg"
                    >
                      <FaPhoneAlt className="text-xs text-tealbrand-600" />
                      <span>{secondaryLabel}</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Arrows */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Prethodna slika"
        className="hidden md:flex items-center justify-center absolute top-1/2 -translate-y-1/2 left-4 w-10 h-10 rounded-full bg-black/25 hover:bg-black/45 text-white transition-colors z-10"
      >
        <BsChevronCompactLeft size={24} />
      </button>

      <button
        type="button"
        onClick={nextSlide}
        aria-label="Sledeća slika"
        className="hidden md:flex items-center justify-center absolute top-1/2 -translate-y-1/2 right-4 w-10 h-10 rounded-full bg-black/25 hover:bg-black/45 text-white transition-colors z-10"
      >
        <BsChevronCompactRight size={24} />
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
