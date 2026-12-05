import Link from "next/link";
import { WaveTop } from "../WaveDivider/WaveDivider";
import {
  FaFacebook,
  FaInstagram,
  FaViber,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
} from "react-icons/fa";

function Footer({ topWaveBg = "#F4FAE8" }) {
  const year = new Date().getFullYear();

  return (
    <div className="w-full">
      <WaveTop fill="#1E2B37" bg={topWaveBg} />
      <footer className="bg-ink text-white pt-10 pb-28 md:pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top 2-column Contact + Map */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-12 border-b border-white/10">
            {/* Left: Contact details */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-2">
                <p className="text-tealbrand-500 text-xs font-extrabold uppercase tracking-[0.22em]">
                  POSETITE NAS
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                  Igramo se, rastemo i učimo zajedno!
                </h2>
              </div>

              <ul className="space-y-4 text-sm sm:text-[15px] text-white/85">
                <li>
                  <a
                    href="https://maps.google.com/?q=Kosancic+Ivana+6,+21000+Novi+Sad"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3.5 hover:text-white transition-colors"
                  >
                    <span className="w-9 h-9 rounded-full bg-tealbrand-500/20 text-tealbrand-500 flex items-center justify-center shrink-0">
                      <FaMapMarkerAlt />
                    </span>
                    <div className="pt-1">
                      <p className="font-bold text-white">Adresa</p>
                      <p className="text-white/75">
                        Kosančić Ivana 6, 21000 Novi Sad
                      </p>
                    </div>
                  </a>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="w-9 h-9 rounded-full bg-berry-500/20 text-berry-500 flex items-center justify-center shrink-0">
                    <FaPhoneAlt className="text-xs" />
                  </span>
                  <div className="pt-1">
                    <p className="font-bold text-white">Telefoni</p>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-white/80">
                      <a
                        href="tel:+381695547039"
                        className="hover:text-berry-200 transition-colors font-bold"
                      >
                        069/5547-039
                      </a>
                      <a
                        href="tel:+38121547039"
                        className="hover:text-berry-200 transition-colors"
                      >
                        021/547-039
                      </a>
                    </div>
                  </div>
                </li>

                <li>
                  <a
                    href="mailto:igralistenovisad@gmail.com"
                    className="flex items-start gap-3.5 hover:text-white transition-colors"
                  >
                    <span className="w-9 h-9 rounded-full bg-limebrand-500/20 text-limebrand-500 flex items-center justify-center shrink-0">
                      <FaEnvelope className="text-xs" />
                    </span>
                    <div className="pt-1">
                      <p className="font-bold text-white">Email</p>
                      <p className="text-white/75">
                        igralistenovisad@gmail.com
                      </p>
                    </div>
                  </a>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="w-9 h-9 rounded-full bg-sunny-500/20 text-sunny-500 flex items-center justify-center shrink-0">
                    <FaClock className="text-xs" />
                  </span>
                  <div className="pt-1">
                    <p className="font-bold text-white">Radno vreme</p>
                    <p className="text-white/75">Svakog dana, 09 – 21h</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Right: Rounded Map Card */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden shadow-lg bg-white">
                <div className="h-[250px] sm:h-[280px] w-full bg-gray-100">
                  <iframe
                    title="Igralište Novi Sad — Kosančić Ivana 6"
                    src="https://www.google.com/maps?q=Kosancic%20Ivana%206,%20Novi%20Sad&output=embed"
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="px-5 py-3.5 bg-white flex items-center justify-between gap-3">
                  <span className="text-ink font-bold text-sm">
                    Kako do nas?
                  </span>
                  <a
                    href="https://maps.google.com/?q=Kosancic+Ivana+6,+21000+Novi+Sad"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-berry-500 hover:text-berry-600 font-bold text-sm transition-colors"
                  >
                    Pronađite nas na mapi →
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Centered Social Row + Quick Links */}
          <div className="py-8 flex flex-col items-center text-center gap-5 border-b border-white/10">
            <p className="font-display text-lg font-extrabold text-white">
              Povežimo se!
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://www.facebook.com/igralistens/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-tealbrand-500 text-white flex items-center justify-center transition-colors"
              >
                <FaFacebook className="text-lg" />
              </a>
              <a
                href="https://www.instagram.com/igraliste/?hl=sr"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-berry-500 text-white flex items-center justify-center transition-colors"
              >
                <FaInstagram className="text-lg" />
              </a>
              <a
                href="viber://chat?number=%2B381695547039"
                aria-label="Viber"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-limebrand-500 text-white flex items-center justify-center transition-colors"
              >
                <FaViber className="text-lg" />
              </a>
            </div>

            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs sm:text-sm text-white/75 pt-1">
              <Link href="/" className="hover:text-white transition-colors">
                Početna
              </Link>
              <Link
                href="/rodjendaonica"
                className="hover:text-white transition-colors"
              >
                Rođendaonica
              </Link>
              <Link
                href="/radionice"
                className="hover:text-white transition-colors"
              >
                Radionice
              </Link>
              <Link
                href="/cenovnik"
                className="hover:text-white transition-colors"
              >
                Cenovnik
              </Link>
              <Link
                href="/galerija"
                className="hover:text-white transition-colors"
              >
                Galerija
              </Link>
              <Link href="/blog" className="hover:text-white transition-colors">
                Blog
              </Link>
              <Link
                href="/kontakt"
                className="hover:text-white transition-colors"
              >
                Kontakt
              </Link>
            </div>
          </div>

          {/* Bottom Legal / Funding Notice */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/55 text-center sm:text-left">
            <p>
              Naš sajt podržava Pokrajinski sekretarijat za privredu i turizam.
            </p>
            <p>© {year} Igralište Novi Sad. Sva prava zadržana.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Footer;
