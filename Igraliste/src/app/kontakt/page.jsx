import Layout from "../../components/Layout/Layout.jsx";
import { WaveTop } from "../../components/WaveDivider/WaveDivider.jsx";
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
  description:
    "Kontakt podaci, telefoni (069/5547-039 i 021/547-039), Viber, adresa (Kosančić Ivana 6, Novi Sad), radno vreme i mapa dečije igraonice Igralište.",
};

export default function KontaktPage() {
  return (
    <Layout footerWaveBg="#FFFFFF">
      {/* Header Band (Fresh Aqua Teal) */}
      <section className="bg-tealbrand-50 pt-14 pb-12 sm:pt-20 sm:pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <p className="text-tealbrand-600 text-xs font-extrabold uppercase tracking-[0.22em]">
            KONTAKT I LOKACIJA
          </p>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-ink">
            Tu smo za sva vaša pitanja
          </h1>
          <p className="text-ink-muted text-base sm:text-lg max-w-2xl mx-auto">
            Za informacije o igri, radionicama i slobodnim terminima za proslavu
            rođendana pozovite nas ili nam pišite na Viber, Instagram, Facebook
            ili email.
          </p>
        </div>
      </section>
      <WaveTop fill="#FFFFFF" bg="#ECFAF8" />

      {/* Direct Contact Cards (White) */}
      <section className="py-14 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <a
              href="tel:+381695547039"
              className="rounded-3xl p-6 bg-berry-50 hover:bg-berry-100 border-2 border-berry-100 transition-colors flex items-center gap-4"
            >
              <span className="w-12 h-12 rounded-2xl bg-berry-500 text-white flex items-center justify-center shrink-0">
                <FaPhoneAlt />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-berry-500">
                  Mobilni
                </p>
                <p className="font-display font-extrabold text-ink text-lg">
                  069/5547-039
                </p>
              </div>
            </a>

            <a
              href="tel:+38121547039"
              className="rounded-3xl p-6 bg-tealbrand-50 hover:bg-tealbrand-100 border-2 border-tealbrand-100 transition-colors flex items-center gap-4"
            >
              <span className="w-12 h-12 rounded-2xl bg-tealbrand-500 text-white flex items-center justify-center shrink-0">
                <FaPhoneAlt />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-tealbrand-600">
                  Fiksni
                </p>
                <p className="font-display font-extrabold text-ink text-lg">
                  021/547-039
                </p>
              </div>
            </a>

            <a
              href="viber://chat?number=%2B381695547039"
              className="rounded-3xl p-6 bg-limebrand-50 hover:bg-limebrand-100 border-2 border-limebrand-100 transition-colors flex items-center gap-4"
            >
              <span className="w-12 h-12 rounded-2xl bg-limebrand-500 text-white flex items-center justify-center shrink-0 text-xl">
                <FaViber />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-limebrand-600">
                  Viber poruka
                </p>
                <p className="font-display font-extrabold text-ink text-lg">
                  Pišite nam
                </p>
              </div>
            </a>
          </div>

          {/* Info & Social Bar */}
          <div className="rounded-3xl p-6 sm:p-8 bg-white border border-gray-100 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2.5 text-sm sm:text-base text-ink-muted">
              <p className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-berry-500 shrink-0" />
                <span>
                  <strong className="text-ink">Adresa:</strong> Kosančić Ivana
                  6, 21000 Novi Sad
                </span>
              </p>
              <p className="flex items-center gap-3">
                <FaClock className="text-tealbrand-500 shrink-0" />
                <span>
                  <strong className="text-ink">Radno vreme:</strong> Svakog
                  dana, 09:00 – 21:00h
                </span>
              </p>
              <a
                href="mailto:igralistenovisad@gmail.com"
                className="flex items-center gap-3 hover:text-berry-500 transition-colors"
              >
                <FaEnvelope className="text-limebrand-600 shrink-0" />
                <span>
                  <strong className="text-ink">Email:</strong>{" "}
                  igralistenovisad@gmail.com
                </span>
              </a>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <a
                href="https://www.instagram.com/igraliste/?hl=sr"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-berry-500 hover:bg-berry-600 text-white text-sm font-bold transition-colors"
              >
                <FaInstagram />
                <span>Instagram</span>
              </a>
              <a
                href="https://www.facebook.com/igralistens/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-tealbrand-500 hover:bg-tealbrand-600 text-white text-sm font-bold transition-colors"
              >
                <FaFacebook />
                <span>Facebook</span>
              </a>
            </div>
          </div>

          {/* Separate Careers Section */}
          <div className="bg-berry-50 rounded-3xl p-7 sm:p-10 border-2 border-berry-100 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-7 space-y-4">
              <p className="text-berry-500 text-xs font-extrabold uppercase tracking-[0.22em]">
                POSTANI DEO TIMA
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink">
                Voliš rad sa decom? Pridruži nam se!
              </h2>
              <p className="text-ink-muted text-sm sm:text-base leading-relaxed">
                Ako si odgovorna i vredna osoba, ako želiš da učestvuješ na
                rođendanima, da se igraš i zabavljaš sa decom, poslužuješ decu i
                odrasle, da crtaš, pevaš i u tome uživaš — ovo je pravi posao za
                tebe!
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="mailto:igralistenovisad@gmail.com?subject=Prijava%20za%20posao%20-%20Igrali%C5%A1te"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-berry-500 hover:bg-berry-600 text-white font-bold text-sm transition-colors"
                >
                  <FaEnvelope />
                  <span>Pošalji CV na email</span>
                </a>
                <a
                  href="tel:+381695547039"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-tealbrand-50 text-ink border-2 border-tealbrand-200 font-bold text-sm transition-colors"
                >
                  <FaPhoneAlt className="text-xs text-tealbrand-600" />
                  <span>069/5547-039</span>
                </a>
              </div>
            </div>

            <div className="md:col-span-5 flex justify-center">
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
