"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

const navItems = [
  { label: "Start Now", href: "/#start" },
  { label: "Programs", href: "/#programs" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/#contact" },
];

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    if (!isMenuOpen) return;
    const closeOnEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [isMenuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-black bg-white/95 backdrop-blur py-3">
      <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <Link href="/" onClick={closeMenu} className="flex items-center gap-2">
          <Image
            src={"/logotwo.png"}
            alt="Company Logo"
            width={50}
            height={60}
            className="h-auto w-full object-contain"
          />
        </Link>

        {/* Centre nav links */}
        <div className="hidden items-center gap-14 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-xs font-semibold uppercase tracking-widest text-zinc-900 transition hover:text-zinc-700"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Right CTAs */}
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className=" bg-[#00a62c] px-5 py-2 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-[#6aaa1e]"
          >
            Members login
          </Link>
          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            className="-mr-2.5 p-2.5 text-zinc-900 md:hidden"
          >
            {isMenuOpen ? <FiX size={24} aria-hidden /> : <FiMenu size={24} aria-hidden />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        hidden={!isMenuOpen}
        className="absolute left-0 top-full w-full divide-y divide-zinc-200 border-y border-black bg-white px-6 md:hidden"
      >
        {navItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            onClick={closeMenu}
            className="block py-4 text-sm font-semibold uppercase tracking-widest text-zinc-900 transition hover:text-[#00a62c]"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </header>
  );
};
