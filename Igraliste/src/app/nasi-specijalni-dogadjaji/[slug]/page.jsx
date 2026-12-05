import Link from "next/link";
import Layout from "../../../components/Layout/Layout.jsx";
import PreFooterCta from "../../../components/PreFooterCta/PreFooterCta.jsx";
import { WaveTop } from "../../../components/WaveDivider/WaveDivider.jsx";
import specialEvents from "../../../data/specialEventsData.js";

export async function generateStaticParams() {
  return specialEvents.map((album) => ({
    slug: album.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const album = specialEvents.find((item) => item.slug === slug);

  return {
    title: album ? album.title : "Naši specijalni događaji",
    description:
      album?.description ||
      "Fotografije sa specijalnih događaja u dečijoj igraonici Igralište Novi Sad.",
  };
}

export default async function SpecialEventAlbumPage({ params }) {
  const { slug } = await params;
  const album = specialEvents.find((item) => item.slug === slug);

  if (!album) {
    return (
      <Layout footerWaveBg="#FFFFFF">
        <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-4">
          <h1 className="font-display text-2xl font-extrabold text-ink">
            Album nije pronađen
          </h1>
          <Link
            href="/nasi-specijalni-dogadjaji"
            className="inline-block px-6 py-3 rounded-full bg-berry-500 text-white font-bold text-sm"
          >
            ← Svi specijalni događaji
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout footerWaveBg="#F4FAE8">
      <section className={`${album.headerBg} pt-14 pb-12 sm:pt-20 sm:pb-16`}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <Link
            href="/nasi-specijalni-dogadjaji"
            className="inline-flex items-center gap-1 text-sm font-bold text-berry-500 hover:text-berry-600"
          >
            ← Svi specijalni događaji
          </Link>
          <p className="text-tealbrand-600 text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em] pt-2">
            {album.eyebrow}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink">
            {album.title}
          </h1>
          <p className="text-ink-muted text-base sm:text-lg max-w-2xl mx-auto leading-7">
            {album.description}
          </p>
        </div>
      </section>
      <WaveTop fill="#FFFFFF" bg={album.headerWave} />

      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {album.images.map((img, idx) => (
              <div
                key={idx}
                className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm hover:shadow-md border border-gray-100 transition-shadow bg-gray-50"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-52 sm:h-72 object-cover hover:scale-105 transition-transform duration-500"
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
