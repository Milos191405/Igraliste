import Layout from "../../components/Layout/Layout.jsx";
import Carousel from "../../components/CarouselHome/Carousel.jsx";
import TextComponent from "../../components/TextComponent/TextComponent.jsx";
import ImageGallery from "../../components/4ImagesComponent/ImageGallery.jsx";
import PreFooterCta from "../../components/PreFooterCta/PreFooterCta.jsx";
import Cat1 from "../../assets/Rodjendaonica/rodjendaonica-cat1.jpeg";
import Cat2 from "../../assets/Rodjendaonica/rodjendaonica-cat2.jpeg";
import rodjendaonica1 from "../../assets/Rodjendaonica/rodjendaonica1.jpeg";
import rodjendaonica2 from "../../assets/Rodjendaonica/rodjendaonica2.jpeg";
import rodjendaonica3 from "../../assets/Rodjendaonica/rodjendaonica3.jpeg";
import rodjendaonica4 from "../../assets/Rodjendaonica/rodjendaonica4.jpeg";
import { FaUsers, FaChild, FaLock, FaUtensils } from "react-icons/fa";

export const metadata = {
  title: "Rođendaonica",
  description:
    "Organizovane proslave dečijih rođendana zatvorenog tipa u Novom Sadu — do 45 odraslih i 30 mališana, uz animaciju, fotografije, pozivnice i sokiće.",
};

const partyFacts = [
  {
    icon: FaLock,
    title: "Zatvoren tip",
    desc: "Ceo prostor je samo vaš",
    iconBg: "bg-berry-50 text-berry-500 border-berry-200",
  },
  {
    icon: FaUsers,
    title: "Do 45 odraslih",
    desc: "Prijatan kafić u istom nivou",
    iconBg: "bg-tealbrand-50 text-tealbrand-600 border-tealbrand-200",
  },
  {
    icon: FaChild,
    title: "Do 30 mališana",
    desc: "Animacija prilagođena uzrastu",
    iconBg: "bg-limebrand-50 text-limebrand-600 border-limebrand-200",
  },
  {
    icon: FaUtensils,
    title: "Hrana po izboru",
    desc: "Vaša ili naš ketering",
    iconBg: "bg-sunny-50 text-sunny-500 border-sunny-100",
  },
];

export default function RodjendaonicaPage() {
  const textContent = [
    "Svojim posetiocima Igralište nudi mogućnost organizovane proslave dečijih rođendana — bez prisustva drugih gostiju, tako da je čitav prostor samo slavljenicima i njihovim gostima na raspolaganju.",
    "Preporučuje se proslava sa maksimalno 45 odraslih osoba i 30 mališana.",
    "Hranu i torte posetioci mogu sami da obezbede, ili pak kompletnu organizaciju posluženja mogu prepustiti nama i našim saradnicima.",
  ];

  const images = [
    {
      src: rodjendaonica1.src,
      alt: "Proslava rođendana u Igralištu 1",
      caption: "Prolećne proslave",
    },
    {
      src: rodjendaonica2.src,
      alt: "Proslava rođendana u Igralištu 2",
      caption: "Letnje proslave",
    },
    {
      src: rodjendaonica3.src,
      alt: "Proslava rođendana u Igralištu 3",
      caption: "Jesenje proslave",
    },
    {
      src: rodjendaonica4.src,
      alt: "Proslava rođendana u Igralištu 4",
      caption: "Zimske proslave",
    },
  ];

  return (
    <Layout footerWaveBg="#F4FAE8">
      <Carousel
        compact
        eyebrow="Rođendaonica · Zatvoren tip"
        title="Nezaboravne i maštovite proslave rođendana"
        subtitle="Zakup igraonice i kafića, pozivnice, fotografije, sokići za decu i animacija prilagođena uzrastu."
        ctaLabel="Pogledaj cenovnik"
        ctaHref="/cenovnik"
        secondaryLabel="069/5547-039"
        secondaryHref="tel:+381695547039"
      />

      {/* Colorful Quick Facts */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {partyFacts.map((fact) => {
              const Icon = fact.icon;
              return (
                <div
                  key={fact.title}
                  className="bg-white rounded-3xl p-6 border-2 border-gray-100 shadow-sm text-center flex flex-col items-center space-y-3"
                >
                  <span
                    className={`w-16 h-16 rounded-2xl border-2 flex items-center justify-center text-2xl ${fact.iconBg}`}
                  >
                    <Icon />
                  </span>
                  <h3 className="font-display font-extrabold text-ink text-base sm:text-lg">
                    {fact.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-muted">
                    {fact.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <TextComponent
        eyebrow="PROSLAVA ROĐENDANA"
        heading="Čitavo Igralište samo za vaše slavlje"
        leftImage={Cat1.src}
        rightImage={Cat2.src}
        text={textContent}
        surface="berry"
      />

      <ImageGallery
        eyebrow="ATMOSFERA SA PROSLAVA"
        title="Naši drugari su se ovako proveli"
        images={images}
        className="bg-white"
      />

      <PreFooterCta
        eyebrow="ROĐENDANI VEĆ OD 18.000 RSD"
        heading="Zakažite rođendanski termin"
        subtitle="Radnim danom 18.000 RSD · Vikendom uveče 20.000 RSD · Vikendom dnevni termini 23.000 RSD."
      />
    </Layout>
  );
}
