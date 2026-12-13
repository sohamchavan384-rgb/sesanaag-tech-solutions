
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ArrowUpRight } from "lucide-react";

import { ThemeToggle } from "@/components/ui/ThemeToggle";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "Foundation", href: "#foundation" },
  { label: "Services", href: "#services" },
  { label: "Ecosystem", href: "#ecosystem" },
  { label: "Specialists", href: "#specialists" },
  { label: "Academy", href: "#academy" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-black/10 bg-white/90 px-5 py-3 shadow-lg shadow-black/5 backdrop-blur-xl transition-colors duration-300 dark:border-white/10 dark:bg-[#080d0b]/85"
      >
        {/* BRAND */}
        <Link
          href="#home"
          onClick={closeMenu}
          className="group flex min-w-0 items-center gap-3"
          aria-label="Sesanaag Tech Solutions home"
        >
          <div className="relative h-10 w-10 shrink-0">
            <Image
              src="/assets/logo.svg"
              alt="Sesanaag Tech Solutions logo"
              fill
              priority
              sizes="40px"
              className="object-contain"
            />
          </div>

          <div className="flex min-w-0 flex-col">
            <span className="truncate text-sm font-bold tracking-[0.12em] text-[#17251e] transition-colors dark:text-[#e8f0e9] sm:text-base">
              SESANAAG TECH
            </span>
            <span className="text-[10px] font-semibold tracking-[0.24em] text-[#477b61] dark:text-[#75c99a] sm:text-xs">
              SOLUTIONS
            </span>
          </div>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-6 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-xs font-medium text-[#53635a] transition-colors duration-200 hover:text-[#258653] dark:text-[#a5b5aa] dark:hover:text-[#80dba5]"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* DESKTOP ACTIONS */}
        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />

          <Link
            href="#project-inquiry"
            className="group inline-flex items-center gap-2 rounded-full bg-[#176b42] px-5 py-3 text-xs font-semibold text-white transition-all duration-300 hover:bg-[#218653] hover:shadow-lg hover:shadow-green-900/20"
          >
            Start a Project
            <ArrowUpRight
              size={15}
              className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* MOBILE ACTIONS */}
        <div className="flex items-center gap-3 lg:hidden">
          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-black/10 text-[#17251e] transition-colors hover:bg-black/5 dark:border-white/10 dark:text-white dark:hover:bg-white/10"
          >
            {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="mx-auto mt-3 max-w-7xl overflow-hidden rounded-2xl border border-black/10 bg-white/95 p-5 shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-[#080d0b]/95 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={closeMenu}
                className="rounded-xl px-4 py-3 text-sm font-medium text-[#35483c] transition-colors hover:bg-black/5 hover:text-[#176b42] dark:text-[#c1d0c5] dark:hover:bg-white/5 dark:hover:text-[#80dba5]"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="mt-4 border-t border-black/10 pt-4 dark:border-white/10">
            <Link
              href="#project-inquiry"
              onClick={closeMenu}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#176b42] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#218653]"
            >
              Start a Project
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
