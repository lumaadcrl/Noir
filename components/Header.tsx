'use client';

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

type Props = {
  branding: string;
};

const navigationLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/barbers", label: "Barbers" },
  { href: "/booking", label: "Booking" },
  { href: "/contact", label: "Contact" },
];

export default function Header({ branding }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`relative left-1/2 flex w-screen -translate-x-1/2 items-center justify-between px-8 ${menuOpen ? "z-50" : ""}`}>
      <Link href="/" className="flex items-center gap-2.5" onClick={closeMenu}>
        <Image src={branding} alt="Noir" width={40} height={40} className="h-10 w-auto" />
        <span className="font-serif text-3xl font-bold">Noir</span>
      </Link>

      <nav aria-label="Main navigation" className="hidden items-center gap-10 md:flex">
        {navigationLinks.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className="border-b-2 border-transparent transition-colors duration-200 ease-in hover:border-[#1C0F0A]"
          >
            {label}
          </Link>
        ))}
      </nav>

      <Link
        href="/booking"
        className="hidden items-center gap-2 border border-text bg-transparent px-3.5 py-2 font-semibold text-text transition-all duration-200 ease-in hover:scale-105 hover:bg-text hover:text-background md:flex"
      >
        Book Reservations
        <span
          aria-hidden="true"
          className="inline-block h-5 w-5 bg-current"
          style={{
            maskImage: "url('/icons/arrow-up-right.svg')",
            maskSize: "contain",
            maskRepeat: "no-repeat",
          }}
        />
      </Link>

      <button
        type="button"
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
        onClick={() => setMenuOpen((open) => !open)}
        className="flex items-center justify-center text-4xl text-text md:hidden"
      >
        <i className={`bx ${menuOpen ? "bx-x" : "bx-menu"}`} aria-hidden="true" />
      </button>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="absolute left-0 top-full z-[60] flex w-full flex-col items-center gap-5 bg-background py-6 text-center shadow-lg md:hidden"
        >
          {navigationLinks.map(({ href, label }) => (
            <Link key={href} href={href} onClick={closeMenu}>
              {label}
            </Link>
          ))}
          <Link
            href="/booking"
            onClick={closeMenu}
            className="flex items-center gap-2 border border-text px-3.5 py-2 font-semibold text-text transition-all duration-200 ease-in hover:bg-text hover:text-background"
          >
            Book Reservations
            <span
              aria-hidden="true"
              className="inline-block h-5 w-5 bg-current"
              style={{
                maskImage: "url('/icons/arrow-up-right.svg')",
                maskSize: "contain",
                maskRepeat: "no-repeat",
              }}
            />
          </Link>
        </nav>
      )}
    </header>
  );
}
