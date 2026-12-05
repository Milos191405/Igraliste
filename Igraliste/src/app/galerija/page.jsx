import Layout from "../../components/Layout/Layout.jsx";
import ImageGallery from "../../components/4ImagesComponent/ImageGallery.jsx";
import PreFooterCta from "../../components/PreFooterCta/PreFooterCta.jsx";
import { WaveTop } from "../../components/WaveDivider/WaveDivider.jsx";

import galerija2 from "../../assets/Galerija/decije-mudrolije.webp";
import galerija3 from "../../assets/Galerija/sovaA.webp";
import galerija4 from "../../assets/Galerija/igraliste-momenti.webp";
import galerija5 from "../../assets/Galerija/igraliste-momenti1.webp";
import galerija6 from "../../assets/Galerija/igraliste-momenti2.webp";
import galerija7 from "../../assets/Galerija/igraliste-momenti3.webp";

import rodjendaonica1 from "../../assets/Rodjendaonica/rodjendaonica1.jpeg";
import rodjendaonica2 from "../../assets/Rodjendaonica/rodjendaonica2.jpeg";
import rodjendaonica3 from "../../assets/Rodjendaonica/rodjendaonica3.jpeg";
import rodjendaonica4 from "../../assets/Rodjendaonica/rodjendaonica4.jpeg";

import RodjendaniGalerija from "../../components/Galerie/galerija-torta.webp";
import IgraonicaGalerija from "../../components/Galerie/galerija-nasaigraonica.webp";
import SpecijalniDogadjajiGalerija from "../../components/Galerie/galerija-specijalni-dogadjaji.webp";
import RadionicaGalerija from "../../components/Galerie/galerija-radionica.webp";

export const metadata = {
  title: "Galerija",
  description:
    "Fotografije iz dečije igraonice i rođendaonice Igralište Novi Sad — rođendani, radionice, maskenbali i svakodnevna igra.",
};

const categoryAlbums = [
  {
    src: RodjendaniGalerija.src,
    alt: "Naša rođendaonica",
    caption: "Naša rođendaonica",
    link: "/rodjendaonica",
  },
  {
    src: IgraonicaGalerija.src,
    alt: "Naša igraonica",
    caption: "Naša igraonica",
    link: "/",
  },
  {
    src: SpecijalniDogadjajiGalerija.src,
    alt: "Naši specijalni događaji",
    caption: "Naši specijalni događaji",
    link: "/nasi-specijalni-dogadjaji",
  },
  {
    src: RadionicaGalerija.src,
    alt: "Naše radionice",
    caption: "Naše radionice",
    link: "/radionice",
  },
];

const birthdayPhotos = [
  {
    src: rodjendaonica1.src,
    alt: "Proslava rođendana 1",
    caption: "Proslava rođendana 1",
  },
  {
    src: rodjendaonica2.src,
    alt: "Proslava rođendana 2",
    caption: "Proslava rođendana 2",
  },
  {
    src: rodjendaonica3.src,
    alt: "Proslava rođendana 3",
    caption: "Proslava rođendana 3",
  },
  {
    src: rodjendaonica4.src,
    alt: "Proslava rođendana 4",
    caption: "Proslava rođendana 4",
  },
];

const momentCards = [
  { src: galerija5.src, alt: "Igralište momenti 1" },
  { src: galerija4.src, alt: "Igralište momenti" },
  { src: galerija6.src, alt: "Igralište momenti 2" },
  { src: galerija2.src, alt: "Dečije mudrolije" },
  { src: galerija3.src, alt: "Ilustracija sova" },
  { src: galerija7.src, alt: "Igralište momenti 3" },
];

export default function GalerijaPage() {
  return (
    <Layout footerWaveBg="#F4FAE8">
      {/* Header & Quote (Fresh Aqua Teal) */}
      <section className="bg-tealbrand-50 pt-14 pb-12 sm:pt-20 sm:pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <p className="text-tealbrand-600 text-xs font-extrabold uppercase tracking-[0.22em]">
            GALERIJA
          </p>
          <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold text-ink leading-snug">
            “Dečije igre nisu samo igre, nego ih treba smatrati ozbiljnom dečjom
            delatnošću.”
          </h1>
          <p className="text-berry-500 font-display font-extrabold text-base sm:text-lg">
            — Mišel de Montenj
          </p>
        </div>
      </section>
      <WaveTop fill="#FFFFFF" bg="#ECFAF8" />

      {/* Category Albums (White) */}
      <ImageGallery
        eyebrow="ZAVIRITE U NAŠ PROSTOR"
        title="Albumi po kategorijama"
        subtitle="Izaberite kategoriju da vidite više fotografija"
        images={categoryAlbums}
        className="bg-white"
      />

      {/* Moments Graphics Grid (Soft Berry Pink) */}
      <WaveTop fill="#FDF2F8" bg="#FFFFFF" />
      <section className="py-14 sm:py-20 bg-berry-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <p className="text-berry-500 text-xs font-extrabold uppercase tracking-[0.22em]">
              IGRALIŠTE MOMENTI
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink">
              Dečije mudrolije i osmesi
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 items-center">
            {momentCards.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center justify-center p-2 transition-transform duration-300 hover:scale-105"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full max-w-[340px] h-auto object-contain mix-blend-multiply"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
      <WaveTop fill="#FFFFFF" bg="#FDF2F8" />

      {/* Birthday Photos (White) */}
      <ImageGallery
        eyebrow="PROSLAVE"
        title="Trenuci sa rođendana"
        images={birthdayPhotos}
        className="bg-white"
      />

      <PreFooterCta />
    </Layout>
  );
}
