import Link from "next/link";
import { contact } from "../../data/contact.js";
import Layout from "../../components/Layout/Layout.jsx";
import Carousel from "../../components/CarouselHome/Carousel.jsx";
import TextComponent from "../../components/TextComponent/TextComponent.jsx";
import PreFooterCta from "../../components/PreFooterCta/PreFooterCta.jsx";
import jelen from "../../assets/Radionice/jelen.webp";
import zec from "../../assets/Radionice/zec.webp";
import { FaFacebook, FaInstagram } from "react-icons/fa";

export const metadata = {
  title: "Kreativne radionice",
  description:
    "Kreativne radionice za decu u Novom Sadu: crtanje, oblikovanje, fina motorika, mašta i tematske aktivnosti tokom cele godine.",
};

export default function RadionicePage() {
  const textContent = [
    "Idealno mesto za decu različitih uzrasta koja uživaju u kreativnom radu, za mališane koji vole da crtaju, oblikuju, slažu, mažu, peku, seku, cepaju, lepe, prave i stvaraju!",
    "Za svakog učesnika radionice uvek se pronađe neka zanimljiva i maštovita aktivnost. U kreativnim radionicama svaki put se dešava nešto novo, a teme su određene aktuelnim događajima, značajnim datumima i godišnjim dobima.",
    "Cilj je da se kod mališana, od najranijeg uzrasta, razvija kreativnost i fina motorika, te da se podstiče mašta i uživanje u stvaralačkoj igri.",
  ];

  const previewPhotos = [
    {
      src: "/images/galerija/radionice/igraliste-radionice-01.jpg",
      alt: "Kreativna radionica u Igralištu 1",
    },
    {
      src: "/images/galerija/radionice/igraliste-radionice-02.jpg",
      alt: "Kreativna radionica u Igralištu 2",
    },
    {
      src: "/images/galerija/radionice/igraliste-radionice-03.jpg",
      alt: "Kreativna radionica u Igralištu 3",
    },
    {
      src: "/images/galerija/radionice/igraliste-radionice-04.jpg",
      alt: "Kreativna radionica u Igralištu 4",
    },
  ];

  return (
    <Layout footerWaveBg="#F1E7DA">
      <Carousel
        compact
        eyebrow="Za male stvaraoce"
        title="Kreativne radionice u Igralištu"
        subtitle="Tematske kreativne radionice prilagođene uzrastu mališana."
        ctaLabel="Pogledaj cenovnik"
        ctaHref="/cenovnik"
        image="/images/galerija/radionice/igraliste-radionice-01.jpg"
        imageAlt="Deca i animatorka zajedno u krugu na radionici u Igralištu"
        imagePosition="object-[center_45%]"
        secondaryLabel={contact.mobileDisplay}
        secondaryHref={contact.mobileHref}
      />

      {/* Instagram & Facebook Schedule Note */}
      <section className="py-12 bg-cream">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="space-y-1.5">
            <p className="text-limebrand-600 text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em]">
              TERMINI I TEME (1.200 RSD)
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink">
              Pratite najave narednih radionica
            </h2>
            <p className="text-ink-muted text-base max-w-xl">
              Na našem Instagram profilu i Facebook stranici redovno objavljujemo
              termine narednih radionica i fotografije sa održanih druženja.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 shrink-0">
            <a
              href={contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-berry-500 hover:bg-berry-600 text-white font-bold text-sm transition-colors shadow-sm"
            >
              <FaInstagram className="text-base" />
              <span>Instagram</span>
            </a>
            <a
              href={contact.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-tealbrand-500 hover:bg-tealbrand-600 text-white font-bold text-sm transition-colors shadow-sm"
            >
              <FaFacebook className="text-base" />
              <span>Facebook</span>
            </a>
          </div>
        </div>
      </section>

      <TextComponent
        eyebrow="KREATIVNI PROGRAM"
        heading="Učenje i stvaranje kroz igru"
        leftImage={jelen.src}
        rightImage={zec.src}
        text={textContent}
        surface="teal"
      />

      {/* Clean Workshops Gallery Preview */}
      <section className="py-14 sm:py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
            <p className="text-tealbrand-600 text-sm font-extrabold uppercase tracking-[0.18em]">
              GALERIJA RADIONICA
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink">
              Kako smo bili kreativni
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
            {previewPhotos.map((photo) => (
              <Link
                key={photo.src}
                href="/galerija/nase-radionice"
                className="group overflow-hidden rounded-2xl sm:rounded-3xl bg-gray-100 shadow-sm hover:shadow-md border border-gray-100 transition-shadow aspect-[4/3]"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </Link>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/galerija/nase-radionice"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-tealbrand-500 hover:bg-tealbrand-600 text-white font-bold text-sm sm:text-base transition-colors shadow-sm"
            >
              <span>Pogledaj sve fotografije sa radionica (9)</span>
              <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      <PreFooterCta
        eyebrow="PRIJAVITE SVOG MALIŠANA"
        heading="Želite da saznate temu sledeće radionice?"
        subtitle="Pozovite nas ili pošaljite poruku na Viber za informacije o narednom terminu."
      />
    </Layout>
  );
}
