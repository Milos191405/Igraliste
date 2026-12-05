import Layout from "../../components/Layout/Layout.jsx";
import Carousel from "../../components/CarouselHome/Carousel.jsx";
import TextComponent from "../../components/TextComponent/TextComponent.jsx";
import ImageGallery from "../../components/4ImagesComponent/ImageGallery.jsx";
import PreFooterCta from "../../components/PreFooterCta/PreFooterCta.jsx";
import jelen from "../../assets/Radionice/jelen.webp";
import zec from "../../assets/Radionice/zec.webp";
import radionice1 from "../../assets/Radionice/radionice1.webp";
import radionice2 from "../../assets/Radionice/radionice2.webp";
import radionice3 from "../../assets/Radionice/radionice3.webp";
import radionice4 from "../../assets/Radionice/radionice4.webp";
import { FaFacebook, FaInstagram } from "react-icons/fa";

export const metadata = {
  title: "Kreativne radionice",
  description:
    "Kreativne radionice za decu u Novom Sadu — crtanje, oblikovanje, fina motorika, mašta i tematske aktivnosti tokom cele godine.",
};

export default function RadionicePage() {
  const textContent = [
    "Idealno mesto za decu različitih uzrasta koja uživaju u kreativnom radu — decu koja vole da crtaju, oblikuju, slažu, mažu, peku, seku, cepaju, lepe, prave i stvaraju!",
    "Za svakog učesnika radionice uvek se pronađe neka zanimljiva i maštovita aktivnost. U kreativnim radionicama svaki put se dešava nešto novo, a teme su određene aktuelnim događajima, značajnim datumima i godišnjim dobima.",
    "Cilj je da se kod mališana, od najranijeg uzrasta, razvija kreativnost i fina motorika, te da se podstiče mašta i uživanje u stvaralačkoj igri.",
  ];

  const images = [
    {
      src: radionice1.src,
      alt: "Radionica Mali kuvari",
      caption: "Mali kuvari",
    },
    {
      src: radionice2.src,
      alt: "Radionica Naše more",
      caption: "Naše more",
    },
    {
      src: radionice3.src,
      alt: "Radionica Zrno po zrno",
      caption: "Zrno po zrno...",
    },
    {
      src: radionice4.src,
      alt: "Novogodišnja radionica",
      caption: "Novogodišnja",
    },
  ];

  return (
    <Layout footerWaveBg="#F4FAE8">
      <Carousel
        compact
        eyebrow="Za male stvaraoce"
        title="Kreativne radionice u Igralištu"
        subtitle="Razvijamo maštu, kreativnost i finu motoriku kroz tematske radionice prilagođene svakom uzrastu."
        ctaLabel="Pogledaj cenovnik"
        ctaHref="/cenovnik"
        secondaryLabel="069/5547-039"
        secondaryHref="tel:+381695547039"
      />

      {/* Instagram & Facebook Schedule Note */}
      <section className="py-12 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="space-y-1.5">
            <p className="text-limebrand-600 text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em]">
              TERMINI I TEME · 1.200 RSD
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
              href="https://www.instagram.com/igraliste/?hl=sr"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-berry-500 hover:bg-berry-600 text-white font-bold text-sm transition-colors shadow-sm"
            >
              <FaInstagram className="text-base" />
              <span>Instagram</span>
            </a>
            <a
              href="https://www.facebook.com/igralistens/"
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

      <ImageGallery
        eyebrow="GALERIJA RADIONICA"
        title="Kako smo bili kreativni"
        images={images}
        className="bg-white"
      />

      <PreFooterCta
        eyebrow="PRIJAVITE SVOG MALIŠANA"
        heading="Želite da saznate temu sledeće radionice?"
        subtitle="Pozovite nas ili pošaljite poruku na Viber za informacije o narednom terminu."
      />
    </Layout>
  );
}
