import Link from "next/link";
import Layout from "../../components/Layout/Layout.jsx";
import { contact } from "../../data/contact.js";
import {
  FaPhoneAlt,
  FaViber,
  FaCheckCircle,
  FaBirthdayCake,
  FaTicketAlt,
} from "react-icons/fa";

export const metadata = {
  title: "Cenovnik",
  description:
    "Cenovnik dečije igraonice i rođendaonice Igralište Novi Sad: ulaznice, celodnevna zabava, kreativne radionice, čuvanje dece i termini proslave rođendana.",
};

const dailyPrices = [
  {
    name: "Ulaznica za 1h zabave",
    price: "650 RSD",
    note: "Slobodna igra u svim delovima igraonice",
    borderClass: "border-t-tealbrand-500",
    priceClass: "text-tealbrand-600",
  },
  {
    name: "Celodnevna zabava",
    price: "1.300 RSD",
    note: "Neograničena igra tokom celog dana",
    borderClass: "border-t-berry-500",
    priceClass: "text-berry-500",
  },
  {
    name: "Kreativna radionica",
    price: "1.200 RSD",
    note: "Tematski kreativni program uz animatore",
    borderClass: "border-t-limebrand-500",
    priceClass: "text-limebrand-600",
  },
  {
    name: "Čuvanje dece (1h)",
    price: "1.100 RSD",
    note: "Briga i igra uz naše stručno osoblje",
    borderClass: "border-t-sunny-500",
    priceClass: "text-[#B97214]",
  },
];

const birthdayIncluded = [
  "Zakup igraonice i kafića (zatvoren tip, samo vaši gosti)",
  "Pozivnice za drugare",
  "Fotografije sa proslave rođendana",
  "Sokići za svu decu",
  "Rođendanska zabava i animacija prilagođena uzrastu",
];

const birthdaySlots = [
  {
    title: "Radnim danom",
    slots: ["16:30 – 18:30 h", "19:00 – 21:00 h"],
    price: "18.000 RSD",
    tag: "Radni dan",
    badgeClass: "bg-tealbrand-50 text-tealbrand-600",
  },
  {
    title: "Vikendom popodne",
    slots: ["16:30 – 18:30 h"],
    note: "Najtraženiji popodnevni vikend termin, pa preporučujemo rezervaciju unapred.",
    price: "23.000 RSD",
    tag: "Najpopularnije",
    badgeClass: "bg-tealbrand-500 text-white",
    featured: true,
  },
  {
    title: "Vikendom (ostali termini)",
    slots: ["11:30 – 13:30 h", "14:00 – 16:00 h", "19:00 – 21:00 h"],
    price: "20.000 RSD",
    tag: "Vikend termini",
    badgeClass: "bg-limebrand-50 text-limebrand-600",
  },
];

export default function CenovnikPage() {
  return (
    <Layout showFooterWave={false}>
      {/* Header Band sa postepenim prelazom iz krem-belog hedera (#FFFDFB) u pesak (#F1E7DA) */}
      <section className="bg-gradient-to-b from-[#FFFDFB] via-[#F7F1E7] to-[#F1E7DA] pt-14 pb-10 sm:pt-20 sm:pb-14">
        <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-20 text-center space-y-4">
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-ink">
            Cenovnik igraonice i rođendaonice
          </h1>
          <p className="text-ink/85 text-base sm:text-lg max-w-2xl mx-auto font-medium">
            Za slobodne termine pozovite nas ili nam pišite na Viber.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <a
              href={contact.mobileHref}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-tealbrand-500 hover:bg-tealbrand-600 text-white font-bold text-sm sm:text-base transition-colors shadow-sm"
            >
              <FaPhoneAlt className="text-xs" />
              <span>Pozovite: {contact.mobileDisplay}</span>
            </a>
            <a
              href={contact.viberHref}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-tealbrand-50 text-ink border border-wood-200 font-bold text-sm sm:text-base transition-colors shadow-sm"
            >
              <FaViber className="text-base text-tealbrand-600" />
              <span>Pitajte na Viber</span>
            </a>
          </div>
        </div>
      </section>

      {/* Lagani prelaz: cream-dark -> cream */}
      <div
        aria-hidden="true"
        className="h-14 sm:h-16 w-full bg-gradient-to-b from-[#F1E7DA] to-[#FAF7F2]"
      />

      {/* Dnevna igra */}
      <section className="py-12 sm:py-16 bg-cream">
        <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-20">
          <div className="flex items-center gap-4 mb-10">
            <span className="w-14 h-14 rounded-2xl bg-tealbrand-50 text-tealbrand-600 border border-tealbrand-200 flex items-center justify-center text-xl shrink-0">
              <FaTicketAlt />
            </span>
            <div>
              <p className="font-hand text-2xl sm:text-3xl text-tealbrand-600">
                Dnevna igra
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink">
                Ponude za dečiji užitak
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {dailyPrices.map((item) => (
              <div
                key={item.name}
                className={`rounded-3xl p-7 border border-wood-200/70 border-t-4 ${item.borderClass} bg-white shadow-sm hover:shadow-md flex flex-col justify-between gap-5 transition-shadow`}
              >
                <div>
                  <h3 className="font-display font-extrabold text-ink text-lg sm:text-xl">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm sm:text-[15px] text-ink/85 font-medium leading-relaxed">
                    {item.note}
                  </p>
                </div>
                <p
                  className={`font-display text-2xl sm:text-3xl font-extrabold ${item.priceClass}`}
                >
                  {item.price}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lagani prelaz: cream -> cream-dark */}
      <div
        aria-hidden="true"
        className="h-14 sm:h-16 w-full bg-gradient-to-b from-[#FAF7F2] to-[#F1E7DA]"
      />

      {/* Proslava rođendana */}
      <section className="py-12 sm:py-18 bg-cream-dark">
        <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-20">
          <div className="flex items-center gap-4 mb-10">
            <span className="w-14 h-14 rounded-2xl bg-white text-berry-500 border border-berry-200 flex items-center justify-center text-xl shrink-0 shadow-sm">
              <FaBirthdayCake />
            </span>
            <div>
              <p className="font-hand text-2xl sm:text-3xl text-berry-600">
                Proslave zatvorenog tipa
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink">
                Proslava rođendana
              </h2>
              <p className="text-sm sm:text-base text-ink/85 font-medium mt-1">
                Cena važi za do <strong>20 drugara</strong>. Preporučeni
                kapacitet do 45 odraslih i 30 dece.
              </p>
            </div>
          </div>

          {/* What's included */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-wood-200/70 mb-8">
            <h3 className="font-display font-extrabold text-lg sm:text-xl text-ink mb-4">
              U cenu rođendana je uključen kompletan užitak:
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-ink/90 text-sm sm:text-base font-medium">
              {birthdayIncluded.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <FaCheckCircle className="text-limebrand-500 mt-1 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Time slots & prices */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {birthdaySlots.map((slot) => (
              <div
                key={slot.title}
                className={`rounded-3xl p-7 border flex flex-col justify-between gap-6 bg-white transition-transform ${
                  slot.featured
                    ? "border-tealbrand-500 shadow-md ring-2 ring-tealbrand-200/80 md:-translate-y-1.5"
                    : "border-wood-200/70 shadow-sm"
                }`}
              >
                <div className="space-y-4">
                  <span
                    className={`inline-block px-3.5 py-1 rounded-full text-xs font-bold ${slot.badgeClass}`}
                  >
                    {slot.tag}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-extrabold text-ink">
                    {slot.title}
                  </h3>
                  <div className="space-y-2">
                    <p className="text-xs font-bold uppercase tracking-widest text-ink/55">
                      {slot.slots.length === 1
                        ? "Termin (2 sata)"
                        : "Termini (2 sata)"}
                    </p>
                    <ul className="space-y-1.5">
                      {slot.slots.map((time) => (
                        <li
                          key={time}
                          className="text-sm sm:text-[15px] font-bold text-ink bg-cream px-3.5 py-2.5 rounded-xl"
                        >
                          {time}
                        </li>
                      ))}
                    </ul>
                    {slot.note && (
                      <p className="mt-3 rounded-xl bg-tealbrand-50/80 px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed text-tealbrand-600 font-medium">
                        {slot.note}
                      </p>
                    )}
                  </div>
                </div>

                <div className="pt-4 border-t border-wood-100 space-y-4">
                  <div>
                    <p className="font-display text-3xl font-extrabold text-tealbrand-600">
                      {slot.price}
                    </p>
                    <p className="text-xs sm:text-sm text-ink/70 font-medium mt-0.5">
                      za do 20 drugara
                    </p>
                  </div>
                  <a
                    href={contact.mobileHref}
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-full bg-tealbrand-500 hover:bg-tealbrand-600 text-white font-bold text-sm sm:text-base transition-colors"
                  >
                    <FaPhoneAlt className="text-xs" />
                    <span>Pozovite za termin</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lagani prelaz: cream-dark -> cream */}
      <div
        aria-hidden="true"
        className="h-14 sm:h-16 w-full bg-gradient-to-b from-[#F1E7DA] to-[#FAF7F2]"
      />

      {/* Kratki link ka galeriji pre zaobljenog futera */}
      <section className="pt-8 pb-16 sm:pt-10 sm:pb-20 bg-cream text-center">
        <div className="max-w-3xl mx-auto px-5 space-y-4">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink">
            Želite da vidite kako izgledaju naše proslave?
          </h2>
          <div className="pt-1">
            <Link
              href="/galerija"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-tealbrand-50 text-ink border border-wood-200 font-bold text-sm sm:text-base shadow-sm transition-colors"
            >
              <span>Pogledaj galeriju proslava</span>
              <span>→</span>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
