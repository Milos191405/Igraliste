import Layout from "../../components/Layout/Layout.jsx";
import { contact } from "../../data/contact.js";
import loveImg from "../../assets/kontaktImage.webp";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaViber,
  FaInstagram,
  FaFacebook,
  FaMapMarkerAlt,
  FaClock,
} from "react-icons/fa";

export const metadata = {
  title: "Kontakt",
  description: `Kontakt podaci, telefoni (${contact.mobileDisplay} i ${contact.landlineDisplay}), Viber, adresa (Kosančić Ivana 6, Novi Sad), radno vreme i mapa dečije igraonice Igralište.`,
};

export default function KontaktPage() {
  return (
    <Layout showFooterWave={false}>
      {/* Header Band sa postepenim prelazom iz krem-belog hedera (#FFFDFB) u pesak (#F1E7DA) */}
      <section className="bg-gradient-to-b from-[#FFFDFB] via-[#F7F1E7] to-[#F1E7DA] pt-14 pb-10 sm:pt-20 sm:pb-14">
        <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-20 text-center space-y-3">
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-ink">
            Tu smo za sva vaša pitanja
          </h1>
          <p className="text-ink/85 text-base sm:text-lg max-w-2xl mx-auto font-medium leading-relaxed">
            Za informacije o igri, radionicama i slobodnim terminima za proslavu
            rođendana pozovite nas ili nam pišite na Viber, Instagram, Facebook
            ili email.
          </p>
        </div>
      </section>

      {/* Lagani prelaz: cream-dark -> cream */}
      <div
        aria-hidden="true"
        className="h-14 sm:h-16 w-full bg-gradient-to-b from-[#F1E7DA] to-[#FAF7F2]"
      />

      {/* Direct Contact Cards (razvučeno na max-w-7xl) */}
      <section className="pt-8 pb-16 sm:pt-10 sm:pb-24 bg-cream">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-8 sm:space-y-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            <a
              href={contact.mobileHref}
              className="rounded-3xl p-6 sm:p-7 bg-berry-50 hover:bg-berry-100 border border-berry-200/70 shadow-sm transition-colors flex items-center gap-4"
            >
              <span className="w-13 h-13 w-12 h-12 rounded-2xl bg-berry-500 text-white flex items-center justify-center shrink-0">
                <FaPhoneAlt />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-berry-600">
                  Mobilni
                </p>
                <p className="font-display font-extrabold text-ink text-lg sm:text-xl">
                  {contact.mobileDisplay}
                </p>
              </div>
            </a>

            <a
              href={contact.landlineHref}
              className="rounded-3xl p-6 sm:p-7 bg-tealbrand-50 hover:bg-tealbrand-100 border border-tealbrand-200/70 shadow-sm transition-colors flex items-center gap-4"
            >
              <span className="w-12 h-12 rounded-2xl bg-tealbrand-500 text-white flex items-center justify-center shrink-0">
                <FaPhoneAlt />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-tealbrand-600">
                  Fiksni
                </p>
                <p className="font-display font-extrabold text-ink text-lg sm:text-xl">
                  {contact.landlineDisplay}
                </p>
              </div>
            </a>

            <a
              href={contact.viberHref}
              className="rounded-3xl p-6 sm:p-7 bg-limebrand-50 hover:bg-limebrand-100 border border-limebrand-200/70 shadow-sm transition-colors flex items-center gap-4"
            >
              <span className="w-12 h-12 rounded-2xl bg-limebrand-500 text-white flex items-center justify-center shrink-0 text-xl">
                <FaViber />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-limebrand-600">
                  Viber poruka
                </p>
                <p className="font-display font-extrabold text-ink text-lg sm:text-xl">
                  Pišite nam
                </p>
              </div>
            </a>
          </div>

          {/* Info & Social Bar */}
          <div className="rounded-3xl p-6 sm:p-8 bg-white border border-wood-200/70 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-3 text-[15px] sm:text-base text-ink/90 font-medium">
              <p className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-berry-500 shrink-0" />
                <span>
                  <strong className="text-ink">Adresa:</strong>{" "}
                  {contact.address}
                </span>
              </p>
              <p className="flex items-center gap-3">
                <FaClock className="text-tealbrand-600 shrink-0" />
                <span>
                  <strong className="text-ink">Radno vreme:</strong>{" "}
                  {contact.workingHours}
                </span>
              </p>
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center gap-3 hover:text-berry-500 transition-colors"
              >
                <FaEnvelope className="text-limebrand-600 shrink-0" />
                <span>
                  <strong className="text-ink">Email:</strong> {contact.email}
                </span>
              </a>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-berry-500 hover:bg-berry-600 text-white text-sm font-bold shadow-sm transition-colors"
              >
                <FaInstagram />
                <span>Instagram</span>
              </a>
              <a
                href={contact.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-tealbrand-500 hover:bg-tealbrand-600 text-white text-sm font-bold shadow-sm transition-colors"
              >
                <FaFacebook />
                <span>Facebook</span>
              </a>
            </div>
          </div>

          {/* Careers Section */}
          <div className="bg-berry-50 rounded-3xl p-7 sm:p-10 lg:p-12 border border-berry-200/70 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-8 space-y-4">
              <p className="font-hand text-3xl text-berry-600">
                Postani deo tima
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink">
                Voliš rad sa decom? Pridruži se timu!
              </h2>
              <p className="text-ink/90 text-base sm:text-[17px] leading-[1.7] font-medium max-w-2xl">
                Ako si odgovorna i vredna osoba, ako želiš da učestvuješ na
                rođendanima, da se igraš i zabavljaš sa decom, poslužuješ decu i
                odrasle, da crtaš, pevaš i u tome uživaš, ovo je pravi posao za
                tebe!
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={`mailto:${contact.email}?subject=Prijava%20za%20posao%20-%20Igrali%C5%A1te`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-berry-500 hover:bg-berry-600 text-white font-bold text-sm sm:text-base shadow-sm transition-colors"
                >
                  <FaEnvelope />
                  <span>Pošalji CV na email</span>
                </a>
                <a
                  href={contact.mobileHref}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-tealbrand-50 text-ink border border-wood-200 font-bold text-sm sm:text-base shadow-sm transition-colors"
                >
                  <FaPhoneAlt className="text-xs text-tealbrand-600" />
                  <span>{contact.mobileDisplay}</span>
                </a>
              </div>
            </div>

            <div className="md:col-span-4 flex justify-center">
              <img
                src={loveImg.src}
                alt="Postani deo tima Igralište"
                className="w-52 sm:w-60 h-auto rounded-2xl object-contain"
              />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
