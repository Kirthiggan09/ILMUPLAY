"use client";

import Link from "next/link";
import { Suspense, lazy, useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Play,
  Compass,
  Bug,
  Code2,
  Wrench,
  CheckCircle2,
  TrendingUp,
  Gamepad2,
  Blocks,
  Lightbulb,
  Zap,
  Trophy,
  Star,
  Target,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { Logo, WauArt } from "@/components/artwork";
import { useReducedMotion, useIsMobile } from "./hooks";
import { RiseIn, TiltCard, Parallax, easeOutExpo } from "./motion-primitives";

// Real-time 3D only in the hero; loaded lazily so the first paint is fast.
const HeroScene = lazy(() => import("./hero-scene"));

// ---------------------------------------------------------------------------
// ILMUplay landing page — an adventure-world entrance, not a SaaS page.
// ---------------------------------------------------------------------------

export default function LandingPage() {
  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobile();

  return (
    <div className="landing-root relative min-h-screen overflow-x-clip bg-cream">
      <LandingNav />
      <main>
        <Hero reducedMotion={reducedMotion} isMobile={isMobile} />
        <HowItWorks />
        <FeaturedGame />
        <Experience />
        <Gamification />
        <FinalCTA />
      </main>
      <LandingFooter />
    </div>
  );
}

// ---------------------------------------------------------------------------
// Navigation
// ---------------------------------------------------------------------------

function LandingNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: easeOutExpo }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-cream/80 shadow-[0_4px_24px_rgba(25,25,54,0.08)] backdrop-blur-lg"
          : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Landing navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6"
      >
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          aria-label="ILMUplay — back to top"
          className="flex items-center gap-2.5"
        >
          <Logo size={38} />
          <span className="font-display text-lg font-black text-navy">
            ILMUplay
          </span>
        </a>

        <div className="flex items-center gap-1 sm:gap-3">
          <a
            href="#how-it-works"
            onClick={scrollTo("how-it-works")}
            className="btn-ghost px-3 py-2 text-sm"
          >
            How It Works
          </a>
          <a
            href="#games"
            onClick={scrollTo("games")}
            className="btn-ghost hidden px-3 py-2 text-sm sm:inline-flex"
          >
            Games
          </a>
          <Link href="/home" className="btn-primary px-4 py-2 text-sm sm:px-5">
            <Play size={15} fill="currentColor" aria-hidden="true" />
            Play Now
          </Link>
        </div>
      </nav>
    </motion.header>
  );
}

// ---------------------------------------------------------------------------
// Hero
// ---------------------------------------------------------------------------

function Hero({
  reducedMotion,
  isMobile,
}: {
  reducedMotion: boolean;
  isMobile: boolean;
}) {
  const [sceneReady, setSceneReady] = useState(false);

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden"
    >
      {/* Sky gradient backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#DCD6FA] via-[#EFEDFC] to-cream"
      />

      {/* 3D scene layer (lazy + fallback). Simplified on mobile/reduced motion. */}
      {!isMobile && (
        <div className="absolute inset-0" aria-hidden="true">
          <Suspense fallback={null}>
            <HeroScene reducedMotion={reducedMotion || isMobile} />
          </Suspense>
          {sceneReady ? null : <SceneLoadPoll onReady={() => setSceneReady(true)} />}
        </div>
      )}

      {/* Mobile / no-WebGL fallback illustration */}
      {isMobile && (
        <div aria-hidden="true" className="absolute inset-0">
          <WauArt className="absolute left-1/2 top-16 w-[130%] max-w-none -translate-x-1/2 opacity-90 sm:w-full" />
        </div>
      )}

      {/* Soft vignette so text stays readable over the scene */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-cream to-transparent"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 pb-24 pt-28 text-center sm:px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: easeOutExpo }}
          className="mx-auto mb-6 w-fit rounded-full border border-primary/20 bg-white/70 px-4 py-1.5 text-xs font-bold text-primary backdrop-blur"
        >
          <Sparkles size={13} className="mr-1.5 inline" aria-hidden="true" />
          A world where bugs are treasures to find
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: easeOutExpo }}
          className="font-display text-4xl font-black leading-[1.05] text-navy sm:text-6xl lg:text-7xl"
        >
          Play. Debug.
          <br />
          <span className="bg-gradient-to-r from-primary via-lavender to-primary bg-clip-text text-transparent">
            Learn. Repeat.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: easeOutExpo }}
          className="mx-auto mt-5 max-w-xl text-base font-medium text-navy/70 sm:text-lg"
        >
          Every game has a mystery. Find the bugs, fix the code and become the
          ultimate Bug Detective!
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: easeOutExpo }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <Link
            href="/demo"
            className="btn-primary px-7 py-3.5 text-base sm:px-8"
            data-testid="hero-try-level"
          >
            <Play size={18} fill="currentColor" aria-hidden="true" />
            Try one level
          </Link>
          <Link
            href="/home"
            className="btn-secondary px-7 py-3.5 text-base backdrop-blur sm:px-8"
          >
            <Compass size={18} aria-hidden="true" />
            Explore Adventures
          </Link>
        </motion.div>

        {/* 60-second proof hint */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mt-4 text-xs font-bold text-navy/45"
        >
          No sign-up — fix one real bug in 60 seconds.
        </motion.p>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="mt-14 flex flex-col items-center gap-1 text-[11px] font-bold uppercase tracking-widest text-navy/40"
          aria-hidden="true"
        >
          <span>Scroll to explore</span>
          <motion.div
            animate={reducedMotion ? undefined : { y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.6 }}
          >
            <ChevronRight size={16} className="rotate-90" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/** Polls until the lazy scene has mounted a canvas, then fades it in. */
function SceneLoadPoll({ onReady }: { onReady: () => void }) {
  useEffect(() => {
    const t = setInterval(() => {
      if (document.querySelector("canvas")) {
        onReady();
        clearInterval(t);
      }
    }, 120);
    return () => clearInterval(t);
  }, [onReady]);
  return null;
}

// ---------------------------------------------------------------------------
// How It Works — six connected steps
// ---------------------------------------------------------------------------

const STEPS = [
  {
    n: "01",
    title: "Play",
    desc: "Fly the wau, collect coins and enjoy the adventure.",
    icon: Gamepad2,
    color: "bg-primary",
  },
  {
    n: "02",
    title: "Discover Bug",
    desc: "Something strange happens. A sneaky bug is hiding!",
    icon: Bug,
    color: "bg-error",
  },
  {
    n: "03",
    title: "Open Code",
    desc: "Peek inside the game with blocks or real code.",
    icon: Code2,
    color: "bg-lavender",
  },
  {
    n: "04",
    title: "Debug",
    desc: "Find the mistake and change one line to fix it.",
    icon: Wrench,
    color: "bg-orange",
  },
  {
    n: "05",
    title: "Test",
    desc: "Run the game again and watch your fix come alive.",
    icon: CheckCircle2,
    color: "bg-success",
  },
  {
    n: "06",
    title: "Progress",
    desc: "Earn XP, unlock badges and level up as a detective.",
    icon: TrendingUp,
    color: "bg-primary",
  },
];

function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-label="How ILMUplay works"
      className="relative mx-auto max-w-6xl scroll-mt-20 px-4 py-24 sm:px-6"
    >
      <RiseIn className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary/60">
          The learning journey
        </p>
        <h2 className="mt-3 font-display text-3xl font-black text-navy sm:text-4xl">
          Your adventure starts with a bug.
        </h2>
        <p className="mt-3 text-navy/60">
          Six steps, one loop — every mission plays out the same way real
          programmers work.
        </p>
      </RiseIn>

      {/* Adventure path + cards */}
      <div className="relative mt-16">
        {/* Dotted connecting path (desktop) */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute left-0 right-0 top-10 hidden h-2 w-full lg:block"
        >
          <line
            x1="4%"
            y1="4"
            x2="96%"
            y2="4"
            stroke="#A78BFA"
            strokeWidth="3"
            strokeDasharray="10 10"
            strokeLinecap="round"
          />
        </svg>

        <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <li key={step.n}>
                <RiseIn delay={i * 0.08}>
                  <TiltCard className="h-full">
                    <div className="card group relative h-full p-6 transition-shadow duration-300 hover:shadow-lift">
                      <div className="flex items-start justify-between">
                        <span
                          className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl ${step.color} text-white shadow-[0_8px_20px_rgba(25,25,54,0.18)] transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-[-4deg]`}
                        >
                          <Icon size={26} strokeWidth={2.2} aria-hidden="true" />
                        </span>
                        <span className="font-display text-3xl font-black text-navy/10">
                          {step.n}
                        </span>
                      </div>
                      <h3 className="mt-4 font-display text-lg font-extrabold text-navy">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-navy/60">
                        {step.desc}
                      </p>
                    </div>
                  </TiltCard>
                </RiseIn>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Featured Game — Wau Adventure
// ---------------------------------------------------------------------------

function FeaturedGame() {
  return (
    <section
      id="games"
      className="relative scroll-mt-20 overflow-hidden bg-navy py-24"
      aria-label="Featured game"
    >
      {/* Ambient decor */}
      <Parallax offset={40} className="pointer-events-none absolute -left-20 top-10 opacity-20">
        <div className="h-56 w-56 rounded-full bg-lavender blur-3xl" />
      </Parallax>
      <Parallax offset={-30} className="pointer-events-none absolute -right-16 bottom-10 opacity-20">
        <div className="h-64 w-64 rounded-full bg-primary blur-3xl" />
      </Parallax>

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
        {/* Showcase illustration */}
        <RiseIn>
          <TiltCard intensity={6}>
            <div className="relative rounded-[2rem] bg-gradient-to-br from-[#2B2B55] to-[#232350] p-3 shadow-[0_24px_60px_rgba(0,0,0,0.4)]">
              <WauArt className="h-auto w-full rounded-[1.6rem]" />
              {/* Floating coins over the art */}
              <FloatingCoin className="left-6 top-8" />
              <FloatingCoin className="right-10 top-20" delay={0.8} />
              <FloatingCoin className="bottom-10 right-8" delay={1.6} />
              {/* Mission chip */}
              <div className="absolute bottom-5 left-5 rounded-2xl bg-navy/85 px-4 py-2 backdrop-blur">
                <p className="text-[10px] font-bold uppercase tracking-widest text-white/60">
                  Mission 01
                </p>
                <p className="font-display text-sm font-extrabold text-white">
                  The Missing Point
                </p>
              </div>
            </div>
          </TiltCard>
        </RiseIn>

        {/* Copy */}
        <div>
          <RiseIn>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-lavender">
              Featured adventure
            </p>
            <h2 className="mt-3 font-display text-3xl font-black text-white sm:text-4xl">
              Ready for your first adventure?
            </h2>
            <p className="mt-4 leading-relaxed text-white/70">
              Soar over paddy fields and kampung rooftops on a traditional
              Malaysian wau. Collect shimmering coins and dodge obstacles —
              but watch out: the game code hides sneaky bugs that only a true
              detective can fix!
            </p>
          </RiseIn>

          <RiseIn delay={0.1}>
            <div className="mt-6 flex flex-wrap gap-2">
              {["Variables", "Operators", "Conditions", "Loops", "Functions"].map(
                (c) => (
                  <span
                    key={c}
                    className="rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-bold text-lavender"
                  >
                    {c}
                  </span>
                )
              )}
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <Stat label="Missions" value="5" />
              <Stat label="Difficulty" value="Beginner" />
              <Stat label="XP to earn" value="400" />
            </div>
            <Link
              href="/games/wau-adventure"
              className="btn mt-8 bg-orange px-7 py-3.5 text-base text-navy hover:brightness-105 active:scale-[0.97]"
            >
              <Gamepad2 size={18} aria-hidden="true" />
              Explore Game
              <ChevronRight size={16} aria-hidden="true" />
            </Link>
          </RiseIn>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-white/8 p-4">
      <p className="font-display text-xl font-extrabold text-white">{value}</p>
      <p className="text-[11px] font-bold uppercase tracking-wide text-white/50">
        {label}
      </p>
    </div>
  );
}

function FloatingCoin({
  className,
  delay = 0,
}: {
  className: string;
  delay?: number;
}) {
  return (
    <motion.div
      aria-hidden="true"
      className={`absolute ${className}`}
      animate={{ y: [0, -10, 0], rotate: [0, 8, 0] }}
      transition={{ repeat: Infinity, duration: 2.6, delay, ease: "easeInOut" }}
    >
      <div className="h-8 w-8 rounded-full bg-orange shadow-[0_0_0_5px_rgba(255,184,107,0.3)]">
        <div className="mx-auto mt-2.5 h-3 w-3 rounded-full bg-orange-light" />
      </div>
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// ILMUplay Experience — three components
// ---------------------------------------------------------------------------

const EXPERIENCE = [
  {
    title: "ILMUplay Go",
    desc: "Play interactive games with intentional bugs. Every strange behaviour is a mystery to solve.",
    icon: Gamepad2,
    tint: "from-[#E9EEFF] to-white",
    accent: "text-primary",
    chip: "Play",
  },
  {
    title: "ILMUplay Studio",
    desc: "Change the game logic with drag-and-drop blocks or real text code — both fix the same bugs.",
    icon: Blocks,
    tint: "from-[#F1ECFF] to-white",
    accent: "text-lavender",
    chip: "Build",
  },
  {
    title: "ILMU Mentor",
    desc: "A friendly AI tutor that gives hints one step at a time — never the whole answer.",
    icon: Lightbulb,
    tint: "from-[#FFF3E2] to-white",
    accent: "text-[#C77A1D]",
    chip: "Learn",
  },
];

function Experience() {
  return (
    <section
      id="experience"
      aria-label="The ILMUplay experience"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-24 sm:px-6"
    >
      <RiseIn className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary/60">
          Three worlds, one platform
        </p>
        <h2 className="mt-3 font-display text-3xl font-black text-navy sm:text-4xl">
          More than just playing games.
        </h2>
      </RiseIn>

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {EXPERIENCE.map((exp, i) => {
          const Icon = exp.icon;
          return (
            <RiseIn key={exp.title} delay={i * 0.1}>
              <TiltCard className="h-full">
                <div
                  className={`group h-full rounded-3xl bg-gradient-to-br ${exp.tint} p-7 shadow-[var(--shadow-soft)] ring-1 ring-navy/5 transition-shadow duration-300 hover:shadow-lift`}
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-16 w-16 items-center justify-center rounded-3xl bg-white shadow-[0_10px_24px_rgba(25,25,54,0.12)] transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:rotate-[-5deg]">
                      <Icon size={30} className={exp.accent} aria-hidden="true" />
                    </span>
                    <span
                      className={`rounded-full bg-white/80 px-3 py-1 text-[10px] font-bold uppercase tracking-widest ${exp.accent}`}
                    >
                      {exp.chip}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-extrabold text-navy">
                    {exp.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy/65">
                    {exp.desc}
                  </p>
                </div>
              </TiltCard>
            </RiseIn>
          );
        })}
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Gamification
// ---------------------------------------------------------------------------

const REWARDS = [
  { icon: Zap, label: "XP points", desc: "Every fixed bug adds XP.", tint: "bg-orange-light", accent: "text-[#C77A1D]" },
  { icon: Target, label: "Missions", desc: "Complete quests to unlock the next.", tint: "bg-primary-light", accent: "text-primary" },
  { icon: Trophy, label: "Badges", desc: "Collect achievements as you learn.", tint: "bg-lavender-light", accent: "text-lavender" },
  { icon: Star, label: "Levels", desc: "Climb from Beginner to Debugging Master.", tint: "bg-success-light", accent: "text-success" },
];

function Gamification() {
  return (
    <section
      id="gamification"
      aria-label="Rewards and progression"
      className="relative overflow-hidden bg-lavender-light py-24"
    >
      <Parallax offset={50} className="pointer-events-none absolute right-8 top-8 opacity-30">
        <Star size={120} className="text-lavender" aria-hidden="true" />
      </Parallax>
      <Parallax offset={-40} className="pointer-events-none absolute bottom-8 left-8 opacity-30">
        <Trophy size={100} className="text-lavender" aria-hidden="true" />
      </Parallax>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <RiseIn className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary/60">
            Rewards
          </p>
          <h2 className="mt-3 font-display text-3xl font-black text-navy sm:text-4xl">
            Every bug fixed is a new achievement.
          </h2>
          <p className="mt-3 text-navy/60">
            Learning feels like levelling up — mistakes are just XP waiting to
            happen.
          </p>
        </RiseIn>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {REWARDS.map((r, i) => {
            const Icon = r.icon;
            return (
              <RiseIn key={r.label} delay={i * 0.08}>
                <TiltCard className="h-full">
                  <div className="card h-full p-6 text-center transition-shadow duration-300 hover:shadow-lift">
                    <span
                      className={`mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full ${r.tint} transition-transform duration-300 hover:scale-110`}
                    >
                      <Icon size={30} className={r.accent} aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-display text-lg font-extrabold text-navy">
                      {r.label}
                    </h3>
                    <p className="mt-1.5 text-sm text-navy/60">{r.desc}</p>
                  </div>
                </TiltCard>
              </RiseIn>
            );
          })}
        </div>

        {/* Level path */}
        <RiseIn delay={0.2}>
          <div className="card mt-10 p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              {["Beginner Coder", "Code Explorer", "Bug Detective", "Debugging Master"].map(
                (lvl, i) => (
                  <div key={lvl} className="flex items-center gap-3">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-full text-sm font-black ${
                        i === 0
                          ? "bg-primary text-white"
                          : "bg-navy/5 text-navy/40"
                      }`}
                    >
                      {i + 1}
                    </span>
                    <span
                      className={`text-sm font-bold ${
                        i === 0 ? "text-navy" : "text-navy/40"
                      }`}
                    >
                      {lvl}
                    </span>
                    {i < 3 && (
                      <div className="mx-2 hidden h-0.5 w-10 rounded-full bg-navy/10 sm:block" aria-hidden="true" />
                    )}
                  </div>
                )
              )}
            </div>
          </div>
        </RiseIn>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Final CTA
// ---------------------------------------------------------------------------

function FinalCTA() {
  return (
    <section
      id="play"
      aria-label="Start playing"
      className="relative overflow-hidden bg-gradient-to-b from-cream to-[#DCD6FA] py-28"
    >
      {/* Decorative floating scene (CSS 3D, lightweight) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Parallax offset={30} className="absolute left-[12%] top-16">
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ repeat: Infinity, duration: 3.4, ease: "easeInOut" }}
            className="rounded-2xl bg-navy p-3 shadow-lift"
          >
            <span className="font-mono text-sm font-bold text-lavender">score += 1</span>
          </motion.div>
        </Parallax>
        <Parallax offset={-40} className="absolute right-[14%] top-24">
          <motion.div
            animate={{ y: [0, -10, 0], rotate: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2.8, delay: 0.5, ease: "easeInOut" }}
          >
            <div className="h-12 w-12 rounded-full bg-orange shadow-[0_0_0_6px_rgba(255,184,107,0.3)]">
              <div className="mx-auto mt-4 h-4 w-4 rounded-full bg-orange-light" />
            </div>
          </motion.div>
        </Parallax>
        <Parallax offset={20} className="absolute bottom-20 left-[20%]">
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 3, delay: 1, ease: "easeInOut" }}
          >
            <Bug size={36} className="text-primary/50" />
          </motion.div>
        </Parallax>
      </div>

      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
        <RiseIn>
          <h2 className="font-display text-4xl font-black text-navy sm:text-5xl">
            Your next adventure
            <br />
            is waiting!
          </h2>
          <p className="mx-auto mt-4 max-w-md text-lg font-medium text-navy/70">
            Discover bugs. Solve challenges. Become a coding hero.
          </p>
          <Link
            href="/home"
            className="btn-primary mt-9 inline-flex px-10 py-4 text-lg"
          >
            <Play size={20} fill="currentColor" aria-hidden="true" />
            Let&apos;s Play!
          </Link>
        </RiseIn>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Footer
// ---------------------------------------------------------------------------

function LandingFooter() {
  return (
    <footer className="bg-navy py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
        <div className="flex items-center gap-2.5">
          <Logo size={30} />
          <span className="font-display font-black text-white">ILMUplay</span>
        </div>
        <p className="text-xs font-semibold text-white/40">
          Play. Debug. Learn. Repeat. — for young coders everywhere.
        </p>
        <Link
          href="/home"
          className="text-xs font-bold text-lavender hover:text-white"
        >
          Enter ILMUplay
        </Link>
      </div>
    </footer>
  );
}
