import Layout from "../../components/Layout/Layout.jsx";
import PreFooterCta from "../../components/PreFooterCta/PreFooterCta.jsx";
import { WaveTop } from "../../components/WaveDivider/WaveDivider.jsx";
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
    priceClass: "text-sunny-500",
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
    <Layout footerWaveBg="#FAF7F2">
      {/* Header Band */}
      <section className="bg-cream-dark pt-14 pb-12 sm:pt-20 sm:pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <p className="text-tealbrand-600 text-xs font-extrabold uppercase tracking-[0.22em]">
            AKTUELNI CENOVNIK
          </p>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-ink">
            Cenovnik igraonice i rođendaonice
          </h1>
          <div className="text-ink-muted text-base sm:text-lg max-w-3xl mx-auto space-y-1">
            <p className="font-semibold text-ink">
              Za slobodne termine pozovite nas ili nam pišite na Viber.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 pt-3">
            <a
              href={contact.mobileHref}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-tealbrand-500 hover:bg-tealbrand-600 text-white font-bold text-sm sm:text-[15px] transition-colors shadow-sm"
            >
              <FaPhoneAlt className="text-xs" />
              <span>Pozovite: {contact.mobileDisplay}</span>
            </a>
            <a
              href={contact.viberHref}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-tealbrand-50 text-ink border-2 border-tealbrand-200 font-bold text-sm sm:text-[15px] transition-colors shadow-sm"
            >
              <FaViber className="text-base" />
              <span>Pitajte na Viber</span>
            </a>
          </div>
        </div>
      </section>
      <WaveTop fill="#FAF7F2" bg="#F1E7DA" />

      {/* Ponude za dečiji užitak (White) */}
      <section className="py-14 sm:py-16 bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-10">
            <span className="w-14 h-14 rounded-2xl bg-tealbrand-50 text-tealbrand-600 border-2 border-tealbrand-200 flex items-center justify-center text-xl shrink-0">
              <FaTicketAlt />
            </span>
            <div>
              <p className="text-tealbrand-600 text-xs font-extrabold uppercase tracking-[0.22em]">
                DNEVNA IGRA
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink">
                Ponude za dečiji užitak
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {dailyPrices.map((item) => (
              <div
                key={item.name}
                className={`rounded-3xl p-6 border border-gray-100 border-t-4 ${item.borderClass} bg-white shadow-sm hover:shadow-md flex flex-col justify-between gap-5 transition-shadow`}
              >
                <div>
                  <h3 className="font-display font-extrabold text-ink text-lg">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-ink-muted">{item.note}</p>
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

      {/* Proslava rođendana (Warm Sunny Yellow band) */}
      <WaveTop fill="#F1E7DA" bg="#FAF7F2" />
      <section className="py-14 sm:py-20 bg-cream-dark">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-10">
            <span className="w-14 h-14 rounded-2xl bg-white text-tealbrand-600 border-2 border-tealbrand-200 flex items-center justify-center text-xl shrink-0 shadow-sm">
              <FaBirthdayCake />
            </span>
            <div>
              <p className="text-tealbrand-600 text-xs font-extrabold uppercase tracking-[0.22em]">
                PROSLAVE ZATVORENOG TIPA
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink">
                Proslava rođendana
              </h2>
              <p className="text-sm text-ink-muted mt-0.5">
                Cena važi za do <strong>20 drugara</strong>. Preporučeni
                kapacitet do 45 odraslih i 30 dece.
              </p>
            </div>
          </div>

          {/* What's included */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border-2 border-berry-100 mb-8">
            <h3 className="font-display font-extrabold text-lg text-ink mb-4">
              U cenu rođendana je uključen kompletan užitak:
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-ink-muted text-sm sm:text-base">
              {birthdayIncluded.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <FaCheckCircle className="text-limebrand-500 mt-1 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Time slots & prices */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {birthdaySlots.map((slot) => (
              <div
                key={slot.title}
                className={`rounded-3xl p-7 border flex flex-col justify-between gap-6 bg-white transition-transform ${
                  slot.featured ?
                    "border-tealbrand-500 shadow-lg ring-2 ring-tealbrand-200 md:-translate-y-2 md:scale-[1.02]"
                  : "border-gray-100 shadow-sm"
                }`}
              >
                <div className="space-y-4">
                  <span
                    className={`inline-block px-3.5 py-1 rounded-full text-xs font-bold ${slot.badgeClass}`}
                  >
                    {slot.tag}
                  </span>
                  <h3 className="font-display text-xl font-extrabold text-ink">
                    {slot.title}
                  </h3>
                  <div className="space-y-2">
                    <p className="text-xs font-bold uppercase tracking-widest text-gray-400">
                      {slot.slots.length === 1
                        ? "Termin (2 sata)"
                        : "Termini (2 sata)"}
                    </p>
                    <ul className="space-y-1.5">
                      {slot.slots.map((time) => (
                        <li
                          key={time}
                          className="text-sm font-bold text-ink bg-gray-50 px-3.5 py-2 rounded-xl"
                        >
                          {time}
                        </li>
                      ))}
                    </ul>
                    {slot.note && (
                      <p className="mt-3 rounded-xl bg-tealbrand-50/80 px-3.5 py-2.5 text-xs leading-relaxed text-tealbrand-600 font-medium">
                        {slot.note}
                      </p>
                    )}
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100 space-y-4">
                  <div>
                    <p className="font-display text-3xl font-extrabold text-tealbrand-600">
                      {slot.price}
                    </p>
                    <p className="text-xs text-ink-muted mt-0.5">
                      za do 20 drugara
                    </p>
                  </div>
                  <a
                    href={contact.mobileHref}
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-tealbrand-500 hover:bg-tealbrand-600 text-white font-bold text-sm transition-colors"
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

      <PreFooterCta
        surface="white"
        topWaveBg="#F1E7DA"
        eyebrow="PROVERITE SLOBODAN TERMIN"
        heading={
          <>
            Planirate rođendan?
            <br />
            Pozovite nas!
          </>
        }
        subtitle="Rado ćemo proveriti slobodne termine i pomoći vam oko svih detalja proslave."
        secondaryLabel="Pogledaj galeriju proslava →"
        secondaryHref="/galerija"
      />
    </Layout>
  );
}
