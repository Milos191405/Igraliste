import Link from "next/link";
import Layout from "../../../components/Layout/Layout.jsx";
import PreFooterCta from "../../../components/PreFooterCta/PreFooterCta.jsx";
import { WaveTop } from "../../../components/WaveDivider/WaveDivider.jsx";
import GalleryGrid from "../../../components/GalleryGrid/GalleryGrid.jsx";
import galleryAlbums from "../../../data/galleryAlbumsData.js";

export async function generateStaticParams() {
  return galleryAlbums.map((album) => ({
    slug: album.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const album = galleryAlbums.find((item) => item.slug === slug);

  return {
    title: album ? `${album.title} — Galerija` : "Galerija",
    description:
      album?.description ||
      "Fotografije iz dečije igraonice i rođendaonice Igralište Novi Sad.",
  };
}

export default async function GalleryAlbumPage({ params }) {
  const { slug } = await params;
  const album = galleryAlbums.find((item) => item.slug === slug);

  if (!album) {
    return (
      <Layout footerWaveBg="#FAF7F2">
        <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-4">
          <h1 className="font-display text-2xl font-extrabold text-ink">
            Album nije pronađen
          </h1>
          <Link
            href="/galerija"
            className="inline-block px-6 py-3 rounded-full bg-berry-500 text-white font-bold text-sm"
          >
            ← Nazad na galeriju
          </Link>
        </div>
      </Layout>
    );
  }

  const otherAlbums = galleryAlbums.filter((item) => item.slug !== album.slug);

  return (
    <Layout footerWaveBg="#F1E7DA">
      <section className={`${album.headerBg} pt-14 pb-12 sm:pt-20 sm:pb-16`}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <Link
            href="/galerija"
            className="inline-flex items-center gap-1 text-sm font-bold text-berry-500 hover:text-berry-600"
          >
            ← Nazad na galeriju
          </Link>
          <p className="text-tealbrand-600 text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em] pt-2">
            {album.eyebrow} · {album.images.length} FOTOGRAFIJA
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink">
            {album.title}
          </h1>
          <p className="text-ink-muted text-base sm:text-lg max-w-2xl mx-auto leading-7">
            {album.description}
          </p>
        </div>
      </section>
      <WaveTop fill="#FAF7F2" bg={album.headerWave} />

      <section className="py-14 sm:py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <GalleryGrid images={album.images} />

          <div className="mt-14 pt-10 border-t border-gray-100 text-center space-y-5">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-tealbrand-600">
              POGLEDAJTE I OSTALE ALBUME
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {otherAlbums.map((other) => (
                <Link
                  key={other.slug}
                  href={`/galerija/${other.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gray-50 hover:bg-berry-50 text-ink hover:text-berry-500 border border-gray-200 hover:border-berry-200 font-bold text-sm transition-colors"
                >
                  <span>{other.title}</span>
                  <span className="text-xs opacity-70">
                    ({other.images.length})
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <PreFooterCta />
    </Layout>
  );
}
