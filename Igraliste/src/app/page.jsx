import Link from "next/link";
import { contact } from "../data/contact.js";
import Layout from "../components/Layout/Layout.jsx";
import Meda from "../assets/Home/meda-igraliste.webp";
import Panda from "../assets/Home/panda-igraliste.webp";
import SaidAboutUs from "../components/SaidAboutUs/SaidAboutUs.jsx";
import Carousel from "../components/CarouselHome/Carousel.jsx";
import BlogPostHome from "../components/blogComponents/BlogPostHome.jsx";
import TextComponent from "../components/TextComponent/TextComponent.jsx";
import PhotoCarousel from "../components/PhotoCarousel/PhotoCarousel.jsx";
import PreFooterCta from "../components/PreFooterCta/PreFooterCta.jsx";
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
  },
  {
    icon: FaBaby,
    title: "Kutak za najmlađe",
    desc: "3D lavirint, bazenčić sa lopticama, ljuljaška, igre uloga i prostor za presvlačenje.",
    iconBg: "bg-limebrand-50 text-limebrand-600 border-limebrand-200",
  },
  {
    icon: FaBirthdayCake,
    title: "Rođendani zatvorenog tipa",
    desc: "Ceo prostor igraonice i kafića rezervisan samo za slavljenika i vaše goste.",
    iconBg: "bg-berry-50 text-berry-500 border-berry-200",
  },
  {
    icon: FaPalette,
    title: "Kreativne radionice",
    desc: "Maštoviti tematski programi koje sa pažnjom priprema naše stručno osoblje.",
    iconBg: "bg-sunny-50 text-sunny-500 border-sunny-100",
  },
];

export default function HomePage() {
  const textContent = [
    "Igralište je dečija igraonica namenjena deci najmlađeg uzrasta. Pored prostora koji je u potpunosti prilagođen mališanima i njihovoj bezbednoj igri, Igralište sadrži i kafić u kome naši odrasli gosti mogu da se opuste u prijatnoj atmosferi.",
    "Igraonica i kafić su u istom nivou pa deca nesmetano mogu prilaziti odraslima što im daje dodatan osećaj sigurnosti.",
    "U prostoru za igru se nalaze originalni i edukativni dečiji sadržaji. Pored 3D lavirinta nudimo i čitav niz igračaka za igre uloga (kuvari, majstori, lekari, prodavci, vatrogasci, princeze…), društvene igre, kocke i kutak za bebe.",
    "Prostor je klimatizovan, postoji i odvojen deo namenjen pušačima, a za najmlađe i deo za presvlačenje.",
  ];

  return (
    <Layout footerWaveBg="#FAF7F2">
      <Carousel
        eyebrow="4,8 Google ocena, Novi Sad"
        title="Igraonica za bezbrižnu igru i dečije rođendane"
        subtitle="Dečija igraonica za najmlađe sa kafićem u istom nivou, 3D lavirintom, kreativnim radionicama i rođendanima zatvorenog tipa."
        ctaLabel="Pogledaj cenovnik"
        ctaHref="/cenovnik"
        secondaryLabel={contact.mobileDisplay}
        secondaryHref={contact.mobileHref}
      />

      {/* Highlights Band (Kofer scale: large 108px/144px circular badges & generous typography) */}
      <section className="py-16 sm:py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-3">
            <p className="text-tealbrand-600 text-sm font-extrabold uppercase tracking-[0.18em]">
              Dobro došli u Igralište
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink">
              Sve za bezbrižnu igru i proslavu rođendana
            </h2>
            <p className="text-ink-muted text-base sm:text-lg leading-7">
              Otvoreni smo svakog dana od 09 do 21h na adresi Kosančić Ivana 6.
            </p>
          </div>

          <ul className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10 sm:gap-x-8">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.title}
                  className="group flex flex-col items-center text-center"
                >
                  <div
                    className={`flex size-[108px] sm:size-[144px] items-center justify-center rounded-full border-2 shadow-sm transition-transform duration-300 group-hover:scale-105 ${item.iconBg}`}
                  >
                    <Icon className="size-10 sm:size-12" />
                  </div>
                  <h3 className="mt-5 font-display font-extrabold text-ink text-base sm:text-lg leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-[240px] text-sm sm:text-[15px] text-ink-muted leading-6">
                    {item.desc}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* About Story Band (Fresh Aqua Teal with waves) */}
      <TextComponent
        eyebrow="Upoznajte nas"
        heading="Prostor u kom deca istražuju, a roditelji odmaraju"
        leftImage={Meda.src}
        rightImage={Panda.src}
        text={textContent}
        surface="teal"
      />

      {/* Gallery Preview Carousel (Kofer-style clean photo showcase) */}
      <section className="py-16 sm:py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 space-y-3">
            <p className="text-tealbrand-600 text-sm font-extrabold uppercase tracking-[0.18em]">
              Zavirite u Igralište
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink">
              Pogledajte našu igraonicu i proslave
            </h2>
            <p className="text-ink-muted text-base sm:text-lg leading-7">
              Pogledajte kako izgleda naš prostor i atmosfera sa proslava i
              radionica.
            </p>
          </div>

          <PhotoCarousel />

          <div className="mt-10 text-center">
            <Link
              href="/galerija"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-tealbrand-500 hover:bg-tealbrand-600 text-white font-bold text-sm sm:text-base transition-colors shadow-sm"
            >
              <span>Pogledaj celu galeriju</span>
              <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Band */}
      <SaidAboutUs showBottomWave={false} />

      {/* Blog Preview Band — privremeno isključeno dok se ne dodaju novi tekstovi */}
      {/* <BlogPostHome title="Sa našeg bloga" /> */}

      {/* Pre-Footer CTA Band (alternates cleanly to cream #FAF7F2 after sand #F1E7DA) */}
      <PreFooterCta surface="white" topWaveBg="#F1E7DA" />
    </Layout>
  );
}
