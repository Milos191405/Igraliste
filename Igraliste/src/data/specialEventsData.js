import specijalni1 from "../assets/Galerija/NasiSpecijalniDogadjaji/Maskenbali/specijalni1.webp";
import specijalni2 from "../assets/Galerija/NasiSpecijalniDogadjaji/Maskenbali/specijalni2.webp";
import specijalni3 from "../assets/Galerija/NasiSpecijalniDogadjaji/Maskenbali/specijalni3.webp";
import specijalni4 from "../assets/Galerija/NasiSpecijalniDogadjaji/Maskenbali/specijalni4.webp";
import specijalni5 from "../assets/Galerija/NasiSpecijalniDogadjaji/Maskenbali/specijalni5.webp";
import specijalni6 from "../assets/Galerija/NasiSpecijalniDogadjaji/Maskenbali/specijalni6.webp";
import specijalni7 from "../assets/Galerija/NasiSpecijalniDogadjaji/Maskenbali/specijalni7.webp";
import specijalni8 from "../assets/Galerija/NasiSpecijalniDogadjaji/Maskenbali/specijalni8.webp";
import specijalni9 from "../assets/Galerija/NasiSpecijalniDogadjaji/Maskenbali/specijalni9.webp";

import dedamraz1 from "../assets/Galerija/NasiSpecijalniDogadjaji/NovaGodina/dedamraz1.webp";
import dedamraz2 from "../assets/Galerija/NasiSpecijalniDogadjaji/NovaGodina/dedamraz2.webp";
import dedamraz3 from "../assets/Galerija/NasiSpecijalniDogadjaji/NovaGodina/dedamraz3.webp";
import dedamraz4 from "../assets/Galerija/NasiSpecijalniDogadjaji/NovaGodina/dedamraz4.webp";
import dedamraz5 from "../assets/Galerija/NasiSpecijalniDogadjaji/NovaGodina/dedamraz5.webp";
import dedamraz6 from "../assets/Galerija/NasiSpecijalniDogadjaji/NovaGodina/dedamraz6.webp";
import dedamraz7 from "../assets/Galerija/NasiSpecijalniDogadjaji/NovaGodina/dedamraz7.webp";
import dedamraz8 from "../assets/Galerija/NasiSpecijalniDogadjaji/NovaGodina/dedamraz8.webp";
import dedamraz9 from "../assets/Galerija/NasiSpecijalniDogadjaji/NovaGodina/dedamraz9.webp";

const specialEvents = [
  {
    slug: "maskenbali",
    eyebrow: "OKTOBAR U IGRALIŠTU",
    title: "Maskenbali u Igralištu",
    description:
      "U Igralištu vole da se okupljaju princeze, heroji, policajci, dobre vile, vatrogasci, duhovi, veštice — i svima njima je zajedničko da vole da se igraju!",
    cover: specijalni1.src,
    accentBorder: "border-t-berry-500",
    badgeClass: "bg-berry-50 text-berry-500",
    headerBg: "bg-berry-50",
    headerWave: "#FDF2F8",
    images: [
      specijalni1,
      specijalni2,
      specijalni3,
      specijalni4,
      specijalni5,
      specijalni6,
      specijalni7,
      specijalni8,
      specijalni9,
    ].map((img, idx) => ({
      src: img.src,
      alt: `Maskenbal u Igralištu ${idx + 1}`,
    })),
  },
  {
    slug: "nova-godina",
    eyebrow: "NOVOGODIŠNJE ČAROLIJE",
    title: "Nova godina i Deda Mraz",
    description:
      "Praznična druženja, paketići, kreativne radionice i najlepši novogodišnji osmesi naših mališana u Igralištu.",
    cover: dedamraz1.src,
    accentBorder: "border-t-tealbrand-500",
    badgeClass: "bg-tealbrand-50 text-tealbrand-600",
    headerBg: "bg-tealbrand-50",
    headerWave: "#ECFAF8",
    images: [
      dedamraz1,
      dedamraz2,
      dedamraz3,
      dedamraz4,
      dedamraz5,
      dedamraz6,
      dedamraz7,
      dedamraz8,
      dedamraz9,
    ].map((img, idx) => ({
      src: img.src,
      alt: `Nova godina i Deda Mraz u Igralištu ${idx + 1}`,
    })),
  },
];

export default specialEvents;
