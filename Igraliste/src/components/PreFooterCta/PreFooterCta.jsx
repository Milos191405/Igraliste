import Link from "next/link";
import { WaveTop } from "../WaveDivider/WaveDivider";
import { contact } from "../../data/contact.js";

export default function PreFooterCta({
  eyebrow = "VAŠA PROSLAVA POČINJE OVDE",
  heading = "Spremni za igru ili proslavu rođendana?",
  subtitle = "Pozovite nas da proverimo slobodan termin ili pogledajte naš cenovnik.",
  secondaryLabel = "Pogledaj cenovnik",
  secondaryHref = "/cenovnik",
  topWaveBg = "#FAF7F2",
  surface = "sand",
  ctaClassName = "bg-tealbrand-500 hover:bg-tealbrand-600",
}) {
  const isExternalSecondary =
    secondaryHref?.startsWith("http") ||
    secondaryHref?.startsWith("viber:") ||
    secondaryHref?.startsWith("tel:") ||
    secondaryHref?.startsWith("mailto:");

  const isWhite = surface === "white";
  const waveFill = isWhite ? "#FAF7F2" : "#F1E7DA";
  const sectionBg = isWhite ? "bg-cream" : "bg-cream-dark";

  return (
    <div className="w-full">
      <WaveTop fill={waveFill} bg={topWaveBg} />
      <section className={`${sectionBg} py-16 sm:py-20`}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <p className="text-tealbrand-600 text-sm font-extrabold uppercase tracking-[0.18em]">
            {eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink leading-snug">
            {heading}
          </h2>
          <p className="text-ink-muted text-base sm:text-lg max-w-xl mx-auto leading-7">
            {subtitle}
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-3">
            <a
              href={contact.mobileHref}
              className={`inline-flex items-center justify-center px-7 py-3.5 rounded-full ${ctaClassName} text-white font-bold text-sm sm:text-base transition-colors shadow-sm`}
            >
              Pozovite: {contact.mobileDisplay}
            </a>
            {secondaryLabel &&
              (isExternalSecondary ? (
                <a
                  href={secondaryHref}
                  className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-white hover:bg-tealbrand-50 text-ink border-2 border-tealbrand-200 font-bold text-sm sm:text-base transition-colors"
                >
                  {secondaryLabel}
                </a>
              ) : (
                <Link
                  href={secondaryHref}
                  className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-white hover:bg-tealbrand-50 text-ink border-2 border-tealbrand-200 font-bold text-sm sm:text-base transition-colors"
                >
                  {secondaryLabel}
                </Link>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
}
