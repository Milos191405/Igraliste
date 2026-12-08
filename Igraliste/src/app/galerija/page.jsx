import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import Layout from "../../components/Layout/Layout.jsx";
import PreFooterCta from "../../components/PreFooterCta/PreFooterCta.jsx";
import { WaveTop } from "../../components/WaveDivider/WaveDivider.jsx";
import galleryAlbums from "../../data/galleryAlbumsData.js";

export const metadata = {
  title: "Galerija",
  description:
    "Fotografije iz dečije igraonice i rođendaonice Igralište Novi Sad — rođendani, igraonica, specijalni događaji i kreativne radionice.",
};

export default function GalerijaPage() {
  return (
    <Layout footerWaveBg="#F1E7DA">
      {/* Header & Quote */}
      <section className="bg-cream-dark pt-14 pb-12 sm:pt-20 sm:pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <p className="text-tealbrand-600 text-xs font-extrabold uppercase tracking-[0.22em]">
            GALERIJA
          </p>
          <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold text-ink leading-snug">
            “Dečije igre nisu samo igre, nego ih treba smatrati ozbiljnom dečjom
            delatnošću.”
          </h1>
          <p className="text-tealbrand-600 font-display font-extrabold text-base sm:text-lg">
            — Mišel de Montenj
          </p>
        </div>
      </section>
      <WaveTop fill="#FAF7F2" bg="#F1E7DA" />

      {/* Clean Kofer-style Album Cards */}
      <section className="py-14 sm:py-20 bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <p className="text-tealbrand-600 text-sm font-extrabold uppercase tracking-[0.18em]">
              ZAVIRITE U NAŠ PROSTOR
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink">
              Istražite naše albume
            </h2>
            <p className="text-ink-muted text-base sm:text-lg leading-7">
              Izaberite album koji želite da pogledate i zavirite u najlepše
              trenutke iz našeg Igrališta.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
            {galleryAlbums.map((album) => (
              <Link
                key={album.slug}
                href={`/galerija/${album.slug}`}
                className={`group overflow-hidden rounded-3xl bg-white shadow-sm hover:shadow-xl border border-gray-100 border-t-4 ${album.accentBorder} transition-all duration-300 hover:-translate-y-1.5 flex flex-col`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-100">
                  <img
                    src={album.cover}
                    alt={album.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span
                    className={`absolute top-4 right-4 px-3.5 py-1 rounded-full text-xs font-extrabold shadow-sm ${album.badgeClass}`}
                  >
                    {album.images.length} fotografija
                  </span>
                </div>

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-tealbrand-600">
                      {album.eyebrow}
                    </p>
                    <h3 className="mt-2 font-display text-xl sm:text-2xl font-extrabold text-ink group-hover:text-berry-500 transition-colors">
                      {album.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base leading-7 text-ink-muted">
                      {album.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-5">
                    <span className="text-sm font-bold text-ink group-hover:text-berry-500 transition-colors">
                      Pogledajte album
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-berry-50 text-berry-500 transition-all duration-300 group-hover:bg-berry-500 group-hover:text-white">
                      <FaArrowRight size={13} />
                    </span>
                  </div>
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
