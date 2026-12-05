"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import Logo from "../../assets/Logo.jpeg";
import {
  FaBars,
  FaTimes,
  FaPhoneAlt,
  FaViber,
  FaInstagram,
} from "react-icons/fa";

const navLinks = [
  { to: "/", label: "Početna" },
  { to: "/rodjendaonica", label: "Rođendaonica" },
  { to: "/radionice", label: "Radionice" },
  { to: "/cenovnik", label: "Cenovnik" },
  { to: "/galerija", label: "Galerija" },
  { to: "/blog", label: "Blog" },
  { to: "/kontakt", label: "Kontakt" },
];

function Navbar() {
  const [nav, setNav] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setNav(false);
  }, [pathname]);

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

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-[0_2px_12px_rgba(30,43,55,0.04)]">
        <nav
          aria-label="Glavna navigacija"
          className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 h-20 sm:h-24 flex items-center justify-between gap-6"
        >
          {/* Wide, crisp Logo */}
          <Link href="/" className="flex items-center shrink-0 py-1">
            <img
              src={Logo.src}
              alt="Igralište — Igramo se, rastemo i učimo zajedno"
              className="h-14 sm:h-[76px] w-auto object-contain"
            />
          </Link>

          {/* Centered Desktop Menu */}
          <ul className="hidden lg:flex items-center gap-6 xl:gap-9 2xl:gap-11">
            {navLinks.map(({ to, label }) => {
              const isActive =
                to === "/" ? pathname === "/" : pathname?.startsWith(to);
              return (
                <li key={to}>
                  <Link
                    href={to}
                    className={`relative py-2 text-[15px] font-bold transition-colors ${
                      isActive
                        ? "text-berry-500 after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[3px] after:bg-berry-500 after:rounded-full"
                        : "text-ink hover:text-tealbrand-600"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <a
              href="https://www.instagram.com/igraliste/?hl=sr"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-10 h-10 rounded-full bg-berry-50 text-berry-500 hover:bg-berry-500 hover:text-white flex items-center justify-center transition-colors"
            >
              <FaInstagram className="text-lg" />
            </a>
            <a
              href="viber://chat?number=%2B381695547039"
              aria-label="Viber"
              className="w-10 h-10 rounded-full bg-tealbrand-50 text-tealbrand-600 hover:bg-tealbrand-500 hover:text-white flex items-center justify-center transition-colors"
            >
              <FaViber className="text-lg" />
            </a>
            <a
              href="tel:+381695547039"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-berry-500 hover:bg-berry-600 text-white text-sm font-bold shadow-sm transition-colors"
            >
              <FaPhoneAlt className="text-xs" />
              <span>069/5547-039</span>
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setNav(true)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-gray-200 text-ink hover:bg-tealbrand-50 transition-colors"
            aria-controls="mobile-menu"
            aria-expanded={nav}
            aria-label="Otvori meni"
          >
            <FaBars className="text-xl" />
          </button>
        </nav>
      </header>

      {/* Fullscreen Fixed Mobile Drawer (locked to viewport, zero shift/bounce) */}
      {nav && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Mobilni meni"
          className="lg:hidden fixed inset-0 h-[100dvh] w-full bg-white z-[70] flex flex-col overscroll-none"
        >
          {/* Drawer Top Bar (matches header height & padding exactly) */}
          <div className="shrink-0 h-20 sm:h-24 px-4 sm:px-8 flex items-center justify-between border-b border-gray-100">
            <Link
              href="/"
              onClick={() => setNav(false)}
              className="flex items-center shrink-0 py-1"
            >
              <img
                src={Logo.src}
                alt="Igralište Logo"
                className="h-14 sm:h-[76px] w-auto object-contain"
              />
            </Link>
            <button
              type="button"
              onClick={() => setNav(false)}
              className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-gray-200 text-ink hover:bg-berry-50 transition-colors"
              aria-label="Zatvori meni"
            >
              <FaTimes className="text-xl" />
            </button>
          </div>

          {/* Links */}
          <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-4 flex flex-col justify-between">
            <ul className="space-y-1">
              {navLinks.map(({ to, label }) => {
                const isActive =
                  to === "/" ? pathname === "/" : pathname?.startsWith(to);
                return (
                  <li key={to}>
                    <Link
                      href={to}
                      onClick={() => setNav(false)}
                      className={`block w-full px-4 py-3 rounded-2xl text-lg font-display font-extrabold transition-colors ${
                        isActive
                          ? "bg-berry-50 text-berry-500"
                          : "text-ink hover:bg-tealbrand-50"
                      }`}
                    >
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="pt-4 mt-4 border-t border-gray-100 space-y-3 pb-4">
              <p className="text-xs font-bold uppercase tracking-widest text-tealbrand-600 px-1">
                Svakog dana 09 – 21h
              </p>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href="tel:+381695547039"
                  className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-full bg-berry-500 text-white font-bold text-sm"
                >
                  <FaPhoneAlt className="text-xs" />
                  <span>Pozovite</span>
                </a>
                <a
                  href="viber://chat?number=%2B381695547039"
                  className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-full bg-tealbrand-500 text-white font-bold text-sm"
                >
                  <FaViber className="text-base" />
                  <span>Viber</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;
