"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { contact } from "../../data/contact.js";
import {
  FaBars,
  FaTimes,
  FaPhoneAlt,
  FaViber,
  FaInstagram,
  FaArrowUp,
} from "react-icons/fa";

const navLinks = [
  { to: "/", label: "Početna" },
  { to: "/rodjendaonica", label: "Rođendaonica" },
  { to: "/radionice", label: "Radionice" },
  { to: "/cenovnik", label: "Cenovnik" },
  { to: "/galerija", label: "Galerija" },
  // { to: "/blog", label: "Blog" },
  { to: "/kontakt", label: "Kontakt" },
];

function Navbar() {
  const [nav, setNav] = useState(false);
  const [showScrollToTop, setShowScrollToTop] = useState(false);
  const pathname = usePathname();
  const prevScrollPos = useRef(0);

  useEffect(() => {
    setNav(false);
  }, [pathname]);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentScrollPos = window.scrollY;
          prevScrollPos.current = currentScrollPos;
          setShowScrollToTop(currentScrollPos > 250);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (nav) {
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
    } else {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    }
    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [nav]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setNav(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-cream-light">
        <nav
          aria-label="Glavna navigacija"
          className="relative flex h-[76px] w-full items-center justify-between px-5 sm:h-[84px] sm:px-8 lg:h-[100px] lg:px-14 xl:px-20"
        >
          {/* Mobile Hamburger on left */}
          <button
            type="button"
            onClick={() => setNav((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl text-ink hover:text-tealbrand-600 transition-colors"
            aria-controls="mobile-menu"
            aria-expanded={nav}
            aria-label={nav ? "Zatvori meni" : "Otvori meni"}
          >
            {nav ? (
              <FaTimes className="size-6" />
            ) : (
              <FaBars className="size-6" />
            )}
          </button>

          {/* Logo (centered on mobile, left on desktop) */}
          <Link
            href="/"
            onClick={() => setNav(false)}
            className="absolute left-1/2 -translate-x-1/2 lg:static lg:translate-x-0 flex items-center shrink-0 py-1 transition-opacity hover:opacity-90"
          >
            <img
              src="/images/logo.png"
              alt="Igralište, igramo se, rastemo i učimo zajedno"
              className="h-12 sm:h-16 lg:h-[80px] w-auto object-contain"
            />
          </Link>

          {/* Mobile quick icons on right */}
          <div className="flex lg:hidden items-center gap-1">
            <a
              href={contact.mobileHref}
              aria-label="Pozovite Igralište"
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl text-tealbrand-600 hover:text-tealbrand-500 transition-colors"
            >
              <FaPhoneAlt className="size-5" />
            </a>
            <a
              href={contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl text-ink hover:text-tealbrand-600 transition-colors"
            >
              <FaInstagram className="size-6" />
            </a>
          </div>

          {/* Centered Desktop Menu (mint active pill + soft pink hover on inactive) */}
          <ul className="hidden lg:flex items-center gap-4 xl:gap-6 2xl:gap-8 text-base lg:text-[17px] xl:text-lg text-ink">
            {navLinks.map(({ to, label }) => {
              const isActive =
                to === "/" ? pathname === "/" : pathname?.startsWith(to);
              return (
                <li key={to}>
                  <Link
                    href={to}
                    aria-current={isActive ? "page" : undefined}
                    className={`inline-block px-4 py-2 rounded-full font-semibold transition-colors duration-200 ${
                      isActive
                        ? "bg-tealbrand-50 text-tealbrand-600 border border-tealbrand-200/90"
                        : "text-ink hover:bg-berry-50 hover:text-berry-600"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Right Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <a
              href={contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-10 h-10 rounded-full bg-cream-dark text-ink hover:bg-tealbrand-500 hover:text-white flex items-center justify-center transition-colors"
            >
              <FaInstagram className="size-5" />
            </a>
            <a
              href={contact.viberHref}
              aria-label="Viber"
              className="w-10 h-10 rounded-full bg-cream-dark text-ink hover:bg-tealbrand-500 hover:text-white flex items-center justify-center transition-colors"
            >
              <FaViber className="size-5" />
            </a>
            <a
              href={contact.mobileHref}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-tealbrand-500 hover:bg-tealbrand-600 text-white text-base font-bold shadow-sm transition-colors"
            >
              <FaPhoneAlt className="size-3.5" />
              <span>{contact.mobileDisplay}</span>
            </a>
          </div>
        </nav>
      </header>

      {/* Fullscreen Fixed Mobile Drawer with wave styling */}
      {nav && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Mobilni meni"
          className="lg:hidden fixed inset-0 h-[100dvh] w-full bg-cream-light z-[70] flex flex-col overscroll-none"
        >
          {/* Drawer Top Bar */}
          <div className="shrink-0 h-[76px] sm:h-[84px] px-5 sm:px-8 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setNav(false)}
              className="inline-flex items-center justify-center w-11 h-11 rounded-xl text-ink hover:text-tealbrand-600 transition-colors"
              aria-label="Zatvori meni"
            >
              <FaTimes className="size-6" />
            </button>
            <Link
              href="/"
              onClick={() => setNav(false)}
              className="flex items-center shrink-0"
            >
              <img
                src="/images/logo.png"
                alt="Igralište Logo"
                className="h-14 sm:h-16 w-auto object-contain"
              />
            </Link>
            <div className="w-11" />
          </div>

          <div
            aria-hidden="true"
            className="shrink-0 h-10 w-full bg-gradient-to-b from-[#FFFDFB] to-[#F1E7DA]"
          />

          {/* Centered Links */}
          <ul className="flex-1 overflow-y-auto overscroll-contain bg-cream-dark flex flex-col items-center justify-center gap-4 px-6 py-4 text-xl font-display font-extrabold text-ink">
            {navLinks.map(({ to, label }) => {
              const isActive =
                to === "/" ? pathname === "/" : pathname?.startsWith(to);
              return (
                <li key={to}>
                  <Link
                    href={to}
                    onClick={() => setNav(false)}
                    className={`inline-block rounded-full px-7 py-2 transition-colors ${
                      isActive
                        ? "bg-tealbrand-50 text-tealbrand-600 border border-tealbrand-200/90 shadow-sm"
                        : "text-ink hover:bg-berry-50 hover:text-berry-600"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div
            aria-hidden="true"
            className="shrink-0 h-10 w-full bg-gradient-to-b from-[#F1E7DA] to-[#FFFDFB]"
          />

          {/* Bottom CTA */}
          <div className="shrink-0 bg-cream-light px-6 pb-[calc(2rem+env(safe-area-inset-bottom))] pt-3 text-center space-y-3">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-tealbrand-600">
              Svakog dana 09 – 21h
            </p>
            <div className="grid grid-cols-2 gap-3 max-w-sm mx-auto">
              <a
                href={contact.mobileHref}
                className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-full bg-tealbrand-500 text-white font-bold text-sm"
              >
                <FaPhoneAlt className="text-xs" />
                <span>Pozovite</span>
              </a>
              <a
                href={contact.viberHref}
                className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-full bg-white text-ink border-2 border-tealbrand-200 font-bold text-sm"
              >
                <FaViber className="text-base text-tealbrand-600" />
                <span>Viber</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Scroll to top button (desktop & tablet) */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Vrati se na vrh stranice"
        aria-hidden={!showScrollToTop}
        tabIndex={showScrollToTop ? 0 : -1}
        className={`hidden md:flex items-center justify-center fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-ink text-white shadow-lg transition-all duration-200 hover:bg-tealbrand-500 ${
          showScrollToTop
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-2 opacity-0"
        }`}
      >
        <FaArrowUp className="size-5" />
      </button>
    </>
  );
}

export default Navbar;
