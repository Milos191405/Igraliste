import Link from "next/link";
import { contact } from "../../data/contact.js";
import Layout from "../../components/Layout/Layout.jsx";
import Carousel from "../../components/CarouselHome/Carousel.jsx";
import TextComponent from "../../components/TextComponent/TextComponent.jsx";
import PreFooterCta from "../../components/PreFooterCta/PreFooterCta.jsx";
import Cat1 from "../../assets/Rodjendaonica/rodjendaonica-cat1.jpeg";
import Cat2 from "../../assets/Rodjendaonica/rodjendaonica-cat2.jpeg";
import { FaUsers, FaChild, FaLock, FaUtensils } from "react-icons/fa";

export const metadata = {
  title: "Rođendaonica",
  description:
    "Organizovane proslave dečijih rođendana zatvorenog tipa u Novom Sadu, do 45 odraslih i 30 mališana, uz animaciju, fotografije, pozivnice i sokiće.",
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
    "Svojim posetiocima Igralište nudi mogućnost organizovane proslave dečijih rođendana bez prisustva drugih gostiju, tako da je čitav prostor samo slavljenicima i njihovim gostima na raspolaganju.",
    "Preporučuje se proslava sa maksimalno 45 odraslih osoba i 30 mališana.",
    "Hranu i torte posetioci mogu sami da obezbede, ili pak kompletnu organizaciju posluženja mogu prepustiti nama i našim saradnicima.",
  ];

  const previewPhotos = [
    {
      src: "/images/galerija/rodjendaonica/igraliste-rodjendaonica-01.jpg",
      alt: "Proslava rođendana u Igralištu 1",
    },
    {
      src: "/images/galerija/rodjendaonica/igraliste-rodjendaonica-02.jpg",
      alt: "Proslava rođendana u Igralištu 2",
    },
    {
      src: "/images/galerija/rodjendaonica/igraliste-rodjendaonica-03.jpg",
      alt: "Proslava rođendana u Igralištu 3",
    },
    {
      src: "/images/galerija/rodjendaonica/igraliste-rodjendaonica-04.jpg",
      alt: "Proslava rođendana u Igralištu 4",
    },
  ];

  return (
    <Layout footerWaveBg="#F1E7DA">
      <Carousel
        compact
        eyebrow="Rođendaonica zatvorenog tipa"
        title="Proslave dečijih rođendana zatvorenog tipa"
        subtitle="Zakup igraonice i kafića, pozivnice, fotografije, sokići za decu i animacija prilagođena uzrastu."
        image="/images/galerija/rodjendaonica/igraliste-rodjendaonica-13.jpg"
        imageAlt="Proslava dečijeg rođendana sa tortom u Igralištu"
        imagePosition="object-[center_32%]"

        ctaLabel="Pogledaj cenovnik"
        ctaHref="/cenovnik"
        secondaryLabel={contact.mobileDisplay}
        secondaryHref={contact.mobileHref}
      />

      {/* Colorful Quick Facts */}
      <section className="py-14 bg-cream">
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

      {/* Clean Birthday Gallery Preview */}
      <section className="py-14 sm:py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
            <p className="text-tealbrand-600 text-sm font-extrabold uppercase tracking-[0.18em]">
              ATMOSFERA SA PROSLAVA
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink">
              Naši drugari su se ovako proveli
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
            {previewPhotos.map((photo) => (
              <Link
                key={photo.src}
                href="/galerija/nasa-rodjendaonica"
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
              href="/galerija/nasa-rodjendaonica"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-tealbrand-500 hover:bg-tealbrand-600 text-white font-bold text-sm sm:text-base transition-colors shadow-sm"
            >
              <span>Pogledaj sve fotografije sa rođendana (25)</span>
              <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      <PreFooterCta
        eyebrow="ROĐENDANI VEĆ OD 18.000 RSD"
        heading="Zakažite rođendanski termin"
        subtitle="Radnim danom 18.000 RSD, vikendom 20.000 RSD, a popodnevni vikend termin (16:30-18:30h) 23.000 RSD."
      />
    </Layout>
  );
}
