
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
  const smallGearCentres = [
    { x: 190, y: 165, number: "01" },
    { x: 710, y: 165, number: "02" },
    { x: 190, y: 470, number: "03" },
    { x: 710, y: 470, number: "04" },
  ];

  const terminalLines = [
    ["OUTBOUND", "OPERATIONAL"],
    ["INTAKE", "CONNECTED"],
    ["TRANSFERS", "SYNCHRONIZED"],
    ["QUALITY", "VERIFIED"],
  ];

  const gearRotation = (duration: number) =>
    reducedMotion
      ? {}
      : {
          rotate: -360,
          transition: {
            duration,
            repeat: Infinity,
            ease: "linear" as const,
          },
        };

  return (
    <div className="relative mx-auto w-full max-w-[900px]">
      <div className="pointer-events-none absolute inset-[10%] rounded-full bg-emerald-400/[0.07] blur-[130px]" />

      <svg
        viewBox="0 0 900 900"
        role="img"
        aria-label="Sesanaag intelligent systems engine showing connected mechanical gears, operational pipelines and a live system terminal"
        className="relative z-10 block h-auto w-full overflow-visible"
      >
        <defs>
          <linearGradient id="engine-metal-face" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#c4ceca" />
            <stop offset="15%" stopColor="#58635f" />
            <stop offset="38%" stopColor="#151d1b" />
            <stop offset="65%" stopColor="#35413c" />
            <stop offset="84%" stopColor="#101715" />
            <stop offset="100%" stopColor="#89938e" />
          </linearGradient>

          <linearGradient id="engine-metal-edge" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e0e7e3" />
            <stop offset="24%" stopColor="#74807b" />
            <stop offset="55%" stopColor="#202a26" />
            <stop offset="100%" stopColor="#9aa49e" />
          </linearGradient>

          <linearGradient id="engine-metal-dark" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#58655f" />
            <stop offset="35%" stopColor="#151d1a" />
            <stop offset="70%" stopColor="#080e0b" />
            <stop offset="100%" stopColor="#68736d" />
          </linearGradient>

          <linearGradient id="engine-pipe-metal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#aeb9b3" />
            <stop offset="18%" stopColor="#27332d" />
            <stop offset="50%" stopColor="#111a15" />
            <stop offset="82%" stopColor="#536059" />
            <stop offset="100%" stopColor="#111715" />
          </linearGradient>

          <linearGradient id="engine-pipe-light" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#00ff41" stopOpacity="0.05" />
            <stop offset="50%" stopColor="#a0ffad" stopOpacity="1" />
            <stop offset="100%" stopColor="#00ff41" stopOpacity="0.05" />
          </linearGradient>

          <radialGradient id="engine-chip-glow">
            <stop offset="0%" stopColor="#00ff41" stopOpacity="0.25" />
            <stop offset="65%" stopColor="#00ff41" stopOpacity="0.07" />
            <stop offset="100%" stopColor="#00ff41" stopOpacity="0" />
          </radialGradient>

          <filter id="engine-gear-shadow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="6" result="blur" />
            <feOffset dy="8" result="offset" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.65" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="engine-green-glow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <pattern id="engine-circuit-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path
              d="M32 0H0V32"
              fill="none"
              stroke="#7a9488"
              strokeOpacity="0.075"
              strokeWidth="0.7"
            />
          </pattern>

          {/* Main small metallic gear */}
          <g id="engine-small-gear">
            {Array.from({ length: 10 }).map((_, i) => (
              <rect
                key={i}
                x="-12"
                y="-75"
                width="24"
                height="25"
                rx="3"
                transform={`rotate(${i * 36})`}
                fill="url(#engine-metal-edge)"
                stroke="#111816"
                strokeWidth="2"
              />
            ))}

            <circle r="60" fill="url(#engine-metal-face)" stroke="#a1aaa6" strokeWidth="2.5" />
            <circle r="53" fill="none" stroke="#101715" strokeWidth="5" />
            <circle
              r="47"
              fill="none"
              stroke="#00ff41"
              strokeOpacity="0.68"
              strokeWidth="1.7"
              filter="url(#engine-green-glow)"
            />
            <circle r="39" fill="url(#engine-metal-dark)" stroke="#64706b" strokeWidth="2" />

            {Array.from({ length: 6 }).map((_, i) => (
              <g key={i} transform={`rotate(${i * 60})`}>
                <path
                  d="M-8 -34L-13 -20L-8 -10H8L13 -20L8 -34Z"
                  fill="#030806"
                  stroke="#65716c"
                  strokeWidth="1.5"
                />
                <path d="M0 -34V-18" stroke="#00ff41" strokeOpacity="0.45" strokeWidth="1.2" />
              </g>
            ))}

            <circle r="19" fill="url(#engine-metal-edge)" stroke="#0b100e" strokeWidth="3" />
            <circle r="12" fill="url(#engine-metal-dark)" stroke="#8b9691" strokeWidth="1.5" />
            <circle r="4" fill="#b4bfba" stroke="#111" strokeWidth="1.5" />
            <circle r="2" fill="#00ff41" filter="url(#engine-green-glow)" />
          </g>

          {/* Decorative green gear */}
          <g id="engine-green-gear">
            {Array.from({ length: 12 }).map((_, i) => (
              <rect
                key={i}
                x="-6"
                y="-34"
                width="12"
                height="12"
                rx="2"
                transform={`rotate(${i * 30})`}
                fill="#00a92b"
                stroke="#06230e"
                strokeWidth="1"
              />
            ))}
            <circle r="27" fill="#07140b" stroke="#00ff41" strokeWidth="2" />
            <circle r="20" fill="none" stroke="#00ff41" strokeOpacity="0.55" strokeWidth="2" />
            <circle r="11" fill="#0c2412" stroke="#00ff41" strokeWidth="2" />
            <circle r="4" fill="#9affad" />
          </g>

          <g id="engine-bolt">
            <circle r="5" fill="#101715" stroke="#aab4b0" strokeWidth="1.5" />
            <path d="M-2.5 0H2.5" stroke="#65716d" strokeWidth="1" />
          </g>
        </defs>

        {/* Technical background */}
        <rect width="900" height="900" fill="url(#engine-circuit-grid)" opacity="0.45" />

        <g fill="none" stroke="#00ff41" strokeOpacity="0.15" strokeWidth="1.2">
          <path d="M0 40H75V80H120" />
          <path d="M900 45H825V85H780" />
          <path d="M0 575H65V545H115" />
          <path d="M900 575H835V545H785" />
          <path d="M390 0V50H420V80" />
          <path d="M510 0V50H480V80" />
          <path d="M35 300H85V330H115" />
          <path d="M865 300H815V330H785" />
        </g>

        <g fill="#00ff41" opacity="0.4">
          <circle cx="75" cy="40" r="3" />
          <circle cx="825" cy="45" r="3" />
          <circle cx="65" cy="575" r="3" />
          <circle cx="835" cy="575" r="3" />
        </g>

        {/* =================================================
            GREEN PIPE NETWORK
            Behind the metallic gears.
        ================================================= */}

        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          {[
            "M190 240V270Q190 290 215 290H300",
            "M710 240V270Q710 290 685 290H600",
            "M190 395V350Q190 325 215 325H300",
            "M710 395V350Q710 325 685 325H600",
          ].map((path, i) => (
            <g key={i}>
              <path d={path} stroke="#050c08" strokeWidth="23" />
              <path d={path} stroke="url(#engine-pipe-metal)" strokeWidth="17" />
              <path d={path} stroke="#a4afaa" strokeOpacity="0.3" strokeWidth="2" />
              <path d={path} stroke="#00ff41" strokeOpacity="0.35" strokeWidth="5" />

              {!reducedMotion && (
                <motion.path
                  d={path}
                  stroke="url(#engine-pipe-light)"
                  strokeWidth="3"
                  strokeDasharray="16 42"
                  animate={{ strokeDashoffset: [0, -116] }}
                  transition={{
                    duration: 2.8 + i * 0.25,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  filter="url(#engine-green-glow)"
                />
              )}
            </g>
          ))}

          {/* Central connection to the terminal */}
          <path d="M450 455V690" stroke="#050c08" strokeWidth="28" />
          <path d="M450 455V690" stroke="url(#engine-pipe-metal)" strokeWidth="20" />
          <path d="M450 455V690" stroke="#00ff41" strokeOpacity="0.42" strokeWidth="5" />

          {!reducedMotion && (
            <motion.path
              d="M450 455V690"
              stroke="#9affad"
              strokeWidth="3"
              strokeDasharray="15 35"
              animate={{ strokeDashoffset: [0, -100] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
              filter="url(#engine-green-glow)"
            />
          )}

          {/* Terminal side connections */}
          <path d="M450 670H250V700" stroke="#050c08" strokeWidth="20" />
          <path d="M450 670H650V700" stroke="#050c08" strokeWidth="20" />
          <path d="M450 670H250V700" stroke="url(#engine-pipe-metal)" strokeWidth="13" />
          <path d="M450 670H650V700" stroke="url(#engine-pipe-metal)" strokeWidth="13" />
          <path d="M450 670H250V700" stroke="#00ff41" strokeOpacity="0.35" strokeWidth="3" />
          <path d="M450 670H650V700" stroke="#00ff41" strokeOpacity="0.35" strokeWidth="3" />
        </g>

        {/* Pipeline collars */}
        <g fill="url(#engine-metal-edge)" stroke="#0a100e" strokeWidth="2">
          <rect x="181" y="245" width="18" height="13" rx="3" />
          <rect x="701" y="245" width="18" height="13" rx="3" />
          <rect x="181" y="382" width="18" height="13" rx="3" />
          <rect x="701" y="382" width="18" height="13" rx="3" />
          <rect x="439" y="455" width="22" height="15" rx="3" />
          <rect x="439" y="678" width="22" height="15" rx="3" />
        </g>

        {/* =================================================
            CENTRAL METALLIC GEAR
        ================================================= */}

        <g transform="translate(450 310)" filter="url(#engine-gear-shadow)">
          <circle r="165" fill="#080e0c" stroke="#aeb8b3" strokeWidth="4" />
          <circle r="157" fill="url(#engine-metal-face)" stroke="#202a26" strokeWidth="5" />
          <circle r="145" fill="none" stroke="#8b9691" strokeOpacity="0.55" strokeWidth="2" />
          <circle
            r="137"
            fill="none"
            stroke="#00ff41"
            strokeOpacity="0.7"
            strokeWidth="3"
            filter="url(#engine-green-glow)"
          />
          <circle r="127" fill="none" stroke="#080e0c" strokeWidth="7" />

          <motion.g
            animate={gearRotation(30)}
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
          >
            {/* Twelve large gear teeth */}
            {Array.from({ length: 12 }).map((_, i) => (
              <rect
                key={i}
                x="-19"
                y="-174"
                width="38"
                height="34"
                rx="4"
                transform={`rotate(${i * 30})`}
                fill="url(#engine-metal-edge)"
                stroke="#111916"
                strokeWidth="3"
              />
            ))}

            {/* Four broad mechanical spokes */}
            <path
              d="M-22 -120H22L40 -40L120 -22V22L40 40L22 120H-22L-40 40L-120 22V-22L-40 -40Z"
              fill="url(#engine-metal-face)"
              stroke="#9aa49f"
              strokeWidth="2"
            />

            <path
              d="M-21 -118H21L38 -38L118 -21"
              fill="none"
              stroke="#d1d9d5"
              strokeOpacity="0.45"
              strokeWidth="3"
            />

            <path
              d="M118 21L38 38L21 118H-21"
              fill="none"
              stroke="#080e0c"
              strokeWidth="4"
            />

            <path
              d="M-118 21L-38 38L-21 118"
              fill="none"
              stroke="#9ba6a1"
              strokeOpacity="0.3"
              strokeWidth="2"
            />

            <path
              d="M-118 -21L-38 -38L-21 -118"
              fill="none"
              stroke="#080e0c"
              strokeWidth="4"
            />

            {/* Green circuit traces */}
            <g
              fill="none"
              stroke="#00ff41"
              strokeWidth="2"
              strokeOpacity="0.85"
              filter="url(#engine-green-glow)"
            >
              <path d="M-90 -82H-62L-48 -68V-48" />
              <path d="M90 -82H62L48 -68V-48" />
              <path d="M-90 82H-62L-48 68V48" />
              <path d="M90 82H62L48 68V48" />
            </g>

            <g fill="#9affad">
              <circle cx="-48" cy="-48" r="3.5" />
              <circle cx="48" cy="-48" r="3.5" />
              <circle cx="-48" cy="48" r="3.5" />
              <circle cx="48" cy="48" r="3.5" />
            </g>
          </motion.g>

          {/* Rim bolts */}
          {Array.from({ length: 12 }).map((_, i) => (
            <use
              key={i}
              href="#engine-bolt"
              transform={`rotate(${i * 30}) translate(150 0)`}
            />
          ))}

          {/* Central fixed hub */}
          <circle r="73" fill="url(#engine-metal-dark)" stroke="#a2ada7" strokeWidth="3" />
          <circle
            r="63"
            fill="none"
            stroke="#00ff41"
            strokeWidth="3"
            strokeOpacity="0.9"
            filter="url(#engine-green-glow)"
          />
          <circle r="53" fill="#09110d" stroke="#56625c" strokeWidth="3" />
          <circle r="47" fill="url(#engine-chip-glow)" />

          {/* Chip pins */}
          {Array.from({ length: 5 }).map((_, i) => (
            <g key={i} stroke="#a8b4ae" strokeWidth="3" strokeLinecap="round">
              <path d={`M${-24 + i * 12} -55V-64`} />
              <path d={`M${-24 + i * 12} 55V64`} />
              <path d={`M-55 ${-24 + i * 12}H-64`} />
              <path d={`M55 ${-24 + i * 12}H64`} />
            </g>
          ))}

          <rect
            x="-36"
            y="-36"
            width="72"
            height="72"
            rx="9"
            fill="url(#engine-metal-face)"
            stroke="#b5c0ba"
            strokeWidth="2"
          />

          <rect
            x="-29"
            y="-29"
            width="58"
            height="58"
            rx="6"
            fill="#07100a"
            stroke="#00ff41"
            strokeOpacity="0.8"
            strokeWidth="1.5"
          />

          <text
            x="0"
            y="-1"
            textAnchor="middle"
            fill="#b9ffc5"
            fontSize="27"
            fontWeight="800"
            letterSpacing="1"
          >
            AI
          </text>

          <text
            x="0"
            y="16"
            textAnchor="middle"
            fill="#9affad"
            fontSize="8"
            fontWeight="700"
            letterSpacing="1.5"
          >
            ENGINE
          </text>
        </g>

        {/* =================================================
            FOUR METALLIC OPERATIONAL GEARS
        ================================================= */}

        {smallGearCentres.map((gear) => (
          <g
            key={gear.number}
            transform={`translate(${gear.x} ${gear.y})`}
            filter="url(#engine-gear-shadow)"
          >
            <motion.g
              animate={gearRotation(15)}
              style={{ transformBox: "fill-box", transformOrigin: "center" }}
            >
              <use href="#engine-small-gear" />
            </motion.g>
          </g>
        ))}

        {/* Gear numbers */}
        {smallGearCentres.map((gear) => (
          <text
            key={gear.number}
            x={gear.x}
            y={gear.y - 94}
            fill="#00ff41"
            fontSize="13"
            fontWeight="800"
            letterSpacing="1"
            textAnchor="middle"
            filter="url(#engine-green-glow)"
          >
            {gear.number}
          </text>
        ))}

        {/* =================================================
            SMALL GREEN DECORATIVE GEARS
        ================================================= */}

        <g opacity="0.85">
          <g transform="translate(320 115) scale(0.75)">
            <motion.g
              animate={reducedMotion ? {} : { rotate: 360 }}
              transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
              style={{ transformBox: "fill-box", transformOrigin: "center" }}
            >
              <use href="#engine-green-gear" />
            </motion.g>
          </g>

          <g transform="translate(580 115) scale(0.58)">
            <motion.g
              animate={reducedMotion ? {} : { rotate: -360 }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
              style={{ transformBox: "fill-box", transformOrigin: "center" }}
            >
              <use href="#engine-green-gear" />
            </motion.g>
          </g>

          <g transform="translate(105 320) scale(0.7)">
            <motion.g
              animate={reducedMotion ? {} : { rotate: -360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              style={{ transformBox: "fill-box", transformOrigin: "center" }}
            >
              <use href="#engine-green-gear" />
            </motion.g>
          </g>

          <g transform="translate(795 320) scale(0.7)">
            <motion.g
              animate={reducedMotion ? {} : { rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              style={{ transformBox: "fill-box", transformOrigin: "center" }}
            >
              <use href="#engine-green-gear" />
            </motion.g>
          </g>

          <g transform="translate(350 610) scale(0.65)">
            <motion.g
              animate={reducedMotion ? {} : { rotate: 360 }}
              transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
              style={{ transformBox: "fill-box", transformOrigin: "center" }}
            >
              <use href="#engine-green-gear" />
            </motion.g>
          </g>

          <g transform="translate(550 610) scale(0.5)">
            <motion.g
              animate={reducedMotion ? {} : { rotate: -360 }}
              transition={{ duration: 19, repeat: Infinity, ease: "linear" }}
              style={{ transformBox: "fill-box", transformOrigin: "center" }}
            >
              <use href="#engine-green-gear" />
            </motion.g>
          </g>
        </g>

        {/* =================================================
            LABELS
        ================================================= */}

        <g fontFamily="Arial, sans-serif">
          <text
            x="80"
            y="260"
            fill="#f4f7f5"
            fontSize="14"
            fontWeight="800"
            letterSpacing="1.3"
          >
            OUTBOUND
          </text>
          <text x="80" y="278" fill="#9aa49f" fontSize="10">
            Lead discovery &amp; outreach
          </text>

          <text
            x="820"
            y="260"
            fill="#f4f7f5"
            fontSize="14"
            fontWeight="800"
            textAnchor="end"
            letterSpacing="1.3"
          >
            INTAKE
          </text>
          <text
            x="820"
            y="278"
            fill="#9aa49f"
            fontSize="10"
            textAnchor="end"
          >
            Data qualification &amp; collection
          </text>

          <text
            x="80"
            y="575"
            fill="#f4f7f5"
            fontSize="13"
            fontWeight="800"
            letterSpacing="1"
          >
            TRANSFERS
          </text>
          <text x="80" y="592" fill="#9aa49f" fontSize="9.5">
            Intelligent workflow &amp; movement
          </text>

          <text
            x="820"
            y="575"
            fill="#f4f7f5"
            fontSize="13"
            fontWeight="800"
            textAnchor="end"
            letterSpacing="1"
          >
            QUALITY
          </text>
          <text
            x="820"
            y="592"
            fill="#9aa49f"
            fontSize="9.5"
            textAnchor="end"
          >
            Validation &amp; assurance
          </text>
        </g>

        {/* =================================================
            OPERATIONS TERMINAL
            Connected beneath the mechanical engine.
        ================================================= */}

        <g>
          {/* Outer terminal housing */}
          <rect
            x="176"
            y="690"
            width="548"
            height="178"
            rx="9"
            fill="#050a07"
            stroke="#68746d"
            strokeWidth="1.5"
          />

          <rect
            x="180"
            y="694"
            width="540"
            height="170"
            rx="7"
            fill="none"
            stroke="#00ff41"
            strokeOpacity="0.18"
          />

          {/* Top title bar */}
          <path d="M176 730H724" stroke="#68736d" strokeOpacity="0.55" />

          <text
            x="198"
            y="716"
            fill="#b9c3be"
            fontFamily="monospace"
            fontSize="11"
            fontWeight="700"
            letterSpacing="0.8"
          >
            SESANAAG SYSTEMS // OPERATIONS CENTER
          </text>

          <circle cx="680" cy="711" r="4" fill="#00ff41" />
          <circle cx="697" cy="711" r="4" fill="#d8a43b" />
          <circle cx="714" cy="711" r="4" fill="#a04a4a" />

          {/* Terminal status */}
          <text
            x="198"
            y="754"
            fill="#9aa49f"
            fontFamily="monospace"
            fontSize="10"
          >
            SYSTEM STATUS:
          </text>

          <text
            x="335"
            y="754"
            fill="#00ff41"
            fontFamily="monospace"
            fontSize="10"
            fontWeight="700"
          >
            ONLINE
          </text>

          <text
            x="198"
            y="771"
            fill="#9aa49f"
            fontFamily="monospace"
            fontSize="10"
          >
            AI ENGINE:
          </text>

          <text
            x="335"
            y="771"
            fill="#00ff41"
            fontFamily="monospace"
            fontSize="10"
            fontWeight="700"
          >
            ACTIVE
          </text>

          <text
            x="198"
            y="788"
            fill="#9aa49f"
            fontFamily="monospace"
            fontSize="10"
          >
            NETWORK:
          </text>

          <text
            x="335"
            y="788"
            fill="#00ff41"
            fontFamily="monospace"
            fontSize="10"
            fontWeight="700"
          >
            STABLE
          </text>

          {/* Operational modules */}
          {terminalLines.map(([name, status], i) => (
            <motion.g
              key={name}
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                delay: reducedMotion ? 0 : 1.2 + i * 0.65,
                duration: 0.35,
              }}
            >
              <text
                x="198"
                y={814 + i * 13}
                fill="#8c9791"
                fontFamily="monospace"
                fontSize="9"
              >
                {name}
              </text>

              <text
                x="335"
                y={814 + i * 13}
                fill="#637069"
                fontFamily="monospace"
                fontSize="9"
              >
                ........
              </text>

              <text
                x="420"
                y={814 + i * 13}
                fill="#00ff41"
                fontFamily="monospace"
                fontSize="9"
                fontWeight="700"
              >
                {status}
              </text>
            </motion.g>
          ))}

          {!reducedMotion && (
            <motion.rect
              x="685"
              y="848"
              width="6"
              height="10"
              fill="#00ff41"
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.8, repeat: Infinity }}
            />
          )}
        </g>
      </svg>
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

        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
          className="hero-video pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.18] mix-blend-screen"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_105406_16f4600d-7a92-4292-b96e-b19156c7830a.mp4"
        />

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
<div className="flex w-full flex-col gap-4 pb-6 sm:hidden">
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
