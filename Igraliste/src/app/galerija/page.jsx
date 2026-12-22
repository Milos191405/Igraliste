import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import Layout from "../../components/Layout/Layout.jsx";
import galleryAlbums from "../../data/galleryAlbumsData.js";

export const metadata = {
  title: "Galerija",
  description:
    "Fotografije iz dečije igraonice i rođendaonice Igralište Novi Sad: rođendani, igraonica, specijalni događaji i kreativne radionice.",
};

export default function GalerijaPage() {
  return (
    <Layout showFooterWave={false}>
      {/* Header & Quote sa postepenim prelazom iz krem-belog hedera (#FFFDFB) u pesak (#F1E7DA) */}
      <section className="bg-gradient-to-b from-[#FFFDFB] via-[#F7F1E7] to-[#F1E7DA] pt-14 pb-10 sm:pt-20 sm:pb-14">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center space-y-4">
          <p className="font-display text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em] text-tealbrand-600">
            Galerija
          </p>
          <h1 className="font-hand text-3xl sm:text-4xl md:text-[44px] font-bold text-ink leading-[1.28]">
            „Dečije igre nisu samo igre, nego ih treba smatrati ozbiljnom dečjom
            delatnošću.“
          </h1>
          <p className="font-display text-tealbrand-600 font-extrabold text-base sm:text-lg">
            Mišel de Montenj
          </p>
        </div>
      </section>

      {/* Lagani prelaz: cream-dark -> cream */}
      <div
        aria-hidden="true"
        className="h-14 sm:h-16 w-full bg-gradient-to-b from-[#F1E7DA] to-[#FAF7F2]"
      />

      {/* Album Cards */}
      <section className="pt-8 pb-16 sm:pt-12 sm:pb-24 bg-cream">
        <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-20">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-2.5">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink">
              Istražite naše albume
            </h2>
            <p className="text-ink/85 text-base sm:text-lg font-medium leading-relaxed">
              Izaberite album i zavirite u prostor, proslave i radionice u našem
              Igralištu.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
            {galleryAlbums.map((album) => (
              <Link
                key={album.slug}
                href={`/galerija/${album.slug}`}
                className={`group overflow-hidden rounded-3xl bg-white shadow-sm hover:shadow-md border border-wood-200/70 border-t-4 ${album.accentBorder} transition-all duration-300 hover:-translate-y-1 flex flex-col`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-cream-dark">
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
                    <h3 className="font-display text-xl sm:text-2xl font-extrabold text-ink group-hover:text-berry-500 transition-colors">
                      {album.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base leading-7 text-ink/85 font-medium">
                      {album.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-wood-100 pt-5">
                    <span className="text-sm sm:text-[15px] font-bold text-ink group-hover:text-berry-500 transition-colors">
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
    </Layout>
  );
}
