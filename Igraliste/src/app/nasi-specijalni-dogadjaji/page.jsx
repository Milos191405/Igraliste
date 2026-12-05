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

export const metadata = {
  title: "Naši specijalni događaji",
  description:
    "Maskenbali i specijalni događaji u dečijoj igraonici Igralište Novi Sad.",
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

export default function NasiSpecijalniDogadjajiPage() {
  return (
    <Layout footerWaveBg="#F4FAE8">
      <section className="bg-berry-50 pt-14 pb-12 sm:pt-20 sm:pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <Link
            href="/galerija"
            className="inline-flex items-center gap-1 text-sm font-bold text-berry-500 hover:text-berry-600"
          >
            ← Nazad na galeriju
          </Link>
          <p className="text-tealbrand-600 text-xs font-extrabold uppercase tracking-[0.22em] pt-2">
            MASKENBALI U IGRALIŠTU
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-ink">
            Naši specijalni događaji
          </h1>
          <p className="text-ink-muted text-base max-w-2xl mx-auto leading-relaxed">
            U Igralištu vole da se okupljaju princeze, heroji, policajci, dobre
            vile, vatrogasci, duhovi, veštice — i svima njima je zajedničko da
            vole da se igraju!
          </p>
        </div>
      </section>
      <WaveTop fill="#FFFFFF" bg="#FDF2F8" />

      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {specijalniImages.map((img, idx) => (
              <div
                key={idx}
                className="rounded-3xl overflow-hidden shadow-sm hover:shadow-md border border-gray-100 transition-shadow bg-gray-50"
              >
                <img
                  src={img.src}
                  alt={`Maskenbal u Igralištu ${idx + 1}`}
                  className="w-full h-72 object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <PreFooterCta />
    </Layout>
  );
}
