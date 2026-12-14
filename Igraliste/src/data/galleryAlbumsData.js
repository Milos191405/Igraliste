const buildImages = (folder, prefix, count, altBase) =>
  Array.from({ length: count }, (_, idx) => {
    const num = String(idx + 1).padStart(2, "0");
    return {
      src: `/images/galerija/${folder}/${prefix}-${num}.jpg`,
      alt: `${altBase} ${idx + 1}`,
    };
  });

const galleryAlbums = [
  {
    slug: "nasa-rodjendaonica",
    eyebrow: "PROSLAVE ROĐENDANA",
    title: "Naša rođendaonica",
    description:
      "Fotografije sa rođendanskih proslava zatvorenog tipa u Igralištu.",
    cover: "/images/galerija/rodjendaonica/igraliste-rodjendaonica-01.jpg",
    accentBorder: "border-t-berry-500",
    badgeClass: "bg-berry-50 text-berry-500",
    headerBg: "bg-cream-dark",
    headerWave: "#F1E7DA",
    images: buildImages(
      "rodjendaonica",
      "igraliste-rodjendaonica",
      25,
      "Proslava rođendana u Igralištu"
    ),
  },
  {
    slug: "nasa-igraonica",
    eyebrow: "PROSTOR ZA IGRU",
    title: "Naša igraonica",
    description:
      "Prostor prilagođen najmlađima: 3D lavirint, tobogan, pijaca, kutkovi za igru uloga i prijatni detalji.",
    cover: "/images/galerija/igraonica/igraliste-igraonica-01.jpg",
    accentBorder: "border-t-tealbrand-500",
    badgeClass: "bg-tealbrand-50 text-tealbrand-600",
    headerBg: "bg-cream-dark",
    headerWave: "#F1E7DA",
    images: buildImages(
      "igraonica",
      "igraliste-igraonica",
      13,
      "Dečija igraonica Igralište Novi Sad"
    ),
  },
  {
    slug: "nasi-specijalni-dogadjaji",
    eyebrow: "TEMATSKA DRUŽENJA",
    title: "Naši specijalni događaji",
    description:
      "Fotografije sa naših maskenbala i novogodišnjih druženja u Igralištu.",
    cover: "/images/galerija/specijalni-dogadjaji/igraliste-specijalni-01.jpg",
    accentBorder: "border-t-limebrand-500",
    badgeClass: "bg-limebrand-50 text-limebrand-600",
    headerBg: "bg-cream-dark",
    headerWave: "#F1E7DA",
    images: buildImages(
      "specijalni-dogadjaji",
      "igraliste-specijalni",
      18,
      "Specijalni događaji u Igralištu"
    ),
  },
  {
    slug: "nase-radionice",
    eyebrow: "KREATIVNI KUTAK",
    title: "Naše radionice",
    description:
      "Fotografije sa naših tematskih kreativnih radionica za decu.",
    cover: "/images/galerija/radionice/igraliste-radionice-01.jpg",
    accentBorder: "border-t-sunny-500",
    badgeClass: "bg-sunny-50 text-sunny-600",
    headerBg: "bg-cream-dark",
    headerWave: "#F1E7DA",
    images: buildImages(
      "radionice",
      "igraliste-radionice",
      9,
      "Kreativna radionica u Igralištu"
    ),
  },
];

export default galleryAlbums;
