import "./globals.css";
import { Nunito, Plus_Jakarta_Sans } from "next/font/google";

const nunito = Nunito({
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700", "800"],
  variable: "--font-nunito",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://igralistens.rs"),
  title: {
    default: "Igralište | Dečija igraonica i rođendaonica Novi Sad",
    template: "%s | Igralište Novi Sad",
  },
  description:
    "Dečija igraonica, rođendaonica i kreativne radionice u Novom Sadu (Kosančić Ivana 6). 3D lavirint, bebeći kutak, kafić u istom nivou i nezaboravne proslave rođendana.",
  keywords: [
    "igraonica Novi Sad",
    "rođendaonica Novi Sad",
    "cenovnik igraonica Novi Sad",
    "dečiji rođendani Novi Sad",
    "kreativne radionice za decu Novi Sad",
    "Igralište Novi Sad",
  ],
  icons: {
    icon: "/meda-igraliste.webp",
  },
  openGraph: {
    title: "Igralište — Dečija igraonica i rođendaonica Novi Sad",
    description:
      "Bezbedna igra za mališane, opušten kafić u istom nivou i maštovite proslave dečijih rođendana u Novom Sadu. Otvoreno svakog dana 9–21h.",
    url: "https://igralistens.rs",
    siteName: "Igralište Novi Sad",
    locale: "sr_RS",
    type: "website",
    images: [
      {
        url: "/og-igraliste.jpg",
        width: 1200,
        height: 630,
        alt: "Igralište — Dečija igraonica i rođendaonica Novi Sad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Igralište — Dečija igraonica i rođendaonica Novi Sad",
    description:
      "Dečija igraonica, rođendaonica i kreativne radionice u Novom Sadu. Otvoreno svakog dana 9–21h.",
    images: ["/og-igraliste.jpg"],
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Igralište — Dečija igraonica i rođendaonica",
  image: "https://igralistens.rs/og-igraliste.jpg",
  url: "https://igralistens.rs",
  telephone: ["+381695547039", "+38121547039"],
  email: "igralistenovisad@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Kosančić Ivana 6",
    addressLocality: "Novi Sad",
    postalCode: "21000",
    addressCountry: "RS",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "09:00",
      closes: "21:00",
    },
  ],
  sameAs: [
    "https://www.facebook.com/igralistens/",
    "https://www.instagram.com/igraliste/?hl=sr",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="sr" className={`${nunito.variable} ${jakarta.variable}`}>
      <body className="font-sans bg-cream text-gray-800 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />
        {children}
      </body>
    </html>
  );
}
