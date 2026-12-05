import Link from "next/link";
import { WaveTop } from "../WaveDivider/WaveDivider";

export default function PreFooterCta({
  eyebrow = "VAŠA PROSLAVA POČINJE OVDE",
  heading = "Spremni za igru ili proslavu rođendana?",
  subtitle = "Pozovite nas da proverimo slobodan termin ili pogledajte naš cenovnik.",
  topWaveBg = "#FFFFFF",
}) {
  return (
    <div className="w-full">
      <WaveTop fill="#F4FAE8" bg={topWaveBg} />
      <section className="bg-limebrand-50 py-14 sm:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <p className="text-limebrand-600 text-xs font-extrabold uppercase tracking-[0.22em]">
            {eyebrow}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold text-ink">
            {heading}
          </h2>
          <p className="text-ink-muted text-base max-w-xl mx-auto">
            {subtitle}
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-3">
            <a
              href="tel:+381695547039"
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-berry-500 hover:bg-berry-600 text-white font-bold text-sm sm:text-[15px] transition-colors shadow-sm"
            >
              Pozovite: 069/5547-039
            </a>
            <Link
              href="/cenovnik"
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-white hover:bg-tealbrand-50 text-ink border-2 border-tealbrand-200 font-bold text-sm sm:text-[15px] transition-colors"
            >
              Pogledaj cenovnik
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
