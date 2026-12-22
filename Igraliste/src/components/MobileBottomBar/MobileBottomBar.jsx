import { FaPhoneAlt, FaViber } from "react-icons/fa";
import { contact } from "../../data/contact.js";

export default function MobileBottomBar() {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-cream-light border-t border-wood-200/60 px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] shadow-[0_-4px_20px_rgba(0,0,0,0.06)]">
      <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
        <a
          href={contact.mobileHref}
          className="flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-tealbrand-500 active:bg-tealbrand-600 text-white font-bold text-sm shadow-sm"
        >
          <FaPhoneAlt className="text-xs" />
          <span>Pozovite nas</span>
        </a>
        <a
          href={contact.viberHref}
          className="flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-white active:bg-tealbrand-50 text-ink border-2 border-tealbrand-200 font-bold text-sm shadow-sm"
        >
          <FaViber className="text-base text-tealbrand-600" />
          <span>Viber poruka</span>
        </a>
      </div>
    </div>
  );
}
