"use client";

import { useState, useEffect, useRef } from "react";
import { BsChevronLeft, BsChevronRight } from "react-icons/bs";
import { FaStar } from "react-icons/fa";
import { WaveTop } from "../WaveDivider/WaveDivider";

const slides = [
  {
    text: `Poštovani, hvala vam na slikama. Prelepe su, sve je lepo zabeleženo. Deca su prezadovoljna rođendanskom žurkom i svima se hvale da je bilo mnogo lepo 🙂 Hvala vam na divnoj saradnji i hvala devojkama koje su radile sa decom. Bile su baš kreativne i deca su uživala u igrama! Prezadovoljni smo i doći ćemo sigurno opet!`,
    author: "Porodica Bunjevački",
  },
  {
    text: `Svi gosti su oduševljeni osobljem, mestom i prijatnom atmosferom u prostoru, kao i mi koji smo se odlučili za vašu igraonicu. Nadamo se da ćemo i u buduće imati prilike da se družimo i kod vas slavimo rođendan. Hvala na odličnim fotografijama!`,
    author: "Tihana Putin",
  },
  {
    text: `Doći u Igralište nije igra i uživanje samo za decu nego i antistres terapija za mame i tate, a naravno i za nas bake. Uz igru, lepu dečiju muziku i ljubazno osoblje „Igrališta“, provodim vreme sa svojim unukom na najkvalitetniji način. Hvala Vam što ste uredni, ljubazni i profesionalni!`,
    author: "Baka Dragana i unuk Nikola",
  },
  {
    text: `Ovo je predivna igraonica. Čista, uredna i lep joj je enterijer. Deca se ovde lepo igraju. Ljubaznost je super, jako ste kreativni. Veoma je veselih boja i ima puno zanimljivih knjiga i stvari za najmlađe. Jedinstvena! Sve preporuke!`,
    author: "Zadovoljni roditelji",
  },
  {
    text: `Igralište je fenomenalno. Rođusi su uvek sjajni... Odličan ambijent i sadržaj, veseli domaćini, nasmejana deca 🙂 Sve preporuke!!!`,
    author: "Goran Bajić",
  },
];

export default function SaidAboutUs({ showBottomWave = true }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const intervalIdRef = useRef(null);

  // Auto-advance, pauzirano na hover i za korisnike sa prefers-reduced-motion.
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (isHovered || prefersReducedMotion) {
      if (intervalIdRef.current) {
        clearInterval(intervalIdRef.current);
        intervalIdRef.current = null;
      }
      return;
    }

    intervalIdRef.current = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
    }, 8000);

    return () => {
      if (intervalIdRef.current) {
        clearInterval(intervalIdRef.current);
      }
    };
  }, [isHovered, currentIndex]);

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? slides.length - 1 : prevIndex - 1
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
  };

  return (
    <div className="w-full">
      <WaveTop fill="#F1E7DA" bg="#FAF7F2" />
      <section className="py-14 sm:py-20 bg-cream-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 space-y-3">
            <p className="text-tealbrand-600 text-sm font-extrabold uppercase tracking-[0.18em]">
              Google ocena 4,8 (700+ recenzija)
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink">
              Šta kažu roditelji o nama
            </h2>
          </div>

          <div
            className="bg-white rounded-3xl p-7 sm:p-11 shadow-sm border-2 border-tealbrand-100"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <div className="flex justify-center gap-1 text-sunny-500 mb-5">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} className="text-base" />
              ))}
            </div>

            <div className="grid" aria-live="polite">
              {slides.map((slide, index) => {
                const isActive = index === currentIndex;

                return (
                  <div
                    key={slide.author}
                    aria-hidden={!isActive}
                    className={`col-start-1 row-start-1 flex flex-col items-center justify-center text-center transition-opacity ease-out ${
                      isActive
                        ? "opacity-100 duration-300 delay-200"
                        : "opacity-0 duration-200 delay-0 pointer-events-none select-none"
                    }`}
                  >
                    <p className="text-ink-muted text-base sm:text-[17px] leading-relaxed max-w-2xl">
                      “{slide.text}”
                    </p>
                    <p className="mt-5 flex items-center justify-center gap-2 font-display font-extrabold text-tealbrand-600 text-base">
                      <GoogleMark />
                      <span>{slide.author}</span>
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Controls */}
            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Prethodni utisak"
                className="w-10 h-10 rounded-full border border-gray-200 hover:border-tealbrand-500 hover:text-tealbrand-600 flex items-center justify-center text-ink transition-colors"
              >
                <BsChevronLeft />
              </button>

              <div className="flex items-center gap-2">
                {slides.map((slide, index) => (
                  <button
                    key={slide.author}
                    type="button"
                    onClick={() => setCurrentIndex(index)}
                    aria-label={`Utisak ${index + 1}`}
                    aria-current={index === currentIndex ? "true" : undefined}
                    className={`h-2.5 rounded-full transition-all ${
                      index === currentIndex
                        ? "w-7 bg-tealbrand-500"
                        : "w-2.5 bg-tealbrand-200 hover:bg-tealbrand-500/60"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={nextSlide}
                aria-label="Sledeći utisak"
                className="w-10 h-10 rounded-full border border-gray-200 hover:border-tealbrand-500 hover:text-tealbrand-600 flex items-center justify-center text-ink transition-colors"
              >
                <BsChevronRight />
              </button>
            </div>
          </div>
        </div>
      </section>
      {showBottomWave && <WaveTop fill="#FAF7F2" bg="#F1E7DA" />}
    </div>
  );
}

function GoogleMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-4 shrink-0"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.65l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.11a6.6 6.6 0 0 1 0-4.22V7.05H2.18a11 11 0 0 0 0 9.9l3.66-2.84z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15A11 11 0 0 0 2.18 7.05l3.66 2.84c.87-2.6 3.3-4.51 6.16-4.51z"
      />
    </svg>
  );
}
