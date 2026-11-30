"use client";

import Link from "next/link";
import {
  Zap,
  Target,
  Gamepad2,
  TrendingUp,
  Flame,
  ArrowRight,
  Trophy,
  Compass,
  Play,
} from "lucide-react";
import { useProgress } from "@/lib/progress-store";
import {
  games,
  getGame,
  getMission,
  missions,
  conceptLabels,
  achievements,
} from "@/lib/game-data";
import { GameArt, AchievementIcon, MentorMascot } from "@/components/artwork";
import {
  ProgressBar,
  SectionTitle,
  DifficultyBadge,
  EmptyState,
} from "@/components/ui";

export default function DashboardPage() {
  const {
    student,
    progress,
    completedCount,
    gamesExplored,
    levelInfo,
    conceptMastery,
    unlockedAchievements,
    lastMissionId,
  } = useProgress();

  const lastMission = lastMissionId ? getMission(lastMissionId) : null;
  const nextMission =
    missions.find(
      (m) =>
        progress[m.id]?.status === "in-progress" ||
        progress[m.id]?.status === "available"
    ) ?? null;
  const continueMission = lastMission ?? nextMission;
  const continueGame = continueMission ? getGame(continueMission.gameId) : null;

  const dailyChallenge =
    continueMission && continueGame
      ? {
          gameId: continueGame.id,
          missionId: continueMission.id,
          title: "Daily Challenge",
          question: `Can you fix the bug in "${continueMission.title}" and pass the test?`,
        }
      : null;

  const stats = [
    {
      icon: Zap,
      label: "Total XP",
      value: student.xp,
      color: "text-[#C77A1D]",
      bg: "bg-orange-light",
    },
    {
      icon: Target,
      label: "Missions Completed",
      value: `${completedCount}/${missions.length}`,
      color: "text-success",
      bg: "bg-success-light",
    },
    {
      icon: Gamepad2,
      label: "Games Explored",
      value: gamesExplored,
      color: "text-primary",
      bg: "bg-primary-light",
    },
    {
      icon: TrendingUp,
      label: "Learning Level",
      value: levelInfo.current,
      color: "text-lavender",
      bg: "bg-lavender-light",
    },
    {
      icon: Flame,
      label: "Learning Streak",
      value: `${student.streak} day${student.streak === 1 ? "" : "s"}`,
      color: "text-error",
      bg: "bg-error-light",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Greeting banner */}
      <section className="relative overflow-hidden rounded-3xl bg-navy px-6 py-8 text-white sm:px-8 sm:py-10">
        <div className="pointer-events-none absolute -right-6 -top-6 opacity-20">
          <GameArt thumbnail="wau" className="h-44 w-72 rotate-6" />
        </div>
        <h1 className="relative max-w-xl text-2xl sm:text-3xl">
          Hey, {student.name}! Ready for another adventure?
        </h1>
        <p className="relative mt-2 max-w-lg text-sm font-medium text-white/70">
          Fly the wau, find the sneaky bugs, fix the code and level up your
          debugging superpowers.
        </p>
        <div className="relative mt-5 flex flex-wrap items-center gap-3">
          {continueMission && continueGame ? (
            <Link
              href={`/play/${continueGame.id}/${continueMission.id}`}
              className="btn bg-orange px-5 py-2.5 text-sm text-navy hover:brightness-105 active:scale-[0.97]"
            >
              <Play size={16} fill="currentColor" aria-hidden="true" />
              Continue Mission {String(continueMission.order).padStart(2, "0")}
            </Link>
          ) : (
            <Link href="/games" className="btn-primary px-5 py-2.5 text-sm">
              <Gamepad2 size={16} aria-hidden="true" />
              Explore Games
            </Link>
          )}
          <Link
            href="/progress"
            className="btn border-2 border-white/25 px-5 py-2.5 text-sm text-white hover:bg-white/10"
          >
            View My Progress
          </Link>
        </div>
      </section>

      {/* A. Student statistics */}
      <section aria-label="Your statistics">
        <SectionTitle>Your Stats</SectionTitle>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="card flex flex-col gap-2 p-4">
                <span className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ${stat.bg}`}>
                  <Icon size={18} className={stat.color} aria-hidden="true" />
                </span>
                <p className="font-display text-lg font-extrabold text-navy">
                  {stat.value}
                </p>
                <p className="text-xs font-semibold text-navy/50">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* B. Continue learning + C. Daily challenge */}
      <section className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <SectionTitle>Continue Learning</SectionTitle>
          {continueMission && continueGame ? (
            <div className="card flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
              <div className="w-full overflow-hidden rounded-2xl sm:w-56">
                <GameArt thumbnail={continueGame.thumbnail} className="h-32 w-full object-cover" />
              </div>
              <div className="flex-1">
                <p className="text-xs font-bold uppercase tracking-wide text-primary/70">
                  {continueGame.title}
                </p>
                <h3 className="mt-0.5 text-lg text-navy">
                  Mission {String(continueMission.order).padStart(2, "0")} —{" "}
                  {continueMission.title}
                </h3>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <DifficultyBadge difficulty={continueMission.difficulty} />
                  <span className="rounded-full bg-lavender-light px-3 py-1 text-xs font-bold text-primary">
                    {conceptLabels[continueMission.programmingConcept]}
                  </span>
                </div>
                <ProgressBar
                  percent={
                    progress[continueMission.id]?.status === "completed"
                      ? 100
                      : progress[continueMission.id]?.attempts > 0
                        ? 40
                        : 0
                  }
                  label="Mission progress"
                  className="mt-3"
                />
                <Link
                  href={`/play/${continueGame.id}/${continueMission.id}`}
                  className="btn-primary mt-4 px-5 py-2 text-sm"
                >
                  Continue <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
          ) : (
            <EmptyState
              title="No mission in progress"
              description="Pick a game from the library to start your first debugging adventure."
              icon={<Compass size={36} className="text-primary/50" />}
            />
          )}
        </div>

        {/* C. Daily challenge */}
        <div>
          <SectionTitle>Daily Challenge</SectionTitle>
          <div className="card relative flex h-full flex-col gap-3 overflow-hidden bg-gradient-to-br from-lavender-light to-white p-5">
            <div className="flex items-center gap-2">
              <Flame size={18} className="text-orange" aria-hidden="true" />
              <p className="text-xs font-bold uppercase tracking-wide text-navy/50">
                Today&apos;s quest
              </p>
            </div>
            <p className="font-display text-lg font-bold text-navy">
              {dailyChallenge?.question ?? "All missions complete — you debugging legend!"}
            </p>
            <p className="text-sm text-navy/60">
              Fix the bug, run the game and pass the validation test to earn XP.
            </p>
            {dailyChallenge && (
              <Link
                href={`/studio/${dailyChallenge.gameId}/${dailyChallenge.missionId}`}
                className="btn-primary mt-auto w-fit px-4 py-2 text-sm"
              >
                Take the challenge <ArrowRight size={15} aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* D. Learning journey */}
      <section aria-label="My learning journey">
        <SectionTitle>My Learning Journey</SectionTitle>
        <div className="card p-5">
          <div className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {(Object.keys(conceptMastery) as Array<keyof typeof conceptMastery>).map(
              (concept) => (
                <ProgressBar
                  key={concept}
                  percent={conceptMastery[concept]}
                  label={conceptLabels[concept]}
                  color={conceptMastery[concept] === 100 ? "success" : "primary"}
                />
              )
            )}
          </div>
          <p className="mt-4 text-xs font-semibold text-navy/50">
            Progress grows as you complete missions that use each concept.
          </p>
        </div>
      </section>

      {/* E. Achievements + F. Explore games */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div>
          <SectionTitle
            action={
              <Link href="/achievements" className="btn-ghost px-3 py-1.5 text-xs">
                View all <ArrowRight size={14} aria-hidden="true" />
              </Link>
            }
          >
            Achievements
          </SectionTitle>
          <div className="card grid grid-cols-3 gap-3 p-5 sm:grid-cols-4">
            {unlockedAchievements.length === 0 && (
              <p className="col-span-4 py-4 text-center text-sm text-navy/50">
                Complete your first mission to unlock badges!
              </p>
            )}
            {unlockedAchievements.slice(0, 4).map((id) => {
              const ach = achievements.find((a) => a.id === id);
              if (!ach) return null;
              return (
                <div
                  key={id}
                  className="flex flex-col items-center gap-1.5 rounded-2xl bg-lavender-light p-3 text-center"
                  title={ach.description}
                >
                  <AchievementIcon icon={ach.icon} />
                  <p className="text-[11px] font-bold leading-tight text-navy">
                    {ach.name}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div>
          <SectionTitle
            action={
              <Link href="/games" className="btn-ghost px-3 py-1.5 text-xs">
                All games <ArrowRight size={14} aria-hidden="true" />
              </Link>
            }
          >
            Explore Games
          </SectionTitle>
          <div className="grid gap-4">
            {games.map((game) => {
              const done = game.missionIds.filter(
                (id) => progress[id]?.status === "completed"
              ).length;
              const percent = Math.round(
                (done / game.missionIds.length) * 100
              );
              return (
                <Link
                  key={game.id}
                  href={`/games/${game.id}`}
                  className="card group flex items-center gap-4 p-4 transition-transform hover:-translate-y-0.5 hover:shadow-lift"
                >
                  <div className="h-20 w-32 shrink-0 overflow-hidden rounded-2xl">
                    <GameArt
                      thumbnail={game.thumbnail}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-base font-extrabold text-navy">
                      {game.title}
                    </p>
                    <p className="truncate text-xs text-navy/60">{game.tagline}</p>
                    <ProgressBar percent={percent} className="mt-2" color="lavender" />
                  </div>
                  <Trophy
                    size={18}
                    className={percent === 100 ? "text-orange" : "text-navy/20"}
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mentor teaser */}
      <section className="card flex flex-col items-center gap-4 bg-navy p-6 text-white sm:flex-row">
        <MentorMascot size={56} />
        <div className="flex-1">
          <h3 className="text-base">Stuck on a tricky bug?</h3>
          <p className="mt-1 text-sm text-white/70">
            ILMU Mentor gives you friendly hints — one step at a time, never the
            whole answer. Find it inside every mission&apos;s Studio.
          </p>
        </div>
        {continueMission && (
          <Link
            href={`/studio/wau-adventure/${continueMission.id}`}
            className="btn bg-orange px-4 py-2 text-sm text-navy hover:brightness-105"
          >
            Ask the Mentor
          </Link>
        )}
      </section>
    </div>
  );
}
