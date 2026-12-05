import Link from "next/link";
import Layout from "../../components/Layout/Layout.jsx";
import PreFooterCta from "../../components/PreFooterCta/PreFooterCta.jsx";
import { WaveTop } from "../../components/WaveDivider/WaveDivider.jsx";

import specijalni1 from "../../assets/Galerija/NasiSpecijalniDogadjaji/specijalni1.webp";
import specijalni2 from "../../assets/Galerija/NasiSpecijalniDogadjaji/specijalni2.webp";
import specijalni3 from "../../assets/Galerija/NasiSpecijalniDogadjaji/specijalni3.webp";
import specijalni4 from "../../assets/Galerija/NasiSpecijalniDogadjaji/specijalni4.webp";
import specijalni5 from "../../assets/Galerija/NasiSpecijalniDogadjaji/specijalni5.webp";
import specijalni6 from "../../assets/Galerija/NasiSpecijalniDogadjaji/specijalni6.webp";
import specijalni7 from "../../assets/Galerija/NasiSpecijalniDogadjaji/specijalni7.webp";
import specijalni8 from "../../assets/Galerija/NasiSpecijalniDogadjaji/specijalni8.webp";
import specijalni9 from "../../assets/Galerija/NasiSpecijalniDogadjaji/specijalni9.webp";

import dedamraz1 from "../../assets/Galerija/NasiSpecijalniDogadjaji/dedamraz1.webp";
import dedamraz2 from "../../assets/Galerija/NasiSpecijalniDogadjaji/dedamraz2.webp";
import dedamraz3 from "../../assets/Galerija/NasiSpecijalniDogadjaji/dedamraz3.webp";
import dedamraz4 from "../../assets/Galerija/NasiSpecijalniDogadjaji/dedamraz4.webp";
import dedamraz5 from "../../assets/Galerija/NasiSpecijalniDogadjaji/dedamraz5.webp";
import dedamraz6 from "../../assets/Galerija/NasiSpecijalniDogadjaji/dedamraz6.webp";
import dedamraz7 from "../../assets/Galerija/NasiSpecijalniDogadjaji/dedamraz7.webp";
import dedamraz8 from "../../assets/Galerija/NasiSpecijalniDogadjaji/dedamraz8.webp";
import dedamraz9 from "../../assets/Galerija/NasiSpecijalniDogadjaji/dedamraz9.webp";

export const metadata = {
  title: "Naši specijalni događaji",
  description:
    "Maskenbali, novogodišnja druženja sa Deda Mrazom i specijalni događaji u dečijoj igraonici Igralište Novi Sad.",
};

const specijalniImages = [
  specijalni1,
  specijalni2,
  specijalni3,
  specijalni4,
  specijalni5,
  specijalni6,
  specijalni7,
  specijalni8,
  specijalni9,
];

const dedamrazImages = [
  dedamraz1,
  dedamraz2,
  dedamraz3,
  dedamraz4,
  dedamraz5,
  dedamraz6,
  dedamraz7,
  dedamraz8,
  dedamraz9,
];

export default function NasiSpecijalniDogadjajiPage() {
  return (
    <Layout footerWaveBg="#FFFFFF">
      {/* Header Band (Soft Berry Pink) */}
      <section className="bg-berry-50 pt-14 pb-12 sm:pt-20 sm:pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <Link
            href="/galerija"
            className="inline-flex items-center gap-1 text-sm font-bold text-berry-500 hover:text-berry-600"
          >
            ← Nazad na galeriju
          </Link>
          <p className="text-tealbrand-600 text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em] pt-2">
            MASKENBALI I PRAZNIČNA DRUŽENJA
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink">
            Naši specijalni događaji
          </h1>
          <p className="text-ink-muted text-base sm:text-lg max-w-2xl mx-auto leading-7">
            U Igralištu vole da se okupljaju princeze, heroji, policajci, dobre
            vile, vatrogasci, duhovi, veštice — i svima njima je zajedničko da
            vole da se igraju!
          </p>
        </div>
      </section>
      <WaveTop fill="#FFFFFF" bg="#FDF2F8" />

      {/* Maskenbali Grid (White) */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <p className="text-berry-500 text-sm font-extrabold uppercase tracking-[0.18em]">
              OKTOBAR U IGRALIŠTU
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink">
              Maskenbali u Igralištu
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {specijalniImages.map((img, idx) => (
              <div
                key={idx}
                className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm hover:shadow-md border border-gray-100 transition-shadow bg-gray-50"
              >
                <img
                  src={img.src}
                  alt={`Maskenbal u Igralištu ${idx + 1}`}
                  className="w-full h-52 sm:h-72 object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deda Mraz Grid (Fresh Aqua Teal) */}
      <WaveTop fill="#ECFAF8" bg="#FFFFFF" />
      <section className="py-14 sm:py-20 bg-tealbrand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2.5">
            <p className="text-tealbrand-600 text-sm font-extrabold uppercase tracking-[0.18em]">
              NOVOGODIŠNJE ČAROLIJE
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink">
              Deda Mraz u Igralištu
            </h2>
            <p className="text-ink-muted text-base sm:text-lg leading-7">
              Praznična druženja, paketići, kreativne radionice i najlepši
              novogodišnji osmesi naših mališana.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {dedamrazImages.map((img, idx) => (
              <div
                key={idx}
                className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm hover:shadow-md border-2 border-white transition-shadow bg-white"
              >
                <img
                  src={img.src}
                  alt={`Deda Mraz u Igralištu ${idx + 1}`}
                  className="w-full h-52 sm:h-72 object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* White PreFooterCta -> Dark Footer */}
      <PreFooterCta surface="white" topWaveBg="#ECFAF8" />
    </Layout>
  );
}
