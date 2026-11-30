"use client";

import { Lock } from "lucide-react";
import { achievements } from "@/lib/game-data";
import { useProgress } from "@/lib/progress-store";
import { AchievementIcon } from "@/components/artwork";

export default function AchievementsPage() {
  const { unlockedAchievements } = useProgress();

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-2xl sm:text-3xl">Achievements</h1>
        <p className="mt-1 text-sm text-navy/60">
          Collect badges as you debug your way to mastery.{" "}
          {unlockedAchievements.length}/{achievements.length} unlocked.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {achievements.map((ach) => {
          const unlocked = unlockedAchievements.includes(
            ach.id as (typeof unlockedAchievements)[number]
          );
          return (
            <div
              key={ach.id}
              className={`card flex items-center gap-4 p-5 ${
                unlocked
                  ? "border-orange/40 bg-gradient-to-br from-orange-light to-white"
                  : "opacity-75"
              }`}
              aria-label={`${ach.name} — ${unlocked ? "unlocked" : "locked"}`}
            >
              <div
                className={`inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl ${
                  unlocked ? "bg-white" : "bg-navy/5 grayscale"
                }`}
              >
                {unlocked ? (
                  <AchievementIcon icon={ach.icon} />
                ) : (
                  <Lock size={26} className="text-navy/30" aria-hidden="true" />
                )}
              </div>
              <div className="min-w-0">
                <h2 className="text-base text-navy">{ach.name}</h2>
                <p className="mt-0.5 text-xs text-navy/60">{ach.description}</p>
                <p
                  className={`mt-1.5 text-[11px] font-bold ${
                    unlocked ? "text-[#C77A1D]" : "text-navy/40"
                  }`}
                >
                  {unlocked ? "Unlocked!" : `How to unlock: ${ach.requirement}`}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
