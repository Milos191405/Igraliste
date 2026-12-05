import Link from "next/link";
import Layout from "../../components/Layout/Layout.jsx";
import PreFooterCta from "../../components/PreFooterCta/PreFooterCta.jsx";
import { WaveTop } from "../../components/WaveDivider/WaveDivider.jsx";
import specialEvents from "../../data/specialEventsData.js";

export const metadata = {
  title: "Naši specijalni događaji",
  description:
    "Albumi sa specijalnih događaja u dečijoj igraonici Igralište Novi Sad — maskenbali, Nova godina i Deda Mraz.",
};

export default function NasiSpecijalniDogadjajiPage() {
  return (
    <Layout footerWaveBg="#F4FAE8">
      {/* Header Band */}
      <section className="bg-berry-50 pt-14 pb-12 sm:pt-20 sm:pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <Link
            href="/galerija"
            className="inline-flex items-center gap-1 text-sm font-bold text-berry-500 hover:text-berry-600"
          >
            ← Nazad na galeriju
          </Link>
          <p className="text-tealbrand-600 text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em] pt-2">
            ALBUMI SA DRUŽENJA
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink">
            Naši specijalni događaji
          </h1>
          <p className="text-ink-muted text-base sm:text-lg max-w-2xl mx-auto leading-7">
            Izaberite album da pogledate fotografije sa naših maskenbala,
            novogodišnjih druženja i posebnih dečijih radionica.
          </p>
        </div>
      </section>
      <WaveTop fill="#FFFFFF" bg="#FDF2F8" />

      {/* Album Cards Grid */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {specialEvents.map((album) => (
              <Link
                key={album.slug}
                href={`/nasi-specijalni-dogadjaji/${album.slug}`}
                className={`group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-lg border border-gray-100 border-t-4 ${album.accentBorder} transition-all duration-300 hover:-translate-y-1 flex flex-col`}
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-gray-50 relative">
                  <img
                    src={album.cover}
                    alt={album.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span
                    className={`absolute top-4 right-4 px-3.5 py-1 rounded-full text-xs font-extrabold shadow-sm ${album.badgeClass}`}
                  >
                    {album.images.length} fotografija
                  </span>
                </div>

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-tealbrand-600">
                      {album.eyebrow}
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink group-hover:text-berry-500 transition-colors">
                      {album.title}
                    </h2>
                    <p className="text-ink-muted text-sm sm:text-base leading-relaxed">
                      {album.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-berry-500 font-bold text-base">
                    Otvori album <span>→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <PreFooterCta />
    </Layout>
  );
}
