
"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  Radar,
  FileText,
  Wallet,
  ShieldCheck,
  Activity,
  Cpu,
  LockKeyhole,
  Network,
} from "lucide-react";

import ShinyText from "@/components/ui/ShinyText";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "Architecture", href: "#architecture" },
  { label: "Solutions", href: "#nodes" },
  { label: "Roadmap", href: "#roadmap" },
];

const nodes = [
  {
    number: "01",
    name: "ANANTA OUTBOUND",
    subtitle: "Intelligent Client Acquisition",
    description:
      "Discover opportunities, analyze websites and generate evidence-based proposals.",
    icon: Radar,
    status: "SALES ENGINE",
  },
  {
    number: "02",
    name: "ANANTA INTAKE",
    subtitle: "Project Intelligence",
    description:
      "Transform client briefs, contracts and conversations into structured project roadmaps.",
    icon: FileText,
    status: "OPERATIONS ENGINE",
  },
  {
    number: "03",
    name: "SESA TRANSFERS",
    subtitle: "Financial Infrastructure",
    description:
      "Organize invoices, payment events, financial records and compliance workflows.",
    icon: Wallet,
    status: "FINANCIAL ENGINE",
  },
  {
    number: "04",
    name: "ANANTA QA",
    subtitle: "Technical Intelligence",
    description:
      "Audit code quality, detect vulnerabilities and strengthen delivery standards.",
    icon: ShieldCheck,
    status: "QUALITY ENGINE",
  },
];

const principles = [
  {
    icon: Cpu,
    title: "ONE CORE",
    description: "Unified operational infrastructure.",
  },
  {
    icon: LockKeyhole,
    title: "PROTECTION",
    description: "Security-conscious architecture.",
  },
  {
    icon: Activity,
    title: "ADAPTABILITY",
    description: "Modular and evolving technology.",
  },
  {
    icon: Network,
    title: "CONNECTED SYSTEMS",
    description: "Specialized nodes working together.",
  },
];

const roadmap = [
  {
    phase: "PHASE 01",
    title: "Solo Sandbox",
    description:
      "Validate the platform through real client acquisition, software delivery and business operations.",
    current: true,
  },
  {
    phase: "PHASE 02",
    title: "The Academy",
    description:
      "Train developers in system operations, international business and AI-powered workflows.",
    current: false,
  },
  {
    phase: "PHASE 03",
    title: "Agency Network",
    description:
      "Connect independent developers through a distributed operating infrastructure.",
    current: false,
  },
];

export default function Hero() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen overflow-hidden bg-[#030604] text-white">
      {/* ================= HERO ================= */}

      <section
        id="home"
        className="relative flex min-h-screen flex-col overflow-hidden bg-[#030604]"
      >
        {/* Background video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
          className="hero-video pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_105406_16f4600d-7a92-4292-b96e-b19156c7830a.mp4"
        />

        {/* Background atmosphere */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-black/95 via-[#031009]/80 to-[#030604]/95" />
        <div className="matrix-grid pointer-events-none absolute inset-0 opacity-25" />

        <div className="pointer-events-none absolute -right-40 top-40 h-[500px] w-[500px] rounded-full bg-[#00ff41]/10 blur-[150px]" />
        <div className="pointer-events-none absolute -left-40 bottom-0 h-[400px] w-[400px] rounded-full bg-emerald-500/10 blur-[140px]" />

        <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-1 flex-col px-5 sm:px-8">
          {/* HEADER */}

          <nav className="glass-nav relative z-50 mt-5 flex items-center justify-between px-4 py-3 sm:px-6">
            {/* Brand */}
            <a
              href="#home"
              className="flex items-center gap-3"
              aria-label="Sesanaag Tech Solution home"
            >
              <Image
                src="/assets/logo.svg"
                alt="Sesanaag Tech Solution logo"
                width={48}
                height={48}
                priority
                className="h-11 w-11 object-contain"
              />

              <div className="flex flex-col">
                <span className="text-lg font-extrabold tracking-wide text-white">
                  SESANAAG
                </span>
                <span className="text-[9px] font-bold tracking-[0.3em] text-[#00ff41]">
                  TECH SOLUTION
                </span>
              </div>
            </a>

            {/* Desktop navigation */}
            <div className="hidden items-center gap-8 lg:flex">
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-sm font-medium text-white/65 transition-colors duration-200 hover:text-[#00ff41]"
                >
                  {item.label}
                </a>
              ))}

              <a
                href="#contact"
                className="glass-button flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-[#00ff41]"
              >
                Let's Talk
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            {/* Right controls */}
            <div className="flex items-center gap-3">
              <ThemeToggle />

              <button
                type="button"
                aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
                aria-expanded={isMenuOpen}
                onClick={() => setIsMenuOpen((open) => !open)}
                className="glass-button rounded-full p-2.5 text-white transition hover:text-[#00ff41] lg:hidden"
              >
                {isMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>
          </nav>

          {/* Mobile navigation */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.2 }}
                className="glass-panel absolute left-5 right-5 top-24 z-50 flex flex-col gap-2 rounded-3xl p-4 lg:hidden"
              >
                {navigation.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="rounded-xl px-4 py-3 text-sm font-medium text-white/80 transition hover:bg-[#00ff41]/10 hover:text-[#00ff41]"
                  >
                    {item.label}
                  </a>
                ))}

                <a
                  href="#contact"
                  onClick={() => setIsMenuOpen(false)}
                  className="mt-1 rounded-xl border border-[#00ff41]/40 bg-[#00ff41]/10 px-4 py-3 text-center text-sm font-bold text-[#00ff41]"
                >
                  Contact Us
                </a>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Hero content */}
          <div className="grid flex-1 items-center gap-14 py-20 lg:grid-cols-2 lg:gap-12">
            {/* LEFT: HEADLINE */}

            <div className="relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="glass-chip mb-8 inline-flex items-center gap-3 rounded-full px-4 py-2"
              >
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#00ff41] shadow-[0_0_12px_#00ff41]" />
                <span className="text-[10px] font-bold tracking-[0.2em] text-[#9affad] sm:text-xs">
                  ENGINEERING THE NEXT GENERATION
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="max-w-3xl text-5xl font-bold leading-[1.08] tracking-tight sm:text-6xl xl:text-7xl"
              >
                We build the
                <br />
                <ShinyText className="mt-2 inline-block text-5xl font-bold sm:text-6xl xl:text-7xl">
                  Intelligence
                </ShinyText>
                <br />
                behind your
                <br />
                next big idea.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.25 }}
                className="mt-8 max-w-xl text-base leading-8 text-white/55 sm:text-lg"
              >
                From intelligent software to AI-powered business systems,
                we turn complex ideas into powerful digital experiences.
                Build smarter. Operate better. Grow with confidence.
              </motion.p>

              {/* CTA buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="mt-10 flex flex-wrap gap-4"
              >
                <a
                  href="#nodes"
                  className="group inline-flex items-center gap-3 rounded-full border border-[#00ff41]/50 bg-[#00ff41] px-7 py-4 text-sm font-bold text-black shadow-[0_0_30px_rgba(0,255,65,0.2)] transition duration-300 hover:-translate-y-1 hover:bg-[#9affad] hover:shadow-[0_0_40px_rgba(0,255,65,0.35)]"
                >
                  Explore Our Technology
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </a>

                <a
                  href="#architecture"
                  className="glass-button inline-flex items-center gap-2 rounded-full px-7 py-4 text-sm font-semibold text-white hover:text-[#00ff41]"
                >
                  Discover Our Vision
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </motion.div>

              {/* Technical indicators */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="mt-14 flex flex-wrap gap-x-7 gap-y-4"
              >
                {[
                  "AI-POWERED",
                  "MODULAR SYSTEMS",
                  "HUMAN CONTROL",
                ].map((item) => (
                  <span
                    key={item}
                    className="flex items-center gap-2 text-[10px] font-semibold tracking-widest text-white/50"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#00ff41]" />
                    {item}
                  </span>
                ))}
              </motion.div>
            </div>

            {/* RIGHT: OPERATIONS DASHBOARD */}

            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: 30 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.25 }}
              className="relative mx-auto w-full max-w-[540px]"
            >
              <div className="absolute inset-10 rounded-full bg-[#00ff41]/15 blur-[100px]" />

              {/* Main glass dashboard */}
              <div className="glass-panel relative rounded-[2rem] p-5 sm:p-7">
                {/* Dashboard header */}
                <div className="flex items-center justify-between border-b border-white/10 pb-5">
                  <div>
                    <p className="text-[10px] font-bold tracking-[0.25em] text-[#00ff41]">
                      SESANAAG SYSTEMS
                    </p>
                    <h2 className="mt-2 text-lg font-semibold text-white">
                      Operations Center
                    </h2>
                  </div>

                  <div className="glass-chip flex items-center gap-2 rounded-full px-3 py-1.5">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#00ff41]" />
                    <span className="text-[9px] font-bold tracking-wider text-[#00ff41]">
                      SYSTEM ACTIVE
                    </span>
                  </div>
                </div>

                {/* Animated core */}
                <div className="glass-card relative my-8 flex h-52 items-center justify-center rounded-2xl">
                  <div className="absolute h-40 w-40 rounded-full border border-[#00ff41]/20" />
                  <div className="absolute h-32 w-32 rounded-full border border-[#00ff41]/30" />
                  <div className="absolute h-24 w-24 rounded-full border border-[#00ff41]/40" />

                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 30,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute h-44 w-44 rounded-full border border-dashed border-[#00ff41]/30"
                  />

                  <motion.div
                    animate={{
                      scale: [1, 1.12, 1],
                      opacity: [0.8, 1, 0.8],
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-[#00ff41]/60 bg-[#00ff41]/10 shadow-[0_0_45px_rgba(0,255,65,0.25)]"
                  >
                    <Cpu className="h-10 w-10 text-[#00ff41]" />
                  </motion.div>

                  <span className="absolute left-7 top-8 font-mono text-[9px] text-[#00ff41]/60">
                    CORE_001
                  </span>
                  <span className="absolute bottom-8 right-7 font-mono text-[9px] text-[#00ff41]/60">
                    AI_ENGINE
                  </span>
                </div>

                {/* Four system nodes */}
                <div className="grid grid-cols-2 gap-3">
                  {[
                    {
                      icon: Radar,
                      name: "OUTBOUND",
                      detail: "Client acquisition",
                    },
                    {
                      icon: FileText,
                      name: "INTAKE",
                      detail: "Project intelligence",
                    },
                    {
                      icon: Wallet,
                      name: "TRANSFERS",
                      detail: "Financial systems",
                    },
                    {
                      icon: ShieldCheck,
                      name: "QUALITY",
                      detail: "Technical assurance",
                    },
                  ].map((node, index) => {
                    const Icon = node.icon;

                    return (
                      <motion.div
                        key={node.name}
                        animate={{ y: [0, -3, 0] }}
                        transition={{
                          duration: 4,
                          delay: index * 0.4,
                          repeat: Infinity,
                        }}
                        className="glass-card rounded-xl p-4"
                      >
                        <div className="flex items-center justify-between">
                          <Icon className="h-5 w-5 text-[#00ff41]" />
                          <span className="h-1.5 w-1.5 rounded-full bg-[#00ff41]" />
                        </div>
                        <p className="mt-4 text-[10px] font-bold tracking-wider text-white">
                          {node.name}
                        </p>
                        <p className="mt-1 text-[10px] text-white/50">
                          {node.detail}
                        </p>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Dashboard footer */}
                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="text-[9px] tracking-widest text-white/40">
                    ONE FOUNDATION. MULTIPLE CAPABILITIES.
                  </span>
                  <span className="font-mono text-[10px] text-[#00ff41]">
                    V1.0
                  </span>
                </div>
              </div>

              {/* Floating status card */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="glass-panel absolute -left-5 top-1/3 hidden rounded-2xl p-4 sm:block"
              >
                <div className="flex items-center gap-2">
                  <Activity className="h-4 w-4 text-[#00ff41]" />
                  <span className="text-[9px] font-bold tracking-wider text-white/70">
                    AUTOMATION
                  </span>
                </div>
                <p className="mt-2 text-lg font-bold text-[#00ff41]">
                  ACTIVE
                </p>
              </motion.div>
            </motion.div>
          </div>

          {/* Bottom hero strip */}
          <div className="flex items-center justify-between border-t border-white/10 py-5">
            <span className="text-[9px] tracking-[0.25em] text-white/40">
              SESANAAG TECH SOLUTION
            </span>
            <a
              href="#architecture"
              className="text-[10px] tracking-widest text-white/50 transition hover:text-[#00ff41]"
            >
              SCROLL TO EXPLORE ↓
            </a>
          </div>
        </div>
      </section>

      {/* ================= ARCHITECTURE ================= */}

      <section
        id="architecture"
        className="relative overflow-hidden border-t border-[#00ff41]/10 bg-[#050a07] px-5 py-24 text-white sm:px-8"
      >
        <div className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full bg-[#00ff41]/[0.06] blur-[110px]" />

        <div className="relative mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">
          <div>
            <span className="text-xs font-semibold tracking-[0.25em] text-[#00ff41]">
              THE PHILOSOPHY
            </span>

            <h2 className="mt-5 text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
              The foundation
              <br />
              behind your{" "}
              <span className="text-[#00ff41]">ambition.</span>
            </h2>

            <p className="mt-6 max-w-lg text-sm leading-8 text-white/55 sm:text-base">
              Inspired by Ananta Śeṣa, the infinite supporting foundation.
              Ananta Sesa is designed to carry the operational weight of a
              software business, allowing developers to concentrate on
              creativity, engineering and growth.
            </p>

            <a
              href="#nodes"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#00ff41] transition hover:gap-4"
            >
              Explore the system
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {principles.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-card rounded-2xl p-5"
                >
                  <Icon className="h-7 w-7 text-[#00ff41] transition-transform group-hover:scale-110" />
                  <h3 className="mt-5 text-sm font-bold tracking-wider">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-white/50">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= FOUR NODES ================= */}

      <section
        id="nodes"
        className="relative bg-[#030604] px-5 py-24 text-white sm:px-8"
      >
        <div className="pointer-events-none absolute left-1/3 top-20 h-80 w-80 rounded-full bg-[#00ff41]/[0.045] blur-[120px]" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-semibold tracking-[0.25em] text-[#00ff41]">
                THE NODE ARCHITECTURE
              </span>
              <h2 className="mt-4 text-4xl font-medium tracking-tight sm:text-5xl">
                Four engines.
                <br />
                <span className="text-white/40">
                  One intelligent core.
                </span>
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-white/50">
              Specialized operational nodes designed to work together,
              reducing the administrative burden of running a software
              business.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {nodes.map((node, index) => {
              const Icon = node.icon;

              return (
                <motion.article
                  key={node.number}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass-card group relative rounded-2xl p-6"
                >
                  <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-[#00ff41]/5 blur-3xl transition group-hover:bg-[#00ff41]/20" />

                  <div className="relative flex items-center justify-between">
                    <span className="font-mono text-xs text-[#00ff41]">
                      NODE_{node.number}
                    </span>
                    <Icon className="h-6 w-6 text-white/55 transition group-hover:text-[#00ff41]" />
                  </div>

                  <h3 className="relative mt-9 text-sm font-bold tracking-wide">
                    {node.name}
                  </h3>

                  <p className="relative mt-2 text-xs font-medium text-[#00ff41]">
                    {node.subtitle}
                  </p>

                  <p className="relative mt-5 min-h-[90px] text-xs leading-6 text-white/50">
                    {node.description}
                  </p>

                  <div className="relative mt-5 border-t border-white/10 pt-4">
                    <span className="text-[9px] font-semibold tracking-[0.2em] text-white/40">
                      {node.status}
                    </span>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= ROADMAP ================= */}

      <section
        id="roadmap"
        className="relative overflow-hidden border-t border-white/5 bg-[#060b07] px-5 py-24 text-white sm:px-8"
      >
        <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#00ff41]/[0.05] blur-[120px]" />

        <div className="relative mx-auto max-w-7xl">
          <span className="text-xs font-semibold tracking-[0.25em] text-[#00ff41]">
            THE EVOLUTION
          </span>

          <h2 className="mt-4 text-4xl font-medium tracking-tight sm:text-5xl">
            Built to grow.
            <br />
            <span className="text-white/40">Designed for scale.</span>
          </h2>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {roadmap.map((phase, index) => (
              <motion.div
                key={phase.phase}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
                className={`glass-card rounded-2xl p-7 ${
                  phase.current
                    ? "border-[#00ff41]/40"
                    : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-widest text-[#00ff41]">
                    {phase.phase}
                  </span>

                  {phase.current && (
                    <span className="glass-chip rounded-full px-3 py-1 text-[9px] font-bold text-[#00ff41]">
                      CURRENT
                    </span>
                  )}
                </div>

                <h3 className="mt-8 text-2xl font-semibold">
                  {phase.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-white/50">
                  {phase.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CONTACT / FOOTER ================= */}

      <footer
        id="contact"
        className="border-t border-[#00ff41]/10 bg-[#030604] px-5 py-12 text-white sm:px-8"
      >
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <Image
              src="/assets/logo.svg"
              alt="Sesanaag Tech Solution logo"
              width={44}
              height={44}
              className="h-10 w-10 object-contain"
            />

            <div>
              <p className="text-lg font-extrabold tracking-wide">
                SESANAAG
              </p>
              <p className="text-[9px] font-bold tracking-[0.3em] text-[#00ff41]">
                TECH SOLUTION
              </p>
              <p className="mt-2 text-xs text-white/40">
                The foundation behind independent innovation.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href="#architecture"
              className="text-sm text-white/55 transition hover:text-[#00ff41]"
            >
              Architecture
            </a>
            <a
              href="#nodes"
              className="text-sm text-white/55 transition hover:text-[#00ff41]"
            >
              Solutions
            </a>
            <a
              href="#home"
              className="flex items-center gap-2 text-sm text-white/60 transition hover:text-[#00ff41]"
            >
              Back to top
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6">
          <p className="text-xs text-white/35">
            © {new Date().getFullYear()} Sesanaag Tech Solution. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
