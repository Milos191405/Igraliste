import Link from "next/link";
import { contact } from "../../data/contact.js";
import Layout from "../../components/Layout/Layout.jsx";
import { FaFacebook, FaInstagram, FaPhoneAlt, FaStar } from "react-icons/fa";

export const metadata = {
  title: "Kreativne radionice",
  description:
    "Kreativne radionice za decu u Novom Sadu: crtanje, oblikovanje, fina motorika, mašta i tematske aktivnosti tokom cele godine.",
};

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

export default function RadionicePage() {
  return (
    <Layout showFooterWave={false}>
      {/* FULL-WIDTH HERO */}
      <section className="relative isolate flex md:min-h-[520px] lg:min-h-[560px] w-full items-center overflow-hidden bg-cream">
        <img
          src="/images/galerija/radionice/igraliste-radionice-01.jpg"
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          className="hidden md:block absolute inset-0 h-full w-full object-cover object-[70%_45%] lg:object-[center_45%]"
        />

        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, #FAF7F2 0%, rgba(250,247,242,0.95) 23%, rgba(250,247,242,0.76) 37%, rgba(250,247,242,0) 55%)",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-10 sm:h-20 bg-gradient-to-b from-[#FFFDFB] via-[#FAF7F2]/55 to-transparent pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[#FAF7F2] pointer-events-none"
        />

        <div className="relative z-10 w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-24 pt-8 pb-6 md:py-20">
          <div className="max-w-xl lg:max-w-[590px] space-y-5 sm:space-y-6">
            <div className="inline-flex flex-wrap items-center gap-2 px-4 py-1.5 rounded-full bg-white/95 border border-wood-200/80 text-xs sm:text-sm font-bold text-ink shadow-sm">
              <FaStar className="text-sunny-500" />
              <span>Uzrast: 2 – 7 godina</span>
              <span className="text-wood-500">•</span>
              <span className="text-limebrand-600 font-bold">1.200 RSD</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[46px] xl:text-[50px] font-extrabold text-ink tracking-tight leading-[1.18] text-balance">
              Kreativne radionice u{" "}
              <span className="relative inline-block">
                <span className="relative z-10">Igralištu.</span>
                <span
                  aria-hidden="true"
                  className="absolute left-0 right-0 bottom-1 h-3 bg-sunny-100 rounded-sm -z-0"
                />
              </span>
            </h1>

            <p className="text-base sm:text-lg text-ink/90 leading-[1.7] max-w-lg font-medium">
              Tematske radionice gde deca crtaju, oblikuju, seckaju i prave
              ukrase uz pažnju našeg osoblja.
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

          {/* Mobilni prikaz: čista fotografija radionice ispod teksta */}
          <div className="mt-7 md:hidden rounded-3xl overflow-hidden shadow-sm border border-wood-200/70 bg-cream-dark">
            <img
              src="/images/galerija/radionice/igraliste-radionice-01.jpg"
              alt="Deca i animatorka zajedno u krugu na radionici u Igralištu"
              fetchPriority="high"
              className="w-full aspect-[16/10] object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* Instagram & Facebook najave */}
      <section className="py-10 sm:py-14 bg-cream">
        <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-20">
          <div className="rounded-3xl bg-white border border-wood-200/70 shadow-sm p-6 sm:p-8 lg:p-10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div className="space-y-2">
              <p className="font-hand text-2xl sm:text-3xl text-limebrand-600">
                Termini, uzrast i teme (1.200 RSD)
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink">
                Pratite najave narednih radionica
              </h2>
              <p className="text-ink/85 text-base max-w-xl font-medium">
                Radionice su prilagođene deci uzrasta od 2 do 7 godina. Na našem
                Instagram profilu i Facebook stranici redovno objavljujemo
                termine narednih radionica i fotografije sa druženja.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3 shrink-0">
              <a
                href={contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-berry-500 hover:bg-berry-600 text-white font-bold text-sm sm:text-base transition-colors shadow-sm"
              >
                <FaInstagram className="text-base" />
                <span>Instagram</span>
              </a>
              <a
                href={contact.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-tealbrand-500 hover:bg-tealbrand-600 text-white font-bold text-sm sm:text-base transition-colors shadow-sm"
              >
                <FaFacebook className="text-base" />
                <span>Facebook</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Lagani prelaz: cream -> cream-dark */}
      <div
        aria-hidden="true"
        className="h-14 sm:h-16 w-full bg-gradient-to-b from-[#FAF7F2] to-[#F1E7DA]"
      />

      {/* O kreativnom programu */}
      <section className="py-12 sm:py-18 bg-cream-dark">
        <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div>
                <p className="font-hand text-3xl text-[#1D5E58]">
                  Kreativni program
                </p>
                <h2 className="mt-1 font-display text-3xl sm:text-4xl font-extrabold text-ink">
                  Učenje i stvaranje kroz igru
                </h2>
              </div>
              <div className="space-y-4 text-base sm:text-[17px] text-ink/90 leading-[1.75] font-medium">
                <p>
                  Idealno mesto za decu različitih uzrasta koja vole da crtaju,
                  oblikuju, slažu, seckaju, lepe i stvaraju svojim rukama.
                </p>
                <p>
                  Svaki put se dešava nešto novo, a teme pratimo prema godišnjim
                  dobima, praznicima i interesovanjima najmlađih.
                </p>
                <p>
                  Kroz opuštenu igru deca razvijaju finu motoriku, strpljenje i
                  samopouzdanje, a svako dete nosi svoj rad kući.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 rounded-3xl overflow-hidden bg-white shadow-sm border border-wood-200/70 aspect-[16/10]">
              <img
                src="/images/galerija/radionice/igraliste-radionice-02.jpg"
                alt="Deca stvaraju na kreativnoj radionici u Igralištu"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Lagani prelaz: cream-dark -> cream */}
      <div
        aria-hidden="true"
        className="h-14 sm:h-16 w-full bg-gradient-to-b from-[#F1E7DA] to-[#FAF7F2]"
      />

      {/* Galerija radionica */}
      <section className="pt-12 pb-16 sm:pt-16 sm:pb-24 bg-cream">
        <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-20">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <p className="font-hand text-3xl sm:text-[34px] text-[#1D5E58]">
              Sa naših radionica
            </p>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-extrabold text-ink">
              Kako smo bili kreativni
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {previewPhotos.map((photo) => (
              <Link
                key={photo.src}
                href="/galerija/nase-radionice"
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
              href="/galerija/nase-radionice"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-tealbrand-500 hover:bg-tealbrand-600 text-white font-bold text-sm sm:text-base transition-colors shadow-sm"
            >
              <span>Pogledaj sve fotografije sa radionica (9)</span>
              <span>→</span>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
