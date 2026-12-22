"use client";

import { useState, useEffect, useRef } from "react";
import { FaStar, FaQuoteLeft, FaChevronLeft, FaChevronRight } from "react-icons/fa";

const REVIEWS = [
  {
    text: "Igralište je fenomenalno. Rođusi su uvek sjajni. Odličan ambijent i sadržaj, veseli domaćini, nasmejana deca. Sve preporuke!",
    author: "Goran Bajić",
    cardBg: "bg-tealbrand-50/90 border-tealbrand-200/80",
    quoteColor: "text-tealbrand-500/45",
  },
  {
    text: "Deca su prezadovoljna rođendanskom žurkom i svima se hvale da je bilo mnogo lepo. Hvala devojkama koje su radile sa decom, bile su baš kreativne!",
    author: "Porodica Bunjevački",
    cardBg: "bg-sunny-50 border-sunny-100",
    quoteColor: "text-sunny-500/50",
  },
  {
    text: "Doći u Igralište je uživanje za decu, ali i odmor za roditelje i nas bake. Uz lepu dečiju muziku i ljubazno osoblje provodimo vreme na najbolji način.",
    author: "Baka Dragana i unuk Nikola",
    cardBg: "bg-berry-50/90 border-berry-200/80",
    quoteColor: "text-berry-500/45",
  },
  {
    text: "Svi gosti su oduševljeni osobljem, mestom i prijatnom atmosferom u prostoru, kao i mi koji smo se odlučili za vašu igraonicu. Hvala na odličnim fotografijama!",
    author: "Tihana Putin",
    cardBg: "bg-limebrand-50/90 border-limebrand-200/80",
    quoteColor: "text-limebrand-600/40",
  },
  {
    text: "Predivna igraonica, čista, uredna i lepog enterijera. Deca se ovde lepo igraju, ljubaznost je super, jako ste kreativni. Ima puno knjiga i stvari za najmlađe!",
    author: "Zadovoljni roditelji",
    cardBg: "bg-tealbrand-50/90 border-tealbrand-200/80",
    quoteColor: "text-tealbrand-500/45",
  },
];

export default function ReviewsSlider() {
  const [startIndex, setStartIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(null);

  const total = REVIEWS.length;

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (isPaused || prefersReducedMotion) return;

    const timer = setInterval(() => {
      setStartIndex((prev) => (prev + 1) % total);
    }, 7000);

    return () => clearInterval(timer);
  }, [isPaused, total]);

  const showPrev = () => {
    setStartIndex((prev) => (prev - 1 + total) % total);
  };

  const showNext = () => {
    setStartIndex((prev) => (prev + 1) % total);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) showNext();
      else showPrev();
    }
    touchStartX.current = null;
  };

  // Uvek prikazujemo 3 uzastopne recenzije na desktopu (na mobilnom prvu od te 3)
  const visibleReviews = [
    REVIEWS[startIndex],
    REVIEWS[(startIndex + 1) % total],
    REVIEWS[(startIndex + 2) % total],
  ];

  return (
    <section
      aria-label="Utisci roditelja"
      className="pt-14 pb-16 sm:pt-18 sm:pb-24 bg-cream"
    >
      <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-20">
        <div className="text-center max-w-2xl mx-auto mb-11">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink">
            Utisci roditelja
          </h2>
          <p className="mt-2.5 text-base sm:text-lg text-ink/85 font-medium">
            <strong className="text-ink">★ 4,8 na Google-u</strong> · više od
            700 recenzija mama, tata, baka i deka.
          </p>
        </div>

        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {visibleReviews.map((review, idx) => (
              <article
                key={`${review.author}-${startIndex}-${idx}`}
                className={`rounded-3xl border shadow-sm p-7 sm:p-8 flex-col justify-between gap-6 transition-all duration-300 ${
                  review.cardBg
                } ${idx === 0 ? "flex" : "hidden md:flex"}`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <FaQuoteLeft className={`text-2xl ${review.quoteColor}`} />
                    <div className="flex gap-1 text-sunny-500 text-sm">
                      {[...Array(5)].map((_, i) => (
                        <FaStar key={i} />
                      ))}
                    </div>
                  </div>

                  <p className="text-base sm:text-[17px] text-ink leading-[1.75]">
                    „{review.text}“
                  </p>
                </div>

                <div className="pt-4 border-t border-ink/10">
                  <p className="font-display font-extrabold text-base text-ink">
                    {review.author}
                  </p>
                  <p className="text-xs sm:text-sm text-ink/70 mt-0.5">
                    Google recenzija
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Diskretne strelice i indikatori */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={showPrev}
              aria-label="Prethodni utisak"
              className="w-10 h-10 rounded-full bg-white border border-wood-200 text-ink hover:bg-berry-50 hover:text-berry-600 hover:border-berry-200 shadow-sm flex items-center justify-center transition-colors"
            >
              <FaChevronLeft className="size-3.5" />
            </button>

            <div className="flex items-center gap-2">
              {REVIEWS.map((review, index) => (
                <button
                  key={review.author}
                  type="button"
                  onClick={() => setStartIndex(index)}
                  aria-label={`Utisak ${index + 1}`}
                  aria-current={index === startIndex ? "true" : undefined}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    index === startIndex
                      ? "w-7 bg-tealbrand-500"
                      : "w-2.5 bg-wood-200 hover:bg-tealbrand-500/50"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={showNext}
              aria-label="Sledeći utisak"
              className="w-10 h-10 rounded-full bg-white border border-wood-200 text-ink hover:bg-berry-50 hover:text-berry-600 hover:border-berry-200 shadow-sm flex items-center justify-center transition-colors"
            >
              <FaChevronRight className="size-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
