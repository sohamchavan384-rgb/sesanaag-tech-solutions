
"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  Radar,
  Wallet,
  Activity,
  Cpu,
  LockKeyhole,
  Network,
  Code2,
  Bot,
  Workflow,
  MessageSquare,
  Send,
  GraduationCap,
  BriefcaseBusiness,
  CheckCircle2,
  Sparkles,
  LayoutDashboard,
  PenTool,
  Target,
  ClipboardList,
  GitBranch,
  type LucideIcon,
} from "lucide-react";

import ShinyText from "@/components/ui/ShinyText";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Ecosystem", href: "#nodes" },
  { label: "Specialists", href: "#specialists" },
  { label: "Academy", href: "#academy" },
];

const nodes = [
  {
    number: "01",
    name: "ANANTA OUTBOUND & INTAKE",
    subtitle: "Internal Operations Pipeline",
    description:
      "Our internal AI-assisted pipeline for lead discovery, diagnostic audits, structured client intake and milestone management.",
    icon: Radar,
    status: "INTERNAL ECOSYSTEM",
  },
  {
    number: "02",
    name: "SHEYS TRANSFERS",
    subtitle: "Standalone Fintech Application",
    description:
      "A separate AI-powered accounting and compliance app for income logging, invoice generation and tax-related workflows.",
    icon: Wallet,
    status: "INDEPENDENT PRODUCT",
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

/* =========================================================
   SVG ENGINE
   Large central mechanical gear with four connected
   operational gears, decorative green gears and terminal.
========================================================= */


function GearEngine({ reducedMotion }: { reducedMotion: boolean }) {
  const terminalLines = [
    ["OUTBOUND", "OPERATIONAL"],
    ["INTAKE", "CONNECTED"],
    ["TRANSFERS", "SYNCHRONIZED"],
    ["QUALITY", "VERIFIED"],
  ];

  const labels = [
    { number: "00", name: "AI ENGINE", position: "left-[48%] top-[-9%]" },
    { number: "01", name: "OUTBOUND", position: "left-[12%] top-[3%]" },
    { number: "02", name: "INTAKE", position: "right-[7%] top-[3%]" },
    { number: "03", name: "TRANSFERS", position: "left-[12%] top-[50%]" },
    { number: "04", name: "QUALITY", position: "right-[7%] top-[50%]" },
  ];

  const gears = [
  "left-[9%] top-[13%] h-5 w-5 sm:h-12 sm:w-12",
  "right-[10%] top-[13%] h-4 w-4 sm:h-10 sm:w-10",
  "left-[3%] top-[48%] h-4 w-4 sm:h-9 sm:w-9",
  "right-[3%] top-[48%] h-4 w-4 sm:h-9 sm:w-9",
  "left-[30%] top-[72%] h-4 w-4 sm:h-10 sm:w-10",
  "right-[30%] top-[72%] h-3 w-3 sm:h-8 sm:w-8",
  ];

  return (
    <div className="relative mx-auto w-full max-w-[900px]">
      {/* Green ambient glow */}
      <div className="pointer-events-none absolute inset-[8%] rounded-full bg-[#00ff41]/[0.10] blur-[110px]" />

      {/* COBRA VISUAL */}
      <div className="relative isolate aspect-square w-full overflow-visible rounded-[2rem]">

        {/* Local COBRA video — full opacity */}
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className="absolute inset-0 z-0 h-full w-full object-cover"
          src="/images/cobra-video.mp4"
        />

        {/* Subtle dark edge treatment, not applied to the video element */}
        <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,transparent_48%,rgba(2,8,4,0.38)_100%)]" />

        {/* COBRA transparent artwork */}
        <div className="pointer-events-none absolute inset-[12%] z-[3]">
          <Image
            src="/images/cobra-transparent.png"
            alt=""
            fill
            sizes="(max-width: 790px) 75vw, 600px"
            className="object-contain opacity-[0.20]"
          />
        </div>

        
        {/* Green decorative gears only — no metallic gears */}
        {gears.map((position, index) => (
          <motion.div
            key={position}
            className={`pointer-events-none absolute z-[5] ${position}`}
            animate={reducedMotion ? {} : { rotate: index % 2 === 0 ? 360 : -360 }}
            transition={{
              duration: 18 + index * 2,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <svg viewBox="0 0 100 100" className="h-full w-full">
              <g
                fill="#06180b"
                stroke="#00ff41"
                strokeWidth="3"
                strokeLinejoin="round"
              >
                <path d="M42 5H58L62 18L72 22L84 16L94 28L88 40L92 50L88 60L94 72L84 84L72 78L62 82L58 95H42L38 82L28 78L16 84L6 72L12 60L8 50L12 40L6 28L16 16L28 22L38 18Z" />
                <circle cx="50" cy="50" r="24" fill="#06180b" />
                <circle cx="50" cy="50" r="12" fill="#00ff41" fillOpacity="0.18" />
                <circle cx="50" cy="50" r="4" fill="#9affad" stroke="none" />
              </g>
            </svg>
          </motion.div>
        ))}

        {/* Independent system labels */}
        {labels.map((label, index) => (
          <motion.div
            key={label.number}
            initial={reducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reducedMotion ? 0 : 0.4 + index * 0.18 }}
           className={`absolute z-10 ${label.position} rounded-md border border-[#00ff41]/35 bg-[#020704]/90 px-1.5 py-1 shadow-[0_0_10px_rgba(0,255,65,0.08)] backdrop-blur-md sm:rounded-xl sm:px-4 sm:py-3`}
          >
            <div className="font-mono text-[5px] font-semibold tracking-wider text-[#00ff41]/70 sm:text-[9px] sm:tracking-[0.2em]">
            </div>
            <div className="mt-0.5 whitespace-nowrap font-mono text-[6px] font-extrabold tracking-[0.04em] text-white sm:mt-1 sm:text-xs sm:tracking-[0.12em]">
              {label.name}
            </div>
            <div className="mt-0.5 flex items-center gap-1 sm:mt-1 sm:gap-1.5">
              <span className="h-1 w-1 rounded-full bg-[#00ff41] shadow-[0_0_5px_#00ff41] sm:h-1.5 sm:w-1.5" />
              <span className="font-mono text-[5px] tracking-wider text-[#9affad]/70 sm:text-[7px] sm:tracking-widest">
                ACTIVE
              </span>
            </div>
          </motion.div>
        ))}

        {/* Green pipeline paths */}
        <svg
          viewBox="0 0 1000 1000"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 z-[6] h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <filter id="cobra-pipeline-glow">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <g
            fill="none"
            stroke="#00ff41"
            strokeWidth="2"
            strokeOpacity="0.0"
            strokeLinecap="round"
            filter="url(#cobra-pipeline-glow)"
          >
            <path d="M170 350 C170 570 300 690 500 785" />
            <path d="M830 350 C830 570 700 690 500 785" />
            <path d="M170 620 C220 710 340 755 500 785" />
            <path d="M830 620 C780 710 660 755 500 785" />
          </g>

          {!reducedMotion && (
            <g
              fill="none"
              stroke="#b5ffc1"
              strokeWidth="0.2"
              strokeDasharray="12 30"
              strokeLinecap="round"
              filter="url(#cobra-pipeline-glow)"
            >
              <motion.path
                d="M170 350 C170 570 300 690 500 785"
                animate={{ strokeDashoffset: [0, -168] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
              />
              <motion.path
                d="M830 350 C830 570 700 690 500 785"
                animate={{ strokeDashoffset: [0, -168] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "linear" }}
              />
              <motion.path
                d="M170 620 C220 710 340 755 500 785"
                animate={{ strokeDashoffset: [0, -168] }}
                transition={{ duration: 2.3, repeat: Infinity, ease: "linear" }}
              />
              <motion.path
                d="M830 620 C780 710 660 755 500 785"
                animate={{ strokeDashoffset: [0, -168] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: "linear" }}
              />
            </g>
          )}
        </svg>

        {/* OPERATIONS TERMINAL */}
      <div className="absolute bottom-[-23.5%] left-1/2 z-20 w-[72%] -translate-x-1/2 overflow-hidden rounded-xl border border-[#00ff41]/45 bg-[#020704]/95 shadow-[0_0_45px_rgba(0,255,65,0.16)] backdrop-blur-xl sm:bottom-[-17.2%] sm:left-[calc(50%-1in)] sm:w-[88%] sm:-translate-x-1/3">

          {/* Terminal title bar */}
          <div className="flex items-center justify-between border-b border-[#00ff41]/20 px-3 py-2 sm:px-5 sm:py-3">
            <div className="min-w-0">
              <p className="truncate font-mono text-[8px] font-bold tracking-[0.12em] text-[#baffc5] sm:text-[10px] sm:tracking-[0.16em]">
                SESANAAG SYSTEMS // OPERATIONS CENTER
              </p>
              <p className="mt-1 font-mono text-[7px] tracking-[0.2em] text-[#00ff41]/55 sm:text-[8px]">
                COBRA CONTROL INTERFACE
              </p>
            </div>

            <div className="ml-2 flex shrink-0 items-center gap-1.5">
              {["#ff4545", "#ffd34e", "#00ff41"].map((color, index) => (
                <motion.span
                  key={color}
                  className="h-2 w-2 rounded-full sm:h-2.5 sm:w-2.5"
                  style={{ backgroundColor: color }}
                  animate={
                    reducedMotion
                      ? { opacity: 1 }
                      : { opacity: [0.25, 1, 0.25] }
                  }
                  transition={{
                    duration: 1.1,
                    delay: index * 0.35,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              ))}
            </div>
          </div>

          <div className="px-3 py-3 sm:px-5 sm:py-4">
            {/* Main system status */}
            <div className="grid grid-cols-3 gap-2 border-b border-[#00ff41]/15 pb-3">
              {[
                ["SYSTEM STATUS", "ONLINE"],
                ["COBRA CORE", "ACTIVE"],
                ["NETWORK", "STABLE"],
              ].map(([name, status], index) => (
                <motion.div
                  key={name}
                  initial={reducedMotion ? false : { opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: reducedMotion ? 0 : 0.3 + index * 0.2 }}
                >
                  <p className="font-mono text-[6px] tracking-wider text-white/40 sm:text-[8px]">
                    {name}
                  </p>
                  <p className="mt-1 font-mono text-[8px] font-bold tracking-wider text-[#00ff41] sm:text-[10px]">
                    {status}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Operational module rows */}
            <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2">
              {terminalLines.map(([name, status], index) => (
                <motion.div
                  key={name}
                  initial={reducedMotion ? false : { opacity: 0, x: -5 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: reducedMotion ? 0 : 0.8 + index * 0.35,
                    duration: 0.35,
                  }}
                  className="flex min-w-0 items-center justify-between gap-2"
                >
                  <span className="truncate font-mono text-[7px] tracking-wider text-white/55 sm:text-[9px]">
                    {name}
                  </span>
                  <span className="shrink-0 font-mono text-[7px] font-bold text-[#00ff41] sm:text-[9px]">
                    {status}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Terminal prompt and cursor */}
            <div className="mt-3 flex items-center gap-2 border-t border-[#00ff41]/15 pt-2">
              <span className="font-mono text-[8px] text-[#00ff41] sm:text-[9px]">
                ›
              </span>
              <motion.span
                initial={reducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: reducedMotion ? 0 : 1.8 }}
                className="font-mono text-[7px] tracking-wide text-[#baffc5]/75 sm:text-[9px]"
              >
                Initializing pipelines
              </motion.span>
              {!reducedMotion && (
                <motion.span
                  className="h-3 w-1.5 bg-[#00ff41]"
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.75, repeat: Infinity }}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSpecialistFilter, setActiveSpecialistFilter] = useState("All");
  const [projectFormStatus, setProjectFormStatus] = useState("");
  const [networkFormStatus, setNetworkFormStatus] = useState("");

  const prefersReducedMotion = useReducedMotion();
  const reducedMotion = Boolean(prefersReducedMotion);

  const handleProjectSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setProjectFormStatus(
      "This is a frontend preview. Project inquiry submission will be connected when the backend is ready."
    );
  };

  const handleNetworkSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNetworkFormStatus(
      "This is a frontend preview. Network applications will be connected when the backend is ready."
    );
  };

  const specialistFilters = [
    "All",
    "Full-Stack Web",
    "AI & Automation",
    "Social & Content",
  ];

  const specialists: {
    title: string;
    category: string;
    description: string;
    skills: string[];
    icon: LucideIcon;
  }[] = [
    {
      title: "Full-Stack Developer",
      category: "Full-Stack Web",
      description:
        "Builds complete web applications, connecting polished interfaces with reliable backend systems.",
      skills: ["Next.js", "React", "APIs", "Database"],
      icon: Code2,
    },
    {
      title: "Frontend & UI Specialist",
      category: "Full-Stack Web",
      description:
        "Creates responsive, accessible and refined experiences for websites and applications.",
      skills: ["UI Development", "Responsive Design", "React"],
      icon: LayoutDashboard,
    },
    {
      title: "AI Automation Builder",
      category: "AI & Automation",
      description:
        "Designs practical AI-powered workflows that reduce repetitive work and improve operations.",
      skills: ["AI Workflows", "Automation", "Integrations"],
      icon: Bot,
    },
    {
      title: "Workflow Integrator",
      category: "AI & Automation",
      description:
        "Connects tools, APIs and business processes into structured systems.",
      skills: ["APIs", "Process Design", "System Integration"],
      icon: Workflow,
    },
    {
      title: "Content Strategist",
      category: "Social & Content",
      description:
        "Turns business knowledge and raw ideas into clear messaging and consistent content.",
      skills: ["Research", "Content Planning", "Brand Voice"],
      icon: PenTool,
    },
    {
      title: "Social Media Creator",
      category: "Social & Content",
      description:
        "Develops platform-ready creative content around the client's audience and brand.",
      skills: ["Social Content", "Creative Direction", "Editing"],
      icon: MessageSquare,
    },
  ];

  const visibleSpecialists =
    activeSpecialistFilter === "All"
      ? specialists
      : specialists.filter(
          (specialist) => specialist.category === activeSpecialistFilter
        );

  return (
    <div className="min-h-screen overflow-hidden bg-[#030604] text-white">
      {/* ================= HERO ================= */}
      <section
        id="home"
        className="relative flex min-h-screen flex-col overflow-hidden bg-[#030604] lg:min-h-[1180px]"
      >
        <div className="pointer-events-none absolute inset-0">
          <Image
            src="/images/hero-bg.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-55"
          />
        </div>

        {/* COBRA video is rendered inside GearEngine at full opacity. */}

        <div className="hero-video-overlay pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,#030604_0%,rgba(3,6,4,0.96)_25%,rgba(3,6,4,0.68)_60%,rgba(3,6,4,0.52)_100%)]" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#030604]/80 via-transparent to-[#030604]" />
        <div className="matrix-grid pointer-events-none absolute inset-0 opacity-[0.12]" />

        <div className="pointer-events-none absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-[#00ff41]/10 blur-[150px]" />
        <div className="pointer-events-none absolute -left-40 bottom-0 h-[400px] w-[400px] rounded-full bg-emerald-500/10 blur-[140px]" />

        <div className="relative z-20 mx-auto flex w-full max-w-[1500px] flex-1 flex-col px-5 sm:px-8 lg:px-12">
          {/* HEADER */}
          <header className="relative z-50 mt-5 flex items-center justify-between gap-3 px-1 py-3">
            <div className="flex min-w-0 items-center gap-3 sm:gap-4">
              <button
                type="button"
                aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
                aria-expanded={isMenuOpen}
                onClick={() => setIsMenuOpen((open) => !open)}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-[#030604]/45 text-white backdrop-blur-xl transition duration-300 hover:border-[#00ff41]/40 hover:bg-[#00ff41]/10 hover:text-[#00ff41] sm:h-11 sm:w-11"
              >
                {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>

              <a
                href="#home"
                className="flex min-w-0 items-center gap-2.5 sm:gap-3"
                aria-label="Sesanaag Tech Solutions home"
              >
                <Image
                  src="/assets/logo.svg"
                  alt="Sesanaag Tech Solutions logo"
                  width={64}
                  height={64}
                  priority
                  className="h-12 w-12 shrink-0 object-contain sm:h-14 sm:w-14"
                />
                <div className="flex min-w-0 flex-col">
                  <span className="whitespace-nowrap text-base font-extrabold tracking-wide text-white sm:text-xl">
                    SESANAAG
                  </span>
                  <span className="whitespace-nowrap text-[8px] font-bold tracking-[0.25em] text-[#00ff41] sm:text-[10px] sm:tracking-[0.3em]">
                    TECH SOLUTIONS
                  </span>
                </div>
              </a>
            </div>

            <div className="flex shrink-0 items-center gap-2 sm:gap-4">
  {/* Theme toggle stays at the top-right on mobile and desktop */}
  <ThemeToggle />

  {/* MOBILE HERO ACTIONS */}
<div className="mt-40 flex w-full flex-col gap-4 pb-16 sm:mt-12 sm:hidden">

  <a
    href="#project-inquiry"
    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#00ff41] px-6 py-4 text-sm font-bold text-black"
  >
    Book an Appointment
    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
  </a>

  <a
    href="#architecture"
    className="flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-4 text-sm font-semibold text-white/75 backdrop-blur-xl transition hover:border-[#00ff41]/40 hover:text-[#9affad]"
  >
    About Us
    <ArrowUpRight className="h-4 w-4" />
  </a>

</div>

  {/* Desktop appointment button */}
  <a
    href="#project-inquiry"
    className="group hidden items-center gap-2 rounded-full border border-[#00ff41]/30 bg-white/[0.055] px-5 py-3 text-xs font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl transition duration-300 hover:border-[#00ff41]/70 hover:bg-[#00ff41]/10 hover:text-[#9affad] sm:inline-flex"
  >
    <span className="whitespace-nowrap">Book an Appointment</span>
    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
  </a>

  {/* Desktop About Us link */}
  <a
    href="#architecture"
    className="hidden whitespace-nowrap text-xs font-medium text-white/55 transition-colors hover:text-white sm:block"
  >
    About Us
  </a>
</div>
          </header>

          {/* NAVIGATION DRAWER */}
          <AnimatePresence>
            {isMenuOpen && (
              <>
                <motion.button
                  type="button"
                  aria-label="Close navigation"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setIsMenuOpen(false)}
                  className="fixed inset-0 z-40 cursor-default bg-black/60 backdrop-blur-sm"
                />

                <motion.aside
                  initial={{ opacity: 0, x: -25 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -25 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="absolute left-0 top-[88px] z-50 w-full max-w-[340px] overflow-hidden rounded-3xl border border-white/10 bg-[#070d09]/95 p-5 shadow-[0_25px_90px_rgba(0,0,0,0.65)] backdrop-blur-2xl sm:top-[100px]"
                >
                  <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
                    <div>
                      <p className="text-[9px] font-bold tracking-[0.25em] text-[#00ff41]">
                        NAVIGATION
                      </p>
                      <p className="mt-1 text-sm font-semibold text-white">
                        Explore Sesanaag
                      </p>
                    </div>
                    <span className="font-mono text-[10px] text-white/30">
                      MENU_01
                    </span>
                  </div>

                  <nav className="flex flex-col gap-1">
                    {navigation.map((item, index) => (
                      <motion.a
                        key={item.label}
                        href={item.href}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.045 }}
                        onClick={() => setIsMenuOpen(false)}
                        className="group flex items-center justify-between rounded-xl px-4 py-3.5 text-sm text-white/65 transition hover:bg-[#00ff41]/[0.07] hover:text-[#9affad]"
                      >
                        {item.label}
                        <ArrowUpRight className="h-4 w-4 text-white/25 transition group-hover:text-[#00ff41]" />
                      </motion.a>
                    ))}
                  </nav>

                  <div className="mt-5 border-t border-white/10 pt-5">
                    <a
                      href="#project-inquiry"
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-center justify-between rounded-xl border border-[#00ff41]/30 bg-[#00ff41]/[0.08] px-4 py-3.5 text-sm font-semibold text-[#9affad] transition hover:bg-[#00ff41]/15"
                    >
                      Start a Project
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </motion.aside>
              </>
            )}
          </AnimatePresence>

          {/* HERO CONTENT */}
          <div className="grid flex-1 items-center gap-8 py-10 sm:py-14 lg:grid-cols-[0.72fr_1.28fr] lg:gap-2 lg:py-12">
            {/* LEFT: HEADLINE */}
            <div className="relative z-10 max-w-[600px]">
              <motion.p
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="mb-6 font-mono text-[9px] font-semibold tracking-[0.19em] text-[#9affad] sm:text-[10px] sm:tracking-[0.22em]"
              >
                <span className="mr-2 text-[#00ff41]">/&gt;_</span>
                INTELLIGENCE MEETS EXECUTION
              </motion.p>

              <motion.h1
                initial={reducedMotion ? false : { opacity: 0, y: 24 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8, delay: 0.1 }}
  className="max-w-[550px] text-[clamp(2.8rem,5.4vw,5.5rem)] font-extrabold leading-[1.10] tracking-[-0.085em]"
>
  <span className="block whitespace-nowrap pt-5 text-[clamp(1.8rem,3.5vw,3.5rem)] leading-tight tracking-[-0.055em]">
    Ideas powered by
  </span>

  <ShinyText className="mt-1 inline-block text-[clamp(3rem,6vw,6rem)] font-extrabold leading-[1.05] tracking-[-0.055em]">
    Intelligence.
  </ShinyText>
</motion.h1>

              <motion.p
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.25 }}
                className="mt-6 max-w-[460px] text-sm leading-7 text-white/60 sm:text-[15px] sm:leading-8"
              >
                We bring people and intelligent technology together to build
                digital platforms, streamline operations and make business
                simpler.
              </motion.p>

              <motion.p
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 1 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="mt-7 font-mono text-[10px] font-medium tracking-wide text-[#00ff41] sm:text-xs"
              >
                #ai-powered&nbsp;&nbsp; #chatbot&nbsp;&nbsp; #automations
              </motion.p>
            </div>

           {/* RIGHT: ENGINE */}
<motion.div
  initial={reducedMotion ? false : { opacity: 0, scale: 0.96, x: 20 }}
  animate={{ opacity: 1, scale: 1, x: 0 }}
  transition={{ duration: 0.9, delay: 0.15 }}
  className="relative mx-auto w-full min-w-0 max-w-[900px] lg:-mr-8"
>
  <GearEngine reducedMotion={reducedMotion} />
</motion.div>

{/* MOBILE ACTIONS: BELOW THE TERMINAL */}
<div className="mt-12 flex w-full flex-col gap-4 pb-8 sm:hidden">
  <a
    href="#project-inquiry"
    className="group flex w-full items-center justify-center gap-3 rounded-full border border-[#00ff41]/40 bg-[#00ff41]/10 px-6 py-4 text-sm font-bold text-[#9affad] shadow-[0_0_30px_rgba(0,255,65,0.08)] backdrop-blur-xl transition hover:bg-[#00ff41]/20"
  >
    Book an Appointment
    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
  </a>

  <a
    href="#architecture"
    className="flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-4 text-sm font-semibold text-white/75 backdrop-blur-xl transition hover:border-[#00ff41]/40 hover:text-[#9affad]"
  >
    About Us
    <ArrowUpRight className="h-4 w-4" />
  </a>
</div>

          {/* BOTTOM HERO STRIP */}
          <div className="flex items-center justify-between border-t border-white/10 py-5">
            <span className="text-[9px] tracking-[0.25em] text-white/35">
              SESANAAG TECH SOLUTIONS
            </span>
            <a
              href="#services"
              className="text-[9px] tracking-widest text-white/45 transition hover:text-[#00ff41]"
            >
              SCROLL TO EXPLORE ↓
            </a>
          </div>
        </div>
        </div>
      </section>

      {/* ================= CLIENT SERVICES ================= */}
      <section
        id="services"
        className="relative border-t border-[#00ff41]/10 bg-[#050a07] px-5 py-24 text-white sm:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-3xl">
            <span className="text-xs font-semibold tracking-[0.25em] text-[#00ff41]">
              WHAT WE BUILD / CLIENT SERVICES
            </span>

            <h2 className="mt-5 text-2xl font-medium leading-tight tracking-tight sm:text-5xl">
              Practical services.
              <br />
              <span className="text-white/40">Built for business.</span>
            </h2>

            <p className="mt-6 max-w-2xl text-sm leading-8 text-white/55">
              Our immediate focus is helping businesses establish stronger
              digital foundations and build consistent ways to reach their
              audience.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            {[
              {
                icon: Code2,
                number: "01",
                title: "Web & AI Business Infrastructure",
                desc: "Custom digital infrastructure that helps businesses operate, serve customers and scale without bloated monthly SaaS subscriptions.",
                features: [
                  "Custom Next.js websites",
                  "Booking portals and inquiry systems",
                  "Internal dashboards and business tools",
                  "AI-assisted workflows and integrations",
                  "Ownership-focused architecture",
                ],
              },
              {
                icon: Sparkles,
                number: "02",
                title: "AI-Powered Content & Outreach Studio",
                desc: "Human-led niche discovery paired with AI content workflows to turn raw ideas into a consistent social presence and meaningful inbound opportunities.",
                features: [
                  "Niche and audience discovery",
                  "AI-assisted content workflows",
                  "Social media content planning",
                  "Brand messaging and content systems",
                  "Outreach workflows",
                ],
              },
            ].map((service) => {
              const Icon = service.icon;

              return (
                <motion.article
                  key={service.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="glass-card rounded-3xl p-7 sm:p-9"
                >
                  <div className="flex items-center justify-between">
                    <div className="rounded-xl border border-[#00ff41]/20 bg-[#00ff41]/10 p-3 text-[#00ff41]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="font-mono text-xs text-white/30">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-7 text-lg font-semibold text-white">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-white/50">
                    {service.desc}
                  </p>

                  <ul className="mt-7 space-y-3 border-t border-white/10 pt-6">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-xs text-white/65"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00ff41]" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#project-inquiry"
                    className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#00ff41] hover:gap-3"
                  >
                    Discuss this service <ArrowRight className="h-4 w-4" />
                  </a>
                </motion.article>
              );
            })}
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
              behind your <span className="text-[#00ff41]">ambition.</span>
            </h2>

            <p className="mt-6 max-w-lg text-sm leading-8 text-white/55 sm:text-base">
              We believe strong ideas need a dependable foundation. Our
              approach combines thoughtful architecture, practical technology
              and coordinated people so businesses can focus on creativity,
              service and growth.
            </p>

            <a
              href="#specialists"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#00ff41] transition hover:gap-4"
            >
              Explore our specialists <ArrowRight className="h-4 w-4" />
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
                  <Icon className="h-7 w-7 text-[#00ff41]" />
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
                OUR ECOSYSTEM / PRODUCTS
              </span>

              <h2 className="mt-4 text-4xl font-medium tracking-tight sm:text-5xl">
                Products and systems.
                <br />
                <span className="text-white/40">
                  Built around real workflows.
                </span>
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-white/50">
              Alongside client services, we are developing focused products
              for our own operations and independent financial workflows.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {nodes.map((node) => {
              const Icon = node.icon;

              return (
                <motion.article
                  key={node.number}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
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

                  {node.name === "SHEYS TRANSFERS" && (
                    <p className="relative mt-3 rounded-lg border border-cyan-400/15 bg-cyan-400/[0.05] p-3 text-[10px] leading-5 text-white/50">
                      A separate application. Dashboard connectivity is an
                      intended integration direction, not a claim that a live
                      integration is already available.
                    </p>
                  )}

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

      {/* ================= SPECIALISTS ================= */}
      <section
        id="specialists"
        className="relative bg-[#030604] px-5 py-24 text-white sm:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <span className="text-xs font-semibold tracking-[0.25em] text-[#00ff41]">
            SPECIALISTS & SKILL MATCHING
          </span>

          <div className="mt-4 grid gap-6 md:grid-cols-[1fr_0.7fr] md:items-end">
            <h2 className="text-4xl font-medium tracking-tight sm:text-5xl">
              The right skills.
              <br />
              <span className="text-white/40">The right project.</span>
            </h2>

            <p className="max-w-lg text-sm leading-7 text-white/50">
              Incoming client requirements are matched with suitable
              specialists in our network. Delivery is organised under senior
              architectural oversight.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-2">
            {specialistFilters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveSpecialistFilter(filter)}
                className={`rounded-full border px-4 py-2.5 text-xs font-semibold transition ${
                  activeSpecialistFilter === filter
                    ? "border-[#00ff41]/50 bg-[#00ff41]/10 text-[#00ff41]"
                    : "border-white/10 text-white/55 hover:border-white/30 hover:text-white"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <motion.div layout className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibleSpecialists.map((person) => {
              const Icon = person.icon;

              return (
                <motion.article
                  layout
                  key={person.title}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="glass-card rounded-2xl p-6"
                >
                  <div className="flex items-start justify-between">
                    <div className="rounded-xl border border-[#00ff41]/20 bg-[#00ff41]/10 p-3 text-[#00ff41]">
                      <Icon className="h-5 w-5" />
                    </div>

                    <span className="text-[9px] font-semibold uppercase tracking-wider text-white/35">
                      {person.category}
                    </span>
                  </div>

                  <h3 className="mt-6 text-lg font-semibold">
                    {person.title}
                  </h3>

                  <p className="mt-3 min-h-[72px] text-xs leading-6 text-white/50">
                    {person.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {person.skills.map((skill) => (
                      <span
                        key={skill}
                        className="glass-chip rounded-lg px-2.5 py-1.5 text-[9px] text-white/55"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </motion.div>

          <div className="glass-panel mt-10 rounded-3xl p-7 sm:p-9">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#00ff41]">
              HOW MATCHING WORKS
            </p>

            <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: ClipboardList,
                  title: "Client brief",
                  text: "Understand the requirements and expected outcomes.",
                },
                {
                  icon: Target,
                  title: "Skill matching",
                  text: "Identify the right skills and specialist roles.",
                },
                {
                  icon: GitBranch,
                  title: "Senior oversight",
                  text: "Set technical direction and delivery structure.",
                },
                {
                  icon: CheckCircle2,
                  title: "Delivery pod",
                  text: "Coordinate work around clear tasks and milestones.",
                },
              ].map((step, index) => {
                const Icon = step.icon;

                return (
                  <div key={step.title}>
                    <div className="flex items-center gap-3">
                      <Icon className="h-5 w-5 text-[#00ff41]" />
                      <span className="text-xs text-white/30">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="mt-4 text-sm font-semibold">
                      {step.title}
                    </h3>

                    <p className="mt-2 text-xs leading-6 text-white/45">
                      {step.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ================= ACADEMY & NETWORK ================= */}
      <section
        id="academy"
        className="relative overflow-hidden border-t border-white/5 bg-[#060b07] px-5 py-24 text-white sm:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <span className="text-xs font-semibold tracking-[0.25em] text-[#00ff41]">
            THE ACADEMY & DEVELOPER NETWORK
          </span>

          <div className="mt-4 grid gap-6 md:grid-cols-[1fr_0.7fr] md:items-end">
            <h2 className="text-4xl font-medium tracking-tight sm:text-5xl">
              Equip people.
              <br />
              <span className="text-white/40">Build capability.</span>
            </h2>

            <p className="max-w-lg text-sm leading-7 text-white/50">
              We equip rising developers and creators with the operational
              habits, communication skills and tools needed for real-world
              client delivery.
            </p>
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {[
              {
                icon: Activity,
                title: "System Operations Training",
                text: "Learn how client projects move from briefing and planning to execution, quality checks and delivery.",
              },
              {
                icon: MessageSquare,
                title: "AI English & Communication Bot",
                text: "Build confidence speaking with international clients through structured AI-assisted English practice.",
              },
              {
                icon: Send,
                title: "Telegram Task Bot — Dev Pod",
                text: "Break projects into clear tasks, coordinate responsibilities and streamline delivery through Telegram.",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <article key={item.title} className="glass-card rounded-2xl p-6">
                  <div className="w-fit rounded-xl border border-[#00ff41]/20 bg-[#00ff41]/10 p-3 text-[#00ff41]">
                    <Icon className="h-6 w-6" />
                  </div>

                  <h3 className="mt-6 text-lg font-semibold">{item.title}</h3>
                  <p className="mt-3 text-xs leading-6 text-white/50">
                    {item.text}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="mt-12 grid gap-8 rounded-3xl border border-white/10 bg-white/[0.025] p-6 sm:p-9 lg:grid-cols-[0.8fr_1fr]">
            <div>
              <div className="flex items-center gap-3 text-[#00ff41]">
                <GraduationCap className="h-6 w-6" />
                <span className="text-xs font-bold tracking-[0.2em]">
                  JOIN THE NETWORK
                </span>
              </div>

              <h3 className="mt-6 text-3xl font-semibold leading-tight">
                Your skills can become part of something bigger.
              </h3>

              <p className="mt-5 text-sm leading-7 text-white/50">
                Tell us about your skills, interests and the kind of work you
                want to contribute to.
              </p>
            </div>

            <form
              onSubmit={handleNetworkSubmit}
              className="glass-panel rounded-2xl p-6 sm:p-8"
            >
              <h4 className="text-lg font-semibold">Network application</h4>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <label className="space-y-2 text-xs text-white/70">
                  Your name
                  <input
                    name="networkName"
                    required
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3 text-sm text-white outline-none placeholder:text-white/30 focus:border-[#00ff41]/50"
                  />
                </label>

                <label className="space-y-2 text-xs text-white/70">
                  Email address
                  <input
                    name="networkEmail"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3 text-sm text-white outline-none placeholder:text-white/30 focus:border-[#00ff41]/50"
                  />
                </label>
              </div>

              <label className="mt-4 block space-y-2 text-xs text-white/70">
                Primary skill
                <select
                  name="networkSkill"
                  required
                  defaultValue=""
                  className="w-full rounded-xl border border-white/10 bg-[#07100a] px-4 py-3 text-sm text-white/80 outline-none focus:border-[#00ff41]/50"
                >
                  <option value="" disabled>
                    Select your primary skill
                  </option>
                  {[
                    "Full-Stack Web Development",
                    "Frontend Development",
                    "Backend Development",
                    "AI & Automation",
                    "UI/UX Design",
                    "Content Strategy",
                    "Social Media & Video",
                    "Other",
                  ].map((value) => (
                    <option key={value}>{value}</option>
                  ))}
                </select>
              </label>

              <label className="mt-4 block space-y-2 text-xs text-white/70">
                Portfolio or profile URL (optional)
                <input
                  name="networkPortfolio"
                  type="url"
                  placeholder="https://..."
                  className="w-full rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3 text-sm text-white outline-none placeholder:text-white/30 focus:border-[#00ff41]/50"
                />
              </label>

              <label className="mt-4 block space-y-2 text-xs text-white/70">
                Tell us about yourself
                <textarea
                  name="networkNote"
                  rows={4}
                  placeholder="Your experience, interests or what you want to learn..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3 text-sm text-white outline-none placeholder:text-white/30 focus:border-[#00ff41]/50"
                />
              </label>

              <button
                type="submit"
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#00ff41] px-5 py-4 text-sm font-bold text-black transition hover:bg-[#9affad]"
              >
                Apply to Join the Network <ArrowUpRight className="h-4 w-4" />
              </button>

              {networkFormStatus && (
                <p
                  role="status"
                  className="mt-4 rounded-xl border border-[#00ff41]/20 bg-[#00ff41]/[0.06] p-3 text-xs leading-6 text-[#9affad]"
                >
                  {networkFormStatus}
                </p>
              )}

              <p className="mt-3 text-center text-[10px] text-white/30">
                Frontend preview only. Information is not sent or stored.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* ================= PROJECT INQUIRY ================= */}
      <section
        id="project-inquiry"
        className="border-t border-[#00ff41]/10 bg-[#030604] px-5 py-24 text-white sm:px-8"
      >
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1fr]">
          <div className="flex flex-col justify-center">
            <span className="text-xs font-semibold tracking-[0.25em] text-[#00ff41]">
              START A PROJECT
            </span>

            <h2 className="mt-5 text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
              Have an idea?
              <br />
              <span className="text-white/40">
                Let's build its foundation.
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-sm leading-8 text-white/50">
              Tell us what you are trying to build, improve or achieve. Share a
              few details so we can understand the requirements.
            </p>
          </div>

          <form
            onSubmit={handleProjectSubmit}
            className="glass-panel rounded-3xl p-6 sm:p-9"
          >
            <div className="mb-7">
              <div className="w-fit rounded-xl border border-[#00ff41]/20 bg-[#00ff41]/10 p-3 text-[#00ff41]">
                <BriefcaseBusiness className="h-6 w-6" />
              </div>

              <h3 className="mt-5 text-base font-semibold">Project inquiry</h3>

              <p className="mt-2 text-xs text-white/40">
                A few details will help us understand what you need.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-2 text-xs text-white/70">
                Your name
                <input
                  name="projectName"
                  required
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3 text-sm text-white outline-none placeholder:text-white/30 focus:border-[#00ff41]/50"
                />
              </label>

              <label className="space-y-2 text-xs text-white/70">
                Email address
                <input
                  name="projectEmail"
                  type="email"
                  required
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3 text-sm text-white outline-none placeholder:text-white/30 focus:border-[#00ff41]/50"
                />
              </label>
            </div>

            <label className="mt-4 block space-y-2 text-xs text-white/70">
              What do you need help with?
              <select
                name="projectService"
                required
                defaultValue=""
                className="w-full rounded-xl border border-white/10 bg-[#07100a] px-4 py-3 text-sm text-white/80 outline-none focus:border-[#00ff41]/50"
              >
                <option value="" disabled>
                  Select a service
                </option>
                {[
                  "Business Website",
                  "Booking Portal",
                  "Internal Dashboard",
                  "AI Automation",
                  "Content & Social Media",
                  "Outreach Systems",
                  "Multiple Services",
                  "Something Else",
                ].map((value) => (
                  <option key={value}>{value}</option>
                ))}
              </select>
            </label>

            <label className="mt-4 block space-y-2 text-xs text-white/70">
              Tell us about your project
              <textarea
                name="projectDetails"
                required
                rows={5}
                placeholder="What are you trying to build? What problem should it solve?"
                className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3 text-sm text-white outline-none placeholder:text-white/30 focus:border-[#00ff41]/50"
              />
            </label>

            <button
              type="submit"
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#00ff41] px-5 py-4 text-sm font-bold text-black transition hover:bg-[#9affad]"
            >
              Send Project Inquiry <ArrowUpRight className="h-4 w-4" />
            </button>

            {projectFormStatus && (
              <p
                role="status"
                className="mt-4 rounded-xl border border-[#00ff41]/20 bg-[#00ff41]/[0.06] p-3 text-xs leading-6 text-[#9affad]"
              >
                {projectFormStatus}
              </p>
            )}

            <p className="mt-3 text-center text-[10px] text-white/30">
              Frontend preview only. Information is not sent or stored.
            </p>
          </form>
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
                  phase.current ? "border-[#00ff41]/40" : ""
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

                <h3 className="mt-8 text-2xl font-semibold">{phase.title}</h3>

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
              alt="Sesanaag Tech Solutions logo"
              width={44}
              height={44}
              className="h-10 w-10 object-contain"
            />

            <div>
              <p className="text-sm font-extrabold tracking-wide">SESANAAG</p>
              <p className="text-[9px] font-bold tracking-[0.3em] text-[#00ff41]">
                TECH SOLUTIONS
              </p>
              <p className="mt-2 text-xs text-white/40">
                The foundation behind independent innovation.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href="#services"
              className="text-sm text-white/55 transition hover:text-[#00ff41]"
            >
              Services
            </a>

            <a
              href="#specialists"
              className="text-sm text-white/55 transition hover:text-[#00ff41]"
            >
              Specialists
            </a>

            <a
              href="#academy"
              className="text-sm text-white/55 transition hover:text-[#00ff41]"
            >
              Academy
            </a>

            <a
              href="#nodes"
              className="text-sm text-white/55 transition hover:text-[#00ff41]"
            >
              Ecosystem
            </a>

            <a
              href="#project-inquiry"
              className="text-sm text-white/55 transition hover:text-[#00ff41]"
            >
              Start a Project
            </a>

            <a
              href="#home"
              className="flex items-center gap-2 text-sm text-white/60 transition hover:text-[#00ff41]"
            >
              Back to top <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6">
          <p className="text-xs text-white/35">
            © {new Date().getFullYear()} Sesanaag Tech Solutions. All rights
            reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
