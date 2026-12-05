import Layout from "../components/Layout/Layout.jsx";
import Meda from "../assets/Home/meda-igraliste.webp";
import Panda from "../assets/Home/panda-igraliste.webp";
import SaidAboutUs from "../components/SaidAboutUs/SaidAboutUs.jsx";
import Carousel from "../components/CarouselHome/Carousel.jsx";
import BlogPostHome from "../components/blogComponents/BlogPostHome.jsx";
import TextComponent from "../components/TextComponent/TextComponent.jsx";
import ImageGallery from "../components/4ImagesComponent/ImageGallery.jsx";
import PreFooterCta from "../components/PreFooterCta/PreFooterCta.jsx";
import RodjendaniGalerija from "../components/Galerie/galerija-torta.webp";
import IgraonicaGalerija from "../components/Galerie/galerija-nasaigraonica.webp";
import SpecijalniDogadjajiGalerija from "../components/Galerie/galerija-specijalni-dogadjaji.webp";
import RadionicaGalerija from "../components/Galerie/galerija-radionica.webp";
import {
  FaBirthdayCake,
  FaCoffee,
  FaBaby,
  FaPalette,
} from "react-icons/fa";

const highlights = [
  {
    icon: FaCoffee,
    title: "Kafić u istom nivou",
    desc: "Deca vas uvek vide i mogu slobodno da priđu, dok se vi opuštate u prijatnoj atmosferi.",
    iconBg: "bg-tealbrand-50 text-tealbrand-600 border-tealbrand-200",
    cardBorder: "hover:border-tealbrand-200",
  },
  {
    icon: FaBaby,
    title: "Kutak za najmlađe",
    desc: "3D lavirint, bazenčić sa lopticama, ljuljaška, igre uloga i prostor za presvlačenje.",
    iconBg: "bg-limebrand-50 text-limebrand-600 border-limebrand-200",
    cardBorder: "hover:border-limebrand-200",
  },
  {
    icon: FaBirthdayCake,
    title: "Rođendani zatvorenog tipa",
    desc: "Ceo prostor igraonice i kafića rezervisan samo za slavljenika i vaše goste.",
    iconBg: "bg-berry-50 text-berry-500 border-berry-200",
    cardBorder: "hover:border-berry-200",
  },
  {
    icon: FaPalette,
    title: "Kreativne radionice",
    desc: "Maštoviti tematski programi koje sa pažnjom priprema naše stručno osoblje.",
    iconBg: "bg-sunny-50 text-sunny-500 border-sunny-100",
    cardBorder: "hover:border-sunny-100",
  },
];

export default function HomePage() {
  const textContent = [
    "Igralište je dečija igraonica namenjena deci najmlađeg uzrasta. Pored prostora koji je u potpunosti prilagođen mališanima i njihovoj bezbednoj igri, Igralište sadrži i kafić u kome naši odrasli gosti mogu da se opuste u prijatnoj atmosferi.",
    "Igraonica i kafić su u istom nivou pa deca nesmetano mogu prilaziti odraslima što im daje dodatan osećaj sigurnosti.",
    "U prostoru za igru se nalaze originalni i edukativni dečiji sadržaji. Pored 3D lavirinta nudimo i čitav niz igračaka za igre uloga (kuvari, majstori, lekari, prodavci, vatrogasci, princeze…), društvene igre, kocke i kutak za bebe.",
    "Prostor je klimatizovan, postoji i odvojen deo namenjen pušačima, a za najmlađe i deo za presvlačenje.",
  ];

  const images = [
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
      link: "/galerija",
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

  return (
    <Layout footerWaveBg="#F4FAE8">
      <Carousel
        eyebrow="4,8 ★ na Google mapama · Novi Sad"
        title="Mesto za bezbrižnu igru i rođendane koji se pamte"
        subtitle="Dečija igraonica za najmlađe sa kafićem u istom nivou, 3D lavirintom, kreativnim radionicama i rođendanima zatvorenog tipa."
        ctaLabel="Pogledaj cenovnik"
        ctaHref="/cenovnik"
        secondaryLabel="069/5547-039"
        secondaryHref="tel:+381695547039"
      />

      {/* Colorful Logo-Matched Highlights Band */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2.5">
            <p className="text-tealbrand-600 text-xs font-extrabold uppercase tracking-[0.22em]">
              DOBRO DOŠLI U IGRALIŠTE
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink">
              Sve za bezbrižnu igru i proslavu rođendana
            </h2>
            <p className="text-ink-muted text-base">
              Otvoreni smo svakog dana od 09 do 21h na adresi Kosančić Ivana 6.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`bg-white rounded-3xl p-6 border-2 border-gray-100 ${item.cardBorder} shadow-sm hover:shadow-md transition-all text-center flex flex-col items-center space-y-3.5`}
                >
                  <span
                    className={`w-16 h-16 rounded-2xl border-2 flex items-center justify-center text-2xl ${item.iconBg}`}
                  >
                    <Icon />
                  </span>
                  <h3 className="font-display font-extrabold text-ink text-lg">
                    {item.title}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Story Band (Fresh Aqua Teal with waves) */}
      <TextComponent
        eyebrow="UPOZNAJTE NAS"
        heading="Prostor u kom deca istražuju, a roditelji odmaraju"
        leftImage={Meda.src}
        rightImage={Panda.src}
        text={textContent}
        surface="teal"
      />

      {/* Categories / Gallery Band (White, colorful top borders) */}
      <ImageGallery
        eyebrow="ZAVIRITE U IGRALIŠTE"
        title="Zašto smo posebni"
        subtitle="Istražite naš prostor, proslave rođendana, kreativne radionice i maskenbale"
        images={images}
        className="bg-white"
      />

      {/* Testimonials Band (Soft Berry Pink with waves) */}
      <SaidAboutUs />

      {/* Blog Preview Band (White) */}
      <BlogPostHome title="Sa našeg bloga" />

      {/* Pre-Footer CTA Band (Soft Apple Lime -> Dark Ink Footer wave) */}
      <PreFooterCta />
    </Layout>
  );
}
