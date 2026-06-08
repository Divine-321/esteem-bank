"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { label: "Banking", href: "#" },
  { label: "Digital", href: "#" },
  { label: "Media", href: "#" },
  { label: "Contact us", href: "#" },
  { label: "About us", href: "#" },
  { label: "FAQ", href: "#" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="absolute top-0 left-0 z-50 w-full bg-white">
      {/* Top bar */}
      <div className="bg-blue-50">
        <div className="mx-auto flex max-w-7xl items-center justify-end gap-8 px-6 py-2 text-sm text-primary lg:px-8">
          <Link href="#" className="hover:underline">Investor relations</Link>
          <Link href="#" className="hover:underline">Sustainability</Link>
        </div>
      </div>

      {/* Main nav */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <nav className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link href="/">
            <Image
              src="/images/logo.png"
              alt="Esteem Bank Logo"
              width={120}
              height={44}
              className="object-contain"
              priority
            />
          </Link>

          {/* Desktop links */}
          <div className="hidden items-center gap-7 text-[15px] font-semibold text-primary lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="relative after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-[#f5c42f] after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-4">
            {/* Search */}
            <button className="text-primary transition-opacity hover:opacity-70" aria-label="Search">
              <Image src="/images/search.png" alt="Search" width={22} height={22} />
            </button>

            {/* Online Banking — hidden on very small screens */}
            <button className="relative hidden overflow-hidden rounded-md bg-primary px-5 py-2.5 text-[15px] font-semibold text-white shadow-lg sm:flex items-center gap-2">
              <Image
                src="/images/globe.png"
                alt=""
                width={50}
                height={50}
                aria-hidden="true"
                className="absolute right-0 top-1 w-[40%] object-contain opacity-60"
              />
              <span className="relative z-10">Online Banking</span>
            </button>

            {/* Hamburger — mobile only */}
            <button
              className="flex flex-col justify-center gap-[5px] lg:hidden"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              <span
                className={`block h-[2px] w-6 bg-primary transition-transform duration-300 ${
                  menuOpen ? "translate-y-[7px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-[2px] w-6 bg-primary transition-opacity duration-300 ${
                  menuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block h-[2px] w-6 bg-primary transition-transform duration-300 ${
                  menuOpen ? "-translate-y-[7px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile drawer */}
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out lg:hidden ${
          menuOpen ? "max-h-96 border-t border-gray-100 shadow-md" : "max-h-0"
        } bg-white`}
      >
        <div className="flex flex-col px-6 py-4 gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="rounded-md px-2 py-3 text-[15px] font-semibold text-primary hover:bg-blue-50"
            >
              {link.label}
            </Link>
          ))}
          {/* Online Banking in mobile menu */}
          <button className="md:hidden relative mt-3 overflow-hidden rounded-md bg-primary px-5 py-3 text-[15px] font-semibold text-white shadow-lg flex items-center justify-center gap-2">
            <Image
              src="/images/globe.png"
              alt=""
              width={50}
              height={50}
              aria-hidden="true"
              className="absolute right-0 top-1 w-[30%] object-contain opacity-60"
            />
            <span className="relative z-10">Online Banking</span>
          </button>
        </div>
      </div>
    </header>
  );
}