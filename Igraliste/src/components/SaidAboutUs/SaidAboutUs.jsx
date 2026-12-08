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
  }, [isHovered]);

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
              Google ocena 4,8 · 700+ recenzija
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

            <div className="min-h-[145px] sm:min-h-[125px] flex flex-col items-center justify-center text-center">
              <p className="text-ink-muted text-base sm:text-[17px] leading-relaxed max-w-2xl">
                “{slides[currentIndex].text}”
              </p>
              <p className="mt-5 font-display font-extrabold text-tealbrand-600 text-base">
                — {slides[currentIndex].author}
              </p>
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
                {slides.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setCurrentIndex(index)}
                    aria-label={`Utisak ${index + 1}`}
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
