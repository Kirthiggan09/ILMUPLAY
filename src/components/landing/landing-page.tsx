"use client";

import Link from "next/link";
import { useCallback, useMemo, useRef, useState } from "react";
import Editor from "@monaco-editor/react";
import { textToProgram, ParseError } from "@/lib/ir-compiler";
import { useReducedMotion } from "./hooks";
import {
  HeroWorld,
  DemoWorld,
  MissionPanorama,
  Wordmark,
} from "./illustrations";

// ---------------------------------------------------------------------------
// ILMUplay landing — screen-printed wau-poster direction.
// Parchment/forest/brick palette, condensed poster type, flat illustrations,
// one interactive debugging demo. No gradients, cards, pills or floats.
// ---------------------------------------------------------------------------

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-parchment text-ink">
      <PosterNav />
      <main>
        <HeroSection />
        <DebugSection />
        <WauAdventureSection />
      </main>
      <PosterFooter />
    </div>
  );
}

// ---------------------------------------------------------------------------
// Navigation: wordmark + Games + Play Now only.
// ---------------------------------------------------------------------------

function PosterNav() {
  return (
    <header className="sticky top-0 z-40 border-b-[3px] border-ink bg-parchment">
      <nav
        aria-label="Landing navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6"
      >
        <Link href="/" aria-label="ILMUplay home" className="shrink-0">
          <Wordmark className="h-9 w-auto" />
        </Link>
        <div className="flex items-center gap-2 sm:gap-6">
          <a
            href="#adventure"
            className="border-b-2 border-transparent px-2 py-1 text-sm font-bold uppercase tracking-wide text-ink transition-colors hover:border-brick hover:text-brick"
          >
            Games
          </a>
          <Link
            href="/home"
            data-testid="play-now"
            className="border-[3px] border-ink bg-forest px-4 py-2 text-sm font-black uppercase tracking-wide text-parchment transition-colors hover:bg-parchment hover:text-forest sm:px-6"
          >
            Play Now
          </Link>
        </div>
      </nav>
    </header>
  );
}

// ---------------------------------------------------------------------------
// SECTION A — Hero: oversized headline left, illustrated world right.
// ---------------------------------------------------------------------------

function HeroSection() {
  return (
    <section
      id="top"
      aria-label="ILMUplay intro"
      className="relative border-b-[3px] border-ink"
    >
      {/* Offset ink block behind the art — poster layering, not a card */}
      <div className="mx-auto grid max-w-6xl grid-cols-1 lg:grid-cols-2">
        <div className="order-2 flex flex-col justify-center border-t-[3px] border-ink px-6 py-12 lg:order-1 lg:border-t-0 lg:py-24">
          <p className="mb-4 font-mono text-xs font-bold uppercase tracking-[0.35em] text-brick">
            An educational adventure
          </p>
          <h1
            className="font-poster text-[2.6rem] uppercase leading-[0.95] tracking-tight text-ink sm:text-6xl lg:text-[4.2rem]"
            style={{ textWrap: "balance" } as React.CSSProperties}
          >
            Don&apos;t just play the game.
            <br />
            <span className="text-brick">Learn to fix it.</span>
          </h1>
          <p className="mt-6 max-w-md text-base font-medium text-ink-soft sm:text-lg">
            A playground where every bug is a new adventure.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/demo"
              data-testid="enter-playground"
              className="border-[3px] border-ink bg-brick px-8 py-4 text-base font-black uppercase tracking-wide text-parchment transition-colors hover:bg-forest sm:px-10"
            >
              Enter the playground
            </Link>
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink-soft">
              No sign-up needed
            </span>
          </div>
        </div>
        <div className="relative order-1 p-4 sm:p-8 lg:order-2 lg:p-10">
          {/* Hard ink frame around the game world */}
          <div className="border-[3px] border-ink bg-ink">
            <div className="translate-x-[6px] translate-y-[6px]">
              <HeroWorld className="block h-auto w-full" />
            </div>
          </div>
          {/* Caption strip — game-cartridge label language */}
          <div className="mt-0 flex items-center justify-between border-[3px] border-t-0 border-ink bg-mustard px-4 py-2.5">
            <span className="font-mono text-xs font-black uppercase tracking-widest text-ink">
              WAU ADVENTURE — WORLD 1
            </span>
            <span className="font-mono text-xs font-bold text-ink-soft">
              5 MISSIONS
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// SECTION B — The debugging experience: playable demo + code editor.
// Split composition, no rounded cards.
// ---------------------------------------------------------------------------

const BROKEN_CODE = "function collectCoin() {\n    score += 0;\n}";

/** Runs the student's collectCoin against a score — the real IR. */
function runCollectCoin(code: string): number | "parse-error" {
  try {
    const program = textToProgram(code);
    let score = 0;
    const fn = program.functions.find((f) => f.name === "collectCoin");
    if (!fn) return 0;
    const exec = (stmts: { kind: string; target?: string; op?: string; value?: number; times?: number; body?: unknown[] }[]) => {
      for (const s of stmts) {
        if (s.kind === "assign" && s.target === "score") {
          if (s.op === "+=") score += s.value ?? 0;
          else if (s.op === "-=") score -= s.value ?? 0;
          else score = s.value ?? 0;
        } else if (s.kind === "repeat" && Array.isArray(s.body)) {
          for (let i = 0; i < (s.times ?? 0); i++) exec(s.body as typeof stmts);
        }
      }
    };
    exec(fn.body as Parameters<typeof exec>[0]);
    return score;
  } catch (e) {
    if (e instanceof ParseError) return "parse-error";
    return "parse-error";
  }
}

function DebugSection() {
  const [code, setCode] = useState(BROKEN_CODE);
  const [runs, setRuns] = useState(0);
  const [score, setScore] = useState(0);
  const [lastResult, setLastResult] = useState<
    { kind: "none" } | { kind: "bug" } | { kind: "win"; score: number } | { kind: "error"; message: string }
  >({ kind: "none" });
  const monacoRef = useRef<{ setValue: (v: string) => void } | null>(null);

  const parseError = useMemo(() => {
    try {
      textToProgram(code);
      return null;
    } catch (e) {
      return e instanceof ParseError ? e.message : "Can't read this code yet.";
    }
  }, [code]);

  const handleRun = useCallback(() => {
    setRuns((r) => r + 1);
    const result = runCollectCoin(code);
    if (result === "parse-error") {
      setLastResult({
        kind: "error",
        message: "Your code has a spelling or bracket problem — check the red marks.",
      });
      return;
    }
    if (result > 0) {
      setScore(result);
      setLastResult({ kind: "win", score: result });
    } else {
      setScore(0);
      setLastResult({ kind: "bug" });
    }
  }, [code]);

  const collected = runs > 0; // the demo coin flies off after each run

  return (
    <section
      id="debug"
      aria-label="The debugging experience"
      className="border-b-[3px] border-ink bg-forest text-parchment"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.35em] text-mustard">
              How it works
            </p>
            <h2 className="mt-3 font-poster text-3xl uppercase leading-none tracking-tight sm:text-5xl">
              Play it. Break it.
              <br />
              <span className="text-mustard">Fix it yourself.</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm font-medium text-parchment/70">
            This is a real mini-level. Collect the coin, watch the score, then
            repair the code and run it again.
          </p>
        </div>

        {/* Split composition: game left, editor right */}
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* GAME SIDE */}
          <div className="border-[3px] border-ink bg-ink">
            <div className="flex items-center justify-between border-b-[3px] border-ink bg-mustard px-4 py-2">
              <span className="font-mono text-xs font-black uppercase tracking-widest text-ink">
                GAME — WORLD 1
              </span>
              <span
                className="font-mono text-lg font-black text-ink"
                data-testid="poster-demo-score"
              >
                SCORE: {score}
              </span>
            </div>
            <DemoWorld collected={collected} scoreFlash={lastResult.kind === "win"} />
            {/* Verdict strip */}
            <div
              aria-live="polite"
              className={`border-t-[3px] border-ink px-4 py-3 font-mono text-sm font-bold ${
                lastResult.kind === "win"
                  ? "bg-mustard text-ink"
                  : lastResult.kind === "bug"
                    ? "bg-brick text-parchment"
                    : lastResult.kind === "error"
                      ? "bg-ink text-parchment"
                      : "bg-forest text-parchment/70"
              }`}
              data-testid="poster-demo-verdict"
            >
              {lastResult.kind === "none" && "// press RUN CODE to collect the coin"}
              {lastResult.kind === "bug" &&
                "// coin collected — score still 0. something is broken..."}
              {lastResult.kind === "win" &&
                `// score: ${lastResult.score} — you fixed it! every coin now counts.`}
              {lastResult.kind === "error" && `// ${lastResult.message}`}
            </div>
          </div>

          {/* EDITOR SIDE */}
          <div className="border-[3px] border-t-0 border-ink bg-ink lg:border-t-[3px] lg:border-l-0">
            <div className="flex items-center justify-between border-b-[3px] border-ink bg-forest px-4 py-2">
              <span className="font-mono text-xs font-black uppercase tracking-widest text-mustard">
                CODE — collectcoin.jswau
              </span>
              <button
                onClick={() => {
                  setCode(BROKEN_CODE);
                  monacoRef.current?.setValue(BROKEN_CODE);
                  setLastResult({ kind: "none" });
                  setScore(0);
                }}
                className="font-mono text-xs font-bold uppercase tracking-wide text-parchment/60 underline hover:text-mustard"
              >
                reset
              </button>
            </div>
            {/* Monaco: the same editor the platform uses */}
            <div className="h-[240px] sm:h-[280px]">
              <Editor
                height="100%"
                defaultLanguage="javascript"
                value={code}
                onChange={(v) => setCode(v ?? "")}
                onMount={(editor) => {
                  monacoRef.current = editor;
                }}
                theme="vs"
                options={{
                  fontSize: 15,
                  fontFamily: "var(--font-inter), monospace",
                  minimap: { enabled: false },
                  lineNumbers: "on",
                  scrollBeyondLastLine: false,
                  automaticLayout: true,
                  tabSize: 4,
                  padding: { top: 14 },
                  autoClosingBrackets: "never",
                  autoClosingQuotes: "never",
                  autoIndent: "keep",
                  wordWrap: "on",
                }}
                loading={
                  <div className="flex h-full items-center justify-center font-mono text-xs text-parchment/50">
                    loading editor…
                  </div>
                }
              />
            </div>
            {parseError && (
              <p className="border-t-[3px] border-ink bg-brick px-4 py-2 font-mono text-xs font-bold text-parchment" role="alert">
                {parseError}
              </p>
            )}
            <div className="border-t-[3px] border-ink bg-forest p-4">
              <button
                onClick={handleRun}
                data-testid="poster-run-code"
                className="w-full border-[3px] border-parchment bg-mustard px-6 py-3.5 font-poster text-lg uppercase tracking-wide text-ink transition-colors hover:bg-parchment sm:w-auto"
              >
                Run code
              </button>
              <p className="mt-3 font-mono text-xs text-parchment/60">
                tip: change one character —{" "}
                <span className="text-mustard">0</span> →{" "}
                <span className="text-mustard">1</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// SECTION C — Wau Adventure panorama with the five mission signposts.
// ---------------------------------------------------------------------------

function WauAdventureSection() {
  const reducedMotion = useReducedMotion();
  return (
    <section
      id="adventure"
      aria-label="Wau Adventure game"
      className="relative scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.35em] text-brick">
              Game 01
            </p>
            <h2 className="mt-3 font-poster text-3xl uppercase leading-none tracking-tight text-ink sm:text-5xl">
              Wau Adventure
            </h2>
            <p className="mt-3 max-w-sm text-sm font-medium text-ink-soft">
              Five bugs hide along the path. Fly the wau, find them, fix them.
            </p>
          </div>
          <Link
            href="/games/wau-adventure"
            data-testid="explore-missions"
            className="border-[3px] border-ink bg-forest px-8 py-4 text-base font-black uppercase tracking-wide text-parchment transition-colors hover:bg-brick"
          >
            Explore the missions
          </Link>
        </div>

        {/* The panoramic world */}
        <div className="border-[3px] border-ink bg-ink">
          <div className="translate-x-[6px] translate-y-[6px]">
            <MissionPanorama className="block h-auto w-full" />
          </div>
        </div>

        {/* Mission list strip beneath the panorama (accessible text) */}
        <ol className="mt-6 grid grid-cols-1 gap-0 border-[3px] border-ink sm:grid-cols-5">
          {[
            ["01", "The Missing Point", "VARIABLES"],
            ["02", "Wrong Direction", "OPERATORS"],
            ["03", "The Invisible Barrier", "CONDITIONS"],
            ["04", "Missing Obstacles", "LOOPS"],
            ["05", "Broken Special Power", "FUNCTIONS"],
          ].map(([n, title, concept], i) => (
            <li
              key={n}
              className={`flex items-center gap-3 px-4 py-3 ${
                i % 2 === 0 ? "bg-parchment" : "bg-[#EAE0CE]"
              } ${i > 0 ? "border-t-[3px] border-ink sm:border-t-0 sm:border-l-[3px]" : ""}`}
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-brick font-mono text-xs font-black text-parchment">
                {n}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-black uppercase text-ink">
                  {title}
                </p>
                <p className="font-mono text-[10px] font-bold tracking-wider text-ink-soft">
                  {concept}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <span hidden>{reducedMotion ? "reduced" : "normal"}</span>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Footer — one strip.
// ---------------------------------------------------------------------------

function PosterFooter() {
  return (
    <footer className="border-t-[3px] border-ink bg-ink text-parchment">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
        <span className="font-poster text-sm uppercase tracking-wide">
          ILMUplay
        </span>
        <span className="font-mono text-xs text-parchment/60">
          play · debug · learn · repeat
        </span>
        <Link
          href="/demo"
          className="font-mono text-xs font-bold uppercase tracking-wide text-mustard hover:text-parchment"
        >
          Try the demo level →
        </Link>
      </div>
    </footer>
  );
}
