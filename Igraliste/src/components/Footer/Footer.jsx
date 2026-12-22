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
import { contact } from "../../data/contact.js";

function Footer({ topWaveBg = "#F1E7DA", showTopWave = true }) {
  const year = new Date().getFullYear();

  return (
    <div className="w-full bg-cream">
      {showTopWave && <WaveTop fill="#24343B" bg={topWaveBg} />}
      <footer
        className={`relative w-full bg-ink text-white pt-14 pb-[calc(7.5rem+env(safe-area-inset-bottom))] md:pb-10 ${
          showTopWave ? "" : "rounded-t-[36px] sm:rounded-t-[44px]"
        }`}
      >
        <div className="relative max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-20">
          {/* Top 2-column Contact + Map */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-10 border-b border-white/15">
            {/* Left: Contact details + Social icons */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-2">
                <p className="font-hand text-xl sm:text-2xl text-tealbrand-200">
                  Vidimo se u komšiluku
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                  Igramo se, rastemo i učimo zajedno.
                </h2>
              </div>

              <ul className="space-y-4 text-sm sm:text-[15px] text-white/85">
                <li>
                  <a
                    href={contact.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3.5 hover:text-white transition-colors"
                  >
                    <span className="w-9 h-9 rounded-full bg-tealbrand-500/20 text-tealbrand-500 flex items-center justify-center shrink-0">
                      <FaMapMarkerAlt />
                    </span>
                    <div className="pt-1">
                      <p className="font-bold text-white">Adresa</p>
                      <p className="text-white/75">{contact.address}</p>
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
                        href={contact.mobileHref}
                        className="hover:text-berry-200 transition-colors font-bold"
                      >
                        {contact.mobileDisplay}
                      </a>
                      <a
                        href={contact.landlineHref}
                        className="hover:text-berry-200 transition-colors"
                      >
                        {contact.landlineDisplay}
                      </a>
                    </div>
                  </div>
                </li>

                <li>
                  <a
                    href={`mailto:${contact.email}`}
                    className="flex items-start gap-3.5 hover:text-white transition-colors"
                  >
                    <span className="w-9 h-9 rounded-full bg-limebrand-500/20 text-limebrand-500 flex items-center justify-center shrink-0">
                      <FaEnvelope className="text-xs" />
                    </span>
                    <div className="pt-1">
                      <p className="font-bold text-white">Email</p>
                      <p className="text-white/75">{contact.email}</p>
                    </div>
                  </a>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="w-9 h-9 rounded-full bg-sunny-500/20 text-sunny-500 flex items-center justify-center shrink-0">
                    <FaClock className="text-xs" />
                  </span>
                  <div className="pt-1">
                    <p className="font-bold text-white">Radno vreme</p>
                    <p className="text-white/75">{contact.workingHours}</p>
                  </div>
                </li>
              </ul>

              {/* Compact Social Icons right under contact info */}
              <div className="flex items-center gap-3 pt-1">
                <a
                  href={contact.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-tealbrand-500 text-white flex items-center justify-center transition-colors"
                >
                  <FaFacebook className="text-base" />
                </a>
                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-berry-500 text-white flex items-center justify-center transition-colors"
                >
                  <FaInstagram className="text-base" />
                </a>
                <a
                  href={contact.viberHref}
                  aria-label="Viber"
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-limebrand-500 text-white flex items-center justify-center transition-colors"
                >
                  <FaViber className="text-base" />
                </a>
              </div>
            </div>

            {/* Right: Rounded Map Card */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden shadow-lg bg-white">
                <div className="h-[250px] sm:h-[280px] w-full bg-gray-100">
                  <iframe
                    title="Igralište Novi Sad, Kosančić Ivana 6"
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
                    href={contact.mapsUrl}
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

          {/* Bottom Centered Copyright + Author Stacked */}
          <div className="pt-6 flex flex-col items-center justify-center gap-1.5 text-xs text-white/55 text-center">
            <p>© {year} Igralište Novi Sad. Sva prava zadržana.</p>
            <p>
              Izrada sajta:{" "}
              <a
                href="https://milosmirkovic.dev"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 hover:text-tealbrand-500 transition-colors underline-offset-4 hover:underline"
              >
                Miloš Mirković
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Footer;
