import Link from "next/link";
import { contact } from "../../data/contact.js";
import Layout from "../../components/Layout/Layout.jsx";
import {
  FaUsers,
  FaChild,
  FaLock,
  FaUtensils,
  FaPhoneAlt,
  FaCheckCircle,
  FaStar,
} from "react-icons/fa";

export const metadata = {
  title: "Rođendaonica",
  description:
    "Organizovane proslave dečijih rođendana zatvorenog tipa u Novom Sadu, do 45 odraslih i 30 mališana, uz animaciju, fotografije, pozivnice i sokiće.",
};

const includedItems = [
  "Zakup cele igraonice i kafića (100% zatvoren tip)",
  "Pozivnice za drugare",
  "Fotografije sa proslave rođendana",
  "Sokići za svu decu",
  "Animacija i igre prilagođene uzrastu slavljenika",
];

export default function RodjendaonicaPage() {
  return (
    <Layout showFooterWave={false}>
      {/* FULL-WIDTH HERO: Tekst levo na čistom kremu + fotka sa tortom jasno vidljiva desno */}
      <section className="relative isolate flex md:min-h-[540px] lg:min-h-[580px] w-full items-center overflow-hidden bg-cream">
        {/* Desktop desna fotografija (64% širine) */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-y-0 right-0 w-[68%] lg:w-[64%] pointer-events-none"
        >
          <img
            src="/images/galerija/rodjendaonica/igraliste-rodjendaonica-13.jpg"
            alt=""
            fetchPriority="high"
            className="h-full w-full object-cover object-[center_28%]"
          />
          <div
            className="absolute inset-y-0 left-0 w-44 lg:w-64"
            style={{
              background:
                "linear-gradient(90deg, #FAF7F2 0%, rgba(250,247,242,0.88) 38%, rgba(250,247,242,0) 100%)",
            }}
          />
        </div>

        {/* Mekan gornji prelaz iz krem-belog hedera (#FFFDFB) */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-10 sm:h-20 bg-gradient-to-b from-[#FFFDFB] via-[#FAF7F2]/55 to-transparent pointer-events-none"
        />

        {/* Mekan donji prelaz u cream */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[#FAF7F2] pointer-events-none"
        />

        <div className="relative z-10 w-full max-w-[1800px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 pt-8 pb-6 md:py-20">
          <div className="max-w-xl lg:max-w-[560px] space-y-5 sm:space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/95 border border-wood-200/80 text-xs sm:text-sm font-bold text-ink shadow-sm">
              <FaStar className="text-sunny-500" />
              <span>Rođendaonica Novi Sad</span>
              <span className="text-wood-500">•</span>
              <span className="text-berry-600 font-bold">Od 18.000 RSD</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[46px] xl:text-[50px] font-extrabold text-ink tracking-tight leading-[1.18] text-balance">
              Proslave dečijih rođendana{" "}
              <span className="relative inline-block">
                <span className="relative z-10">zatvorenog tipa.</span>
                <span
                  aria-hidden="true"
                  className="absolute left-0 right-0 bottom-1 h-3 bg-sunny-100 rounded-sm -z-0"
                />
              </span>
            </h1>

            <p className="text-base sm:text-lg text-ink/90 leading-[1.7] max-w-lg font-medium">
              Tokom vaše proslave čitav prostor igraonice i kafića pripada samo
              slavljeniku i vašim gostima, bez drugih posetilaca i gužve.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5 pt-1">
              <Link
                href="/cenovnik"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-tealbrand-500 hover:bg-tealbrand-600 text-white font-bold text-sm sm:text-base shadow-sm transition-colors"
              >
                Pogledaj cenovnik i termine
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

          {/* Mobilni prikaz: čista fotografija proslave ispod teksta */}
          <div className="mt-7 md:hidden rounded-3xl overflow-hidden shadow-sm border border-wood-200/70 bg-cream-dark">
            <img
              src="/images/galerija/rodjendaonica/igraliste-rodjendaonica-13.jpg"
              alt="Proslava dečijeg rođendana sa tortom u Igralištu"
              fetchPriority="high"
              className="w-full aspect-[16/10] object-cover object-[center_28%]"
            />
          </div>
        </div>
      </section>

      {/* 4 ODVOJENE PASTELNE KARTICE (pun kontrast ikonica kao na Kontaktu, u liniji sa heroom) */}
      <section className="py-8 sm:py-12 bg-cream">
        <div className="max-w-[1800px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            <div className="rounded-3xl bg-berry-50 border border-berry-200/80 p-5 sm:p-6 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
              <span className="w-14 h-14 rounded-2xl bg-berry-500 text-white shadow-sm flex items-center justify-center text-xl shrink-0">
                <FaLock />
              </span>
              <div>
                <h3 className="font-display font-extrabold text-ink text-lg sm:text-xl leading-snug">
                  Zatvoren tip
                </h3>
                <p className="text-sm sm:text-[15px] text-ink/85 font-medium mt-0.5">
                  Ceo prostor je samo vaš
                </p>
              </div>
            </div>

            <div className="rounded-3xl bg-tealbrand-50 border border-tealbrand-200/80 p-5 sm:p-6 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
              <span className="w-14 h-14 rounded-2xl bg-tealbrand-500 text-white shadow-sm flex items-center justify-center text-xl shrink-0">
                <FaUsers />
              </span>
              <div>
                <h3 className="font-display font-extrabold text-ink text-lg sm:text-xl leading-snug">
                  Do 45 odraslih
                </h3>
                <p className="text-sm sm:text-[15px] text-ink/85 font-medium mt-0.5">
                  Prijatan kafić u istom nivou
                </p>
              </div>
            </div>

            <div className="rounded-3xl bg-limebrand-50 border border-limebrand-200/80 p-5 sm:p-6 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
              <span className="w-14 h-14 rounded-2xl bg-limebrand-500 text-white shadow-sm flex items-center justify-center text-xl shrink-0">
                <FaChild />
              </span>
              <div>
                <h3 className="font-display font-extrabold text-ink text-lg sm:text-xl leading-snug">
                  Do 30 mališana
                </h3>
                <p className="text-sm sm:text-[15px] text-ink/85 font-medium mt-0.5">
                  Animacija za njihov uzrast
                </p>
              </div>
            </div>

            <div className="rounded-3xl bg-sunny-50 border border-sunny-100 p-5 sm:p-6 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
              <span className="w-14 h-14 rounded-2xl bg-sunny-500 text-white shadow-sm flex items-center justify-center text-xl shrink-0">
                <FaUtensils />
              </span>
              <div>
                <h3 className="font-display font-extrabold text-ink text-lg sm:text-xl leading-snug">
                  Hrana po izboru
                </h3>
                <p className="text-sm sm:text-[15px] text-ink/85 font-medium mt-0.5">
                  Vaša hrana ili naš ketering
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lagani prelaz: cream -> cream-dark */}
      <div
        aria-hidden="true"
        className="h-16 sm:h-20 w-full bg-gradient-to-b from-[#FAF7F2] to-[#F1E7DA]"
      />

      {/* KAKO IZGLEDA PROSLAVA + ŠTA JE UKLJUČENO */}
      <section className="py-12 sm:py-18 bg-cream-dark">
        <div className="max-w-[1800px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Levo: Priča i fotografija */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-6">
              <div className="space-y-5">
                <div>
                  <p className="font-hand text-3xl sm:text-[34px] text-[#1D5E58]">
                    Samo vaše društvo
                  </p>
                  <h2 className="mt-1 font-display text-3xl sm:text-4xl font-extrabold text-ink">
                    Čitavo Igralište rezervisano za vaše slavlje
                  </h2>
                </div>

                <div className="space-y-4 text-base sm:text-[17px] text-ink/90 leading-[1.75] font-medium">
                  <p>
                    Kod nas se rođendani slave bez prisustva drugih posetilaca.
                    Deca imaju na raspolaganju ceo prostor za igru i naše
                    animatore, dok odrasli sede na miru u kafiću u istom nivou.
                  </p>
                  <p>
                    Hranu i tortu možete doneti sami, ili kompletnu organizaciju
                    posluženja prepustiti nama i našim proverenim saradnicima.
                  </p>
                </div>
              </div>

              <div className="flex-1 rounded-3xl overflow-hidden bg-white shadow-sm border border-wood-200/60 min-h-[260px]">
                <img
                  src="/images/galerija/rodjendaonica/igraliste-rodjendaonica-01.jpg"
                  alt="Rođendanska atmosfera u igraonici Igralište Novi Sad"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Desno: Šta je uključeno + sređena kartica sa cenama */}
            <div className="lg:col-span-6 rounded-3xl bg-white border border-wood-200/70 border-t-4 border-t-berry-500 shadow-sm p-7 sm:p-10 flex flex-col justify-between gap-7">
              <div className="space-y-4">
                <h3 className="font-display text-2xl sm:text-[26px] font-extrabold text-ink">
                  Šta je sve uključeno u cenu
                </h3>
                <ul className="space-y-3 text-base text-ink font-medium">
                  {includedItems.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <FaCheckCircle className="text-limebrand-500 mt-1 shrink-0 size-5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 border-t border-wood-100 space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-display font-extrabold text-lg sm:text-xl text-ink">
                    Termini zakupa
                  </p>
                  <span className="text-sm font-semibold text-ink/70">
                    2 sata · za do 20 drugara
                  </span>
                </div>

                {/* Pregledni redovi sa satnicama i krupnim cenama */}
                <div className="space-y-2.5">
                  <div className="rounded-2xl bg-tealbrand-50/75 border border-tealbrand-200/70 px-5 py-4 flex items-center justify-between gap-4">
                    <div>
                      <p className="font-display font-extrabold text-base sm:text-lg text-ink">
                        Radnim danom
                      </p>
                      <p className="text-xs sm:text-sm text-ink/75 font-medium">
                        16:30 – 18:30 h · 19:00 – 21:00 h
                      </p>
                    </div>
                    <p className="font-display text-xl sm:text-2xl font-extrabold text-tealbrand-600 whitespace-nowrap">
                      18.000 RSD
                    </p>
                  </div>

                  <div className="rounded-2xl bg-limebrand-50/75 border border-limebrand-200/70 px-5 py-4 flex items-center justify-between gap-4">
                    <div>
                      <p className="font-display font-extrabold text-base sm:text-lg text-ink">
                        Vikendom
                      </p>
                      <p className="text-xs sm:text-sm text-ink/75 font-medium">
                        11:30 · 14:00 · 19:00 h
                      </p>
                    </div>
                    <p className="font-display text-xl sm:text-2xl font-extrabold text-limebrand-600 whitespace-nowrap">
                      20.000 RSD
                    </p>
                  </div>

                  <div className="rounded-2xl bg-sunny-50 border border-sunny-100 px-5 py-4 flex items-center justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-display font-extrabold text-base sm:text-lg text-ink">
                          Vikendom popodne
                        </p>
                        <span className="px-2.5 py-0.5 rounded-full bg-sunny-500 text-white text-[11px] font-bold">
                          Najtraženije
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-ink/75 font-medium">
                        16:30 – 18:30 h
                      </p>
                    </div>
                    <p className="font-display text-xl sm:text-2xl font-extrabold text-[#B97214] whitespace-nowrap">
                      23.000 RSD
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <a
                    href={contact.mobileHref}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-tealbrand-500 hover:bg-tealbrand-600 text-white font-bold text-sm sm:text-base shadow-sm transition-colors"
                  >
                    <FaPhoneAlt className="size-3.5" />
                    <span>Pozovite za termin</span>
                  </a>
                  <Link
                    href="/cenovnik"
                    className="inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-cream hover:bg-cream-dark text-ink border border-wood-200 font-bold text-sm sm:text-base transition-colors"
                  >
                    Detaljan cenovnik →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lagani prelaz: cream-dark -> cream */}
      <div
        aria-hidden="true"
        className="h-16 sm:h-20 w-full bg-gradient-to-b from-[#F1E7DA] to-[#FAF7F2]"
      />

      {/* KOLAŽ FOTOGRAFIJA SA ROĐENDANA */}
      <section className="pt-12 pb-16 sm:pt-16 sm:pb-24 bg-cream">
        <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-20">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <p className="font-hand text-3xl sm:text-[34px] text-berry-500">
              Atmosfera sa proslava
            </p>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-extrabold text-ink">
              Ovako slavimo kod nas
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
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
              {
                src: "/images/galerija/rodjendaonica/igraliste-rodjendaonica-06.jpg",
                alt: "Proslava rođendana u Igralištu 6",
              },
            ].map((photo) => (
              <Link
                key={photo.src}
                href="/galerija/nasa-rodjendaonica"
                className="group overflow-hidden rounded-3xl bg-cream-dark shadow-sm aspect-[4/3]"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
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
    </Layout>
  );
}
