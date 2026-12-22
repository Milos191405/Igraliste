import Link from "next/link";
import { contact } from "../data/contact.js";
import Layout from "../components/Layout/Layout.jsx";
import ReviewsSlider from "../components/Home/ReviewsSlider.jsx";
import {
  FaStar,
  FaPhoneAlt,
  FaChild,
  FaSnowflake,
  FaBaby,
} from "react-icons/fa";

export default function HomePage() {
  return (
    <Layout showFooterWave={false}>
      {/* FULL-WIDTH HERO */}
      <section className="relative isolate flex md:min-h-[600px] lg:min-h-[660px] w-full items-center overflow-hidden bg-cream">
        {/* Desktop full-bleed fotografija + krem gradijent */}
        <img
          src="/images/hero-igraliste.jpg"
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          className="hidden md:block absolute inset-0 h-full w-full object-cover object-[72%_center] lg:object-[center_45%]"
        />

        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, #FAF7F2 0%, rgba(250,247,242,0.95) 23%, rgba(250,247,242,0.76) 37%, rgba(250,247,242,0) 53%)",
          }}
        />

        {/* Lagani gornji prelaz iz krem-belog hedera (#FFFDFB) */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-10 sm:h-20 bg-gradient-to-b from-[#FFFDFB] via-[#FAF7F2]/55 to-transparent pointer-events-none"
        />

        {/* Lagani donji prelaz boje u sledeću sekciju */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-[#FAF7F2] pointer-events-none"
        />

        <div className="relative z-10 w-full max-w-[1800px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 pt-8 pb-6 md:py-20 lg:py-24">
          <div className="max-w-xl lg:max-w-[590px] space-y-5 sm:space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/95 border border-wood-200/80 text-xs sm:text-sm font-bold text-ink shadow-sm">
              <FaStar className="text-sunny-500" />
              <span>4,8 ocena</span>
              <span className="text-wood-500">•</span>
              <span className="text-ink/85 font-semibold">
                700+ recenzija roditelja
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[46px] xl:text-[50px] font-extrabold text-ink tracking-tight leading-[1.18] text-balance">
              Mesto gde deca istražuju, a roditelji stvarno popiju{" "}
              <span className="relative inline-block">
                <span className="relative z-10">toplu kafu.</span>
                <span
                  aria-hidden="true"
                  className="absolute left-0 right-0 bottom-1 h-3 bg-sunny-100 rounded-sm -z-0"
                />
              </span>
            </h1>

            <p className="text-base sm:text-lg text-ink/90 leading-[1.7] max-w-lg font-medium">
              Dečija igraonica i kafić u Kosančić Ivana 6, već 15 godina sa
              vama. Otvoreni smo svakog dana od 09 do 21h za dnevnu igru,
              radionice i rođendane.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5 pt-1">
              <Link
                href="/cenovnik"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-tealbrand-500 hover:bg-tealbrand-600 text-white font-bold text-sm sm:text-base shadow-sm transition-colors"
              >
                Pogledaj cenovnik
              </Link>
              <a
                href={contact.mobileHref}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-white/95 hover:bg-berry-50 text-ink border border-wood-200 font-bold text-sm sm:text-base shadow-sm transition-colors"
              >
                <FaPhoneAlt className="text-xs text-berry-500" />
                <span>{contact.mobileDisplay}</span>
              </a>
            </div>
          </div>

          {/* Mobilni prikaz: čista, svetla fotografija zida odmah ispod teksta */}
          <div className="mt-7 md:hidden rounded-3xl overflow-hidden shadow-sm border border-wood-200/70 bg-cream-dark">
            <img
              src="/images/hero-igraliste.jpg"
              alt="Igraonica Igralište Novi Sad, zid sa kućicom i prostor za igru"
              fetchPriority="high"
              className="w-full aspect-[16/10] object-cover object-[72%_center]"
            />
          </div>
        </div>
      </section>

      {/* IGRA ZA NJIH, PREDAH ZA VAS (3 čiste foto-kolone sa toplim bojama iz loga) */}
      <section className="pt-14 pb-8 sm:pt-20 sm:pb-12 bg-cream">
        <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-20">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
            <p className="font-hand text-2xl sm:text-3xl text-berry-500">
              Šta vas čeka kod nas
            </p>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-extrabold text-ink">
              Igra za njih, predah za vas
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-9">
            {/* 1. Kafić i igra */}
            <article className="group flex flex-col rounded-3xl bg-tealbrand-50/85 border border-tealbrand-200/70 p-4 sm:p-5 shadow-sm transition-shadow hover:shadow-md">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-white">
                <img
                  src="/images/galerija/igraonica/igraliste-igraonica-06.jpg"
                  alt="Kafić i igraonica u istom nivou u Igralištu Novi Sad"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="pt-5 px-1.5 pb-1 space-y-2.5">
                <h3 className="font-display text-xl sm:text-2xl font-extrabold text-ink">
                  Sve na oku, bez stepenica
                </h3>
                <p className="text-base sm:text-[17px] text-ink font-medium leading-[1.65]">
                  Dok mališani kuvaju ili istražuju lavirint, vi ste na par
                  koraka uz kafu.
                </p>
                <div className="pt-1">
                  <Link
                    href="/galerija/nasa-igraonica"
                    className="inline-flex items-center gap-1.5 text-[15px] sm:text-base font-extrabold text-tealbrand-600 hover:text-ink transition-colors"
                  >
                    <span>Detaljnije</span>
                    <span>→</span>
                  </Link>
                </div>
              </div>
            </article>

            {/* 2. Rođendani */}
            <article className="group flex flex-col rounded-3xl bg-berry-50/85 border border-berry-200/70 p-4 sm:p-5 shadow-sm transition-shadow hover:shadow-md">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-white">
                <img
                  src="/images/galerija/rodjendaonica/igraliste-rodjendaonica-01.jpg"
                  alt="Proslava dečijeg rođendana zatvorenog tipa u Igralištu"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="pt-5 px-1.5 pb-1 space-y-2.5">
                <h3 className="font-display text-xl sm:text-2xl font-extrabold text-ink">
                  Rođendani zatvorenog tipa
                </h3>
                <p className="text-base sm:text-[17px] text-ink font-medium leading-[1.65]">
                  Ceo prostor i kafić su rezervisani samo za vašeg slavljenika i
                  vaše goste.
                </p>
                <div className="pt-1">
                  <Link
                    href="/rodjendaonica"
                    className="inline-flex items-center gap-1.5 text-[15px] sm:text-base font-extrabold text-berry-600 hover:text-ink transition-colors"
                  >
                    <span>Detaljnije</span>
                    <span>→</span>
                  </Link>
                </div>
              </div>
            </article>

            {/* 3. Radionice */}
            <article className="group flex flex-col rounded-3xl bg-sunny-50 border border-sunny-100 p-4 sm:p-5 shadow-sm transition-shadow hover:shadow-md">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-white">
                <img
                  src="/images/galerija/radionice/igraliste-radionice-01.jpg"
                  alt="Kreativne radionice za decu u igraonici Igralište"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="pt-5 px-1.5 pb-1 space-y-2.5">
                <h3 className="font-display text-xl sm:text-2xl font-extrabold text-ink">
                  Kreativne radionice
                </h3>
                <p className="text-base sm:text-[17px] text-ink font-medium leading-[1.65]">
                  Crtanje, pravljenje ukrasa i tematske igre koje svake nedelje
                  vodi naše osoblje.
                </p>
                <div className="pt-1">
                  <Link
                    href="/radionice"
                    className="inline-flex items-center gap-1.5 text-[15px] sm:text-base font-extrabold text-[#B97214] hover:text-ink transition-colors"
                  >
                    <span>Detaljnije</span>
                    <span>→</span>
                  </Link>
                </div>
              </div>
            </article>
          </div>

          {/* Kompaktan blok sa 3 pogodnosti razvučen u liniji sa karticama (levo poravnato na mobilnom, centrirano na desktopu) */}
          <div className="mt-14 mb-6 sm:mt-20 sm:mb-8 w-full rounded-3xl bg-white border border-wood-200/70 px-6 py-6 sm:px-10 sm:py-7 shadow-sm">
            <div className="w-fit mx-auto sm:w-full grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 text-[15px] sm:text-base font-bold text-ink">
              <div className="flex items-center justify-start sm:justify-center gap-3 whitespace-nowrap">
                <span className="w-9 h-9 rounded-full bg-berry-50 text-berry-500 flex items-center justify-center shrink-0">
                  <FaChild className="size-4" />
                </span>
                <span>3D lavirint i bebi kutak</span>
              </div>
              <div className="flex items-center justify-start sm:justify-center gap-3 whitespace-nowrap">
                <span className="w-9 h-9 rounded-full bg-tealbrand-50 text-tealbrand-600 flex items-center justify-center shrink-0">
                  <FaSnowflake className="size-4" />
                </span>
                <span>Klimatizovan prostor</span>
              </div>
              <div className="flex items-center justify-start sm:justify-center gap-3 whitespace-nowrap">
                <span className="w-9 h-9 rounded-full bg-limebrand-50 text-limebrand-600 flex items-center justify-center shrink-0">
                  <FaBaby className="size-4" />
                </span>
                <span>Prostor za presvlačenje</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lagani prelaz: cream -> tealbrand-50 */}
      <div
        aria-hidden="true"
        className="h-16 sm:h-20 w-full bg-gradient-to-b from-[#FAF7F2] to-[#EEF8F6]"
      />

      {/* STATIČNI KOLAŽ FOTOGRAFIJA SA HOVER POKRETOM */}
      <section className="py-14 sm:py-18 bg-tealbrand-50">
        <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-20">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <p className="font-hand text-3xl sm:text-[34px] text-[#1D5E58]">
              Bez filtera, pravo iz igraonice
            </p>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-extrabold text-ink">
              Ovako izgleda jedan dan kod nas
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
            {/* Velika fotografija levo */}
            <div className="group lg:col-span-6 aspect-[4/3] lg:aspect-auto lg:min-h-[440px] rounded-3xl overflow-hidden bg-white shadow-sm">
              <img
                src="/images/galerija/igraonica/igraliste-igraonica-01.jpg"
                alt="Devojčica u mini kuhinji pored tirkiznih vrata u Igralištu"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>

            {/* Tri manje fotografije desno */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-4 sm:gap-5">
              <div className="group col-span-2 aspect-[16/9] rounded-3xl overflow-hidden bg-white shadow-sm">
                <img
                  src="/images/galerija/igraonica/igraliste-igraonica-08.jpg"
                  alt="3D lavirint i tobogani u igraonici Igralište"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="group aspect-[4/3] rounded-2xl sm:rounded-3xl overflow-hidden bg-white shadow-sm">
                <img
                  src="/images/galerija/rodjendaonica/igraliste-rodjendaonica-06.jpg"
                  alt="Rođendanska proslava u Igralištu"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="group aspect-[4/3] rounded-2xl sm:rounded-3xl overflow-hidden bg-white shadow-sm">
                <img
                  src="/images/galerija/igraonica/igraliste-igraonica-10.jpg"
                  alt="Kutak za najmlađe u Igralištu Novi Sad"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/galerija"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-berry-500 hover:bg-berry-600 text-white font-bold text-sm sm:text-base shadow-sm transition-colors"
            >
              <span>Pogledaj celu galeriju</span>
              <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Lagani prelaz: tealbrand-50 -> cream */}
      <div
        aria-hidden="true"
        className="h-16 sm:h-20 w-full bg-gradient-to-b from-[#EEF8F6] to-[#FAF7F2]"
      />

      {/* UTISCI RODITELJA (slider sa 5 recenzija, 3 u prikazu, bez Google linka) */}
      <ReviewsSlider />
    </Layout>
  );
}
