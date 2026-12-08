"use client";

import { useState, useRef } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const defaultImages = [
  {
    src: "/images/galerija/igraonica/igraliste-igraonica-01.jpg",
    alt: "Prostor dečije igraonice Igralište Novi Sad",
  },
  {
    src: "/images/galerija/rodjendaonica/igraliste-rodjendaonica-01.jpg",
    alt: "Proslava dečijeg rođendana u Igralištu",
  },
  {
    src: "/images/galerija/igraonica/igraliste-igraonica-05.jpg",
    alt: "Dečiji kutak i igračke za igre uloga u Igralištu",
  },
  {
    src: "/images/galerija/specijalni-dogadjaji/igraliste-specijalni-01.jpg",
    alt: "Specijalni događaji i maskenbali u Igralištu",
  },
  {
    src: "/images/galerija/radionice/igraliste-radionice-01.jpg",
    alt: "Kreativne radionice za mališane u Igralištu",
  },
  {
    src: "/images/galerija/rodjendaonica/igraliste-rodjendaonica-06.jpg",
    alt: "Atmosfera sa rođendanskih proslava u Igralištu",
  },
];

export default function PhotoCarousel({ images = defaultImages }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef(null);

  if (!images || images.length === 0) {
    return null;
  }

  const showPrevious = () => {
    setActiveIndex((index) => (index - 1 + images.length) % images.length);
  };

  const showNext = () => {
    setActiveIndex((index) => (index + 1) % images.length);
  };

  const handleKeyDown = (event) => {
    if (event.key === "ArrowLeft") showPrevious();
    if (event.key === "ArrowRight") showNext();
  };

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const diffX = touchStartX.current - event.changedTouches[0].clientX;
    if (Math.abs(diffX) > 40) {
      if (diffX > 0) showNext();
      else showPrevious();
    }
    touchStartX.current = null;
  };

  return (
    <div
      role="region"
      aria-label="Fotografije igraonice Igralište"
      aria-roledescription="karusel"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="mx-auto max-w-5xl focus-visible:outline-none"
    >
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-gray-100 shadow-sm select-none sm:aspect-[16/9] sm:rounded-3xl"
      >
        {images.map((image, index) => {
          const isActive = index === activeIndex;
          return (
            <img
              key={`${image.src}-${index}`}
              src={image.src}
              alt={image.alt}
              aria-hidden={!isActive}
              className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 ease-out group-hover:scale-[1.02] ${
                isActive
                  ? "z-10 opacity-100"
                  : "pointer-events-none z-0 opacity-0"
              }`}
            />
          );
        })}

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={showPrevious}
              aria-label="Prikaži prethodnu fotografiju"
              className="absolute left-3 top-1/2 z-20 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow-md transition duration-200 hover:scale-110 hover:bg-tealbrand-500 hover:text-white sm:left-5 sm:h-12 sm:w-12"
            >
              <FaChevronLeft aria-hidden="true" size={16} />
            </button>

            <button
              type="button"
              onClick={showNext}
              aria-label="Prikaži sledeću fotografiju"
              className="absolute right-3 top-1/2 z-20 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow-md transition duration-200 hover:scale-110 hover:bg-tealbrand-500 hover:text-white sm:right-5 sm:h-12 sm:w-12"
            >
              <FaChevronRight aria-hidden="true" size={16} />
            </button>
          </>
        )}
      </div>

      {images.length > 1 && (
        <div className="mt-4 flex flex-col items-center gap-2">
          <div className="flex items-center justify-center gap-2">
            {images.map((image, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={`${image.src}-dot-${index}`}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Prikaži fotografiju ${index + 1}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    isActive
                      ? "w-7 bg-tealbrand-500"
                      : "w-2.5 bg-ink/20 hover:bg-ink/45"
                  }`}
                />
              );
            })}
          </div>

          <p
            aria-live="polite"
            className="text-center text-xs font-semibold text-ink-muted sm:text-sm"
          >
            {activeIndex + 1} / {images.length}
          </p>
        </div>
      )}
    </div>
  );
}
