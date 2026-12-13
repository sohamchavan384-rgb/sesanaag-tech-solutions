
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const footerLinks = [
  { label: "Foundation", href: "#foundation" },
  { label: "Services", href: "#services" },
  { label: "Ecosystem", href: "#ecosystem" },
  { label: "Specialists", href: "#specialists" },
  { label: "Academy", href: "#academy" },
];

export default function Footer() {
  return (
    <footer className="border-t border-black/10 bg-white text-[#17251e] transition-colors duration-300 dark:border-white/10 dark:bg-[#080d0b] dark:text-[#e8f0e9]">
      <div className="mx-auto max-w-7xl px-6 py-14 md:px-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">

          {/* BRAND */}
          <div className="space-y-5">
            <Link href="#home" className="inline-flex flex-col">
              <span className="text-lg font-bold tracking-[0.14em]">
                SESANAAG TECH
              </span>
              <span className="text-xs font-semibold tracking-[0.3em] text-[#258653]">
                SOLUTIONS
              </span>
            </Link>

            <p className="max-w-sm text-sm leading-7 text-[#66746a] dark:text-[#9aaa9e]">
              Building digital foundations, intelligent workflows,
              and a connected developer ecosystem for businesses
              ready to grow.
            </p>
          </div>

          {/* NAVIGATION */}
          <div>
            <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[#258653]">
              Explore
            </h3>

            <div className="grid grid-cols-2 gap-x-6 gap-y-4">
              {footerLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="w-fit text-sm text-[#66746a] transition-colors hover:text-[#176b42] dark:text-[#a5b5aa] dark:hover:text-[#80dba5]"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div>
            <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[#258653]">
              Have a project in mind?
            </h3>

            <p className="mb-5 text-sm leading-7 text-[#66746a] dark:text-[#9aaa9e]">
              Let's turn your ideas into practical digital
              solutions built for the future.
            </p>

            <Link
              href="#project-inquiry"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[#176b42] transition-colors hover:text-[#258653] dark:text-[#80dba5]"
            >
              Start a Project
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>
        </div>

        {/* COPYRIGHT */}
        <div className="mt-14 flex flex-col gap-4 border-t border-black/10 pt-7 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#78847b] dark:text-[#829087]">
            © {new Date().getFullYear()} SESANAAG TECH SOLUTIONS.
            All rights reserved.
          </p>

          <p className="text-xs tracking-wide text-[#78847b] dark:text-[#829087]">
            Built on Foundation.
          </p>
        </div>
      </div>
    </footer>
  );
}
