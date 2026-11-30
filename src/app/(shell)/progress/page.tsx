"use client";

import { missions, conceptLabels } from "@/lib/game-data";
import { useProgress } from "@/lib/progress-store";
import { ProgressBar, SectionTitle } from "@/components/ui";
import { Zap, Target, TrendingUp, Lightbulb, RotateCcw } from "lucide-react";

export default function ProgressPage() {
  const {
    student,
    progress,
    completedCount,
    levelInfo,
    conceptMastery,
    unlockedAchievements,
    resetAllProgress,
  } = useProgress();

  const totalHints = missions.reduce(
    (sum, m) => sum + (progress[m.id]?.hintsUsed ?? 0),
    0
  );

  const stats = [
    { icon: Target, label: "Missions Completed", value: `${completedCount}/${missions.length}` },
    { icon: Zap, label: "Total XP", value: student.xp },
    { icon: TrendingUp, label: "Current Level", value: levelInfo.current },
    { icon: Lightbulb, label: "Hints Used", value: totalHints },
  ];

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl">My Progress</h1>
          <p className="mt-1 text-sm text-navy/60">
            Your real learning analytics — every number comes from your actual
            mission activity.
          </p>
        </div>
        <button
          onClick={() => {
            if (
              window.confirm(
                "Reset all progress, XP and achievements? This cannot be undone."
              )
            ) {
              resetAllProgress();
            }
          }}
          className="btn-secondary px-4 py-2 text-xs"
        >
          <RotateCcw size={13} aria-hidden="true" /> Reset demo progress
        </button>
      </header>

      {/* Summary stats */}
      <section aria-label="Summary statistics">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {stats.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.label} className="card p-4">
                <Icon size={18} className="text-primary" aria-hidden="true" />
                <p className="mt-2 font-display text-lg font-extrabold text-navy">
                  {s.value}
                </p>
                <p className="text-xs font-semibold text-navy/50">{s.label}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Level progress */}
      <section className="card p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-lg">Level Journey</h2>
          <span className="text-xs font-bold text-navy/50">
            {levelInfo.next
              ? `${levelInfo.percent}% towards ${levelInfo.next}`
              : "Max level!"}
          </span>
        </div>
        <ProgressBar percent={levelInfo.percent} className="mt-3" />
        <div className="mt-3 flex flex-wrap gap-2 text-xs font-bold">
          {[
            { lvl: "Beginner Coder", minXp: 0 },
            { lvl: "Code Explorer", minXp: 150 },
            { lvl: "Bug Detective", minXp: 350 },
            { lvl: "Debugging Master", minXp: 600 },
          ].map(({ lvl, minXp }) => (
            <span
              key={lvl}
              className={`rounded-full px-3 py-1 ${
                student.xp >= minXp
                  ? "bg-success-light text-success"
                  : "bg-navy/5 text-navy/40"
              }`}
            >
              {lvl}
            </span>
          ))}
        </div>
      </section>

      {/* Concept mastery */}
      <section aria-label="Concept mastery">
        <SectionTitle>Concept Mastery</SectionTitle>
        <div className="card grid gap-x-8 gap-y-4 p-5 sm:grid-cols-2">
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
      </section>

      {/* Mission history */}
      <section aria-label="Mission history">
        <SectionTitle>Mission History</SectionTitle>
        <div className="card overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-navy/10 text-xs font-bold uppercase tracking-wide text-navy/50">
                <th className="px-4 py-3">Mission</th>
                <th className="px-4 py-3">Concept</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Attempts</th>
                <th className="px-4 py-3">Hints</th>
                <th className="px-4 py-3">XP</th>
                <th className="px-4 py-3">Completed</th>
              </tr>
            </thead>
            <tbody>
              {missions.map((m) => {
                const mp = progress[m.id];
                return (
                  <tr key={m.id} className="border-b border-navy/5 last:border-0">
                    <td className="px-4 py-3 font-semibold text-navy">
                      {String(m.order).padStart(2, "0")} · {m.title}
                    </td>
                    <td className="px-4 py-3 text-navy/70">
                      {conceptLabels[m.programmingConcept]}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
                          mp?.status === "completed"
                            ? "bg-success-light text-success"
                            : mp?.status === "in-progress"
                              ? "bg-orange-light text-[#C77A1D]"
                              : mp?.status === "available"
                                ? "bg-primary-light text-primary"
                                : "bg-navy/5 text-navy/40"
                        }`}
                      >
                        {mp?.status ?? "locked"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-navy/70">{mp?.attempts ?? 0}</td>
                    <td className="px-4 py-3 text-navy/70">{mp?.hintsUsed ?? 0}</td>
                    <td className="px-4 py-3 font-bold text-[#C77A1D]">
                      {mp?.xpEarned ?? 0}
                    </td>
                    <td className="px-4 py-3 text-navy/70">
                      {mp?.completedAt
                        ? new Date(mp.completedAt).toLocaleDateString()
                        : "—"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Achievements summary */}
      <section aria-label="Achievements summary">
        <SectionTitle>Achievements ({unlockedAchievements.length} unlocked)</SectionTitle>
        <div className="card p-5">
          {unlockedAchievements.length === 0 ? (
            <p className="text-sm text-navy/60">
              No badges yet — complete your first mission to start the
              collection!
            </p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {unlockedAchievements.map((id) => (
                <span
                  key={id}
                  className="rounded-full bg-lavender-light px-3 py-1.5 text-xs font-bold text-primary"
                >
                  {id}
                </span>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
