import Link from "next/link";
import { FaPhoneAlt, FaStar } from "react-icons/fa";
import { WaveBottom } from "../WaveDivider/WaveDivider";

function Hero({
  eyebrow = "IGRAONICA IGRALIŠTE, NOVI SAD",
  title = "",
  subtitle = "",
  ctaLabel = "Pogledaj cenovnik",
  ctaHref = "/cenovnik",
  ctaClassName = "bg-tealbrand-500 hover:bg-tealbrand-600",
  secondaryLabel = "",
  secondaryHref = "",
  compact = false,
  waveFill = "#FAF7F2",
  image = "/images/hero-igraliste.jpg",
  imageAlt = "Dečija igraonica i rođendaonica Igralište Novi Sad",
  imagePosition = "object-[center_45%]",
}) {
  const imageSrc = typeof image === "string" ? image : image?.src;

  return (
    <section
      className={`relative isolate flex w-full items-end overflow-hidden ${
        compact
          ? "min-h-[380px] pb-20 pt-20 sm:min-h-[460px] lg:min-h-[500px]"
          : "min-h-[520px] pb-24 pt-20 sm:min-h-[620px] sm:pb-24 sm:pt-24 lg:min-h-[680px]"
      }`}
    >
      {/* Full-bleed Static Hero Photo — subtle warm golden tint to harmonize with cream/sand palette */}
      <img
        src={imageSrc}
        alt={imageAlt}
        fetchPriority="high"
        className={`absolute inset-0 w-full h-full object-cover ${imagePosition} sepia-[0.12] saturate-[1.06] brightness-[1.01]`}
      />
      <div className="absolute inset-0 bg-[#E6C48B]/10 pointer-events-none" />

      {/* Responsive Scrim: warm deep contrast so white text is super crisp */}
      <div className="absolute inset-0 bg-[#1F272B]/55 md:bg-transparent md:bg-gradient-to-r md:from-[#1F272B]/75 md:via-[#1F272B]/40 md:to-transparent" />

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
            <h1 className="font-display text-3xl font-extrabold sm:text-4xl lg:text-5xl drop-shadow-sm">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-4 max-w-xl text-base leading-7 text-white/95 drop-shadow-sm sm:mt-5 sm:text-xl sm:leading-8">
                {subtitle}
              </p>
            )}
            {(ctaLabel || secondaryLabel) && (
              <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3.5">
                {ctaLabel && (
                  <Link
                    href={ctaHref}
                    className={`inline-flex items-center justify-center px-8 py-4 rounded-full ${ctaClassName} text-white font-bold text-base sm:text-lg transition-colors shadow-lg`}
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

      {/* Bottom Organic Wave Cutout */}
      <WaveBottom
        fill={waveFill}
        className="absolute bottom-0 inset-x-0 z-10"
      />
    </section>
  );
}

export default Hero;
