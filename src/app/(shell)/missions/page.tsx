"use client";

import Link from "next/link";
import { Lock, CheckCircle2, PlayCircle, ChevronRight } from "lucide-react";
import { games, getMissionsForGame, conceptLabels } from "@/lib/game-data";
import { useProgress } from "@/lib/progress-store";
import { DifficultyBadge, SectionTitle } from "@/components/ui";

export default function MyMissionsPage() {
  const { progress, lastMissionId } = useProgress();

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-2xl sm:text-3xl">My Missions</h1>
        <p className="mt-1 text-sm text-navy/60">
          Every mission across your games, and what it takes to unlock the next
          one.
        </p>
      </header>

      {games.map((game) => {
        const gameMissions = getMissionsForGame(game.id);
        return (
          <section key={game.id} aria-label={`Missions for ${game.title}`}>
            <SectionTitle
              action={
                <Link
                  href={`/games/${game.id}`}
                  className="btn-ghost px-3 py-1.5 text-xs"
                >
                  Mission map <ChevronRight size={14} aria-hidden="true" />
                </Link>
              }
            >
              {game.title}
            </SectionTitle>
            <div className="space-y-3">
              {gameMissions.map((mission) => {
                const mp = progress[mission.id];
                const status = mp?.status ?? "locked";
                const isCurrent = lastMissionId === mission.id;
                return (
                  <div
                    key={mission.id}
                    className={`card flex flex-col gap-3 p-4 sm:flex-row sm:items-center ${
                      isCurrent ? "border-primary/40 ring-2 ring-primary/15" : ""
                    } ${
                      status === "locked" ? "opacity-70" : ""
                    }`}
                  >
                    <span
                      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white ${
                        status === "completed"
                          ? "bg-success"
                          : status === "in-progress"
                            ? "bg-orange"
                            : status === "available"
                              ? "bg-primary"
                              : "bg-navy/20"
                      }`}
                      aria-hidden="true"
                    >
                      {status === "completed" ? (
                        <CheckCircle2 size={20} />
                      ) : status === "locked" ? (
                        <Lock size={18} />
                      ) : (
                        <PlayCircle size={20} />
                      )}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-navy/40">
                          Mission {String(mission.order).padStart(2, "0")}
                        </p>
                        <span className="rounded-full bg-lavender-light px-2.5 py-0.5 text-[10px] font-bold text-primary">
                          {conceptLabels[mission.programmingConcept]}
                        </span>
                        <DifficultyBadge difficulty={mission.difficulty} />
                      </div>
                      <h3 className="mt-0.5 text-base text-navy">
                        {mission.title}
                        {isCurrent && (
                          <span className="ml-2 rounded-full bg-primary-light px-2 py-0.5 text-[10px] font-bold text-primary">
                            Continue here
                          </span>
                        )}
                      </h3>
                      <p className="mt-0.5 line-clamp-1 text-xs text-navy/60">
                        {status === "locked"
                          ? "Complete the previous mission to unlock."
                          : mission.description}
                      </p>
                      {mp && status !== "locked" && (
                        <div className="mt-2 flex flex-wrap gap-4 text-[11px] font-bold text-navy/50">
                          <span>Attempts: {mp.attempts}</span>
                          <span>Hints used: {mp.hintsUsed}</span>
                          {mp.completedAt && (
                            <span className="text-success">
                              Completed{" "}
                              {new Date(mp.completedAt).toLocaleDateString()}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                    {status === "locked" ? (
                      <span className="text-xs font-bold text-navy/40">
                        Locked
                      </span>
                    ) : (
                      <Link
                        href={
                          status === "in-progress"
                            ? `/studio/${game.id}/${mission.id}`
                            : `/play/${game.id}/${mission.id}`
                        }
                        className={`btn px-5 py-2 text-sm ${
                          status === "completed"
                            ? "btn-secondary"
                            : "btn-primary"
                        }`}
                      >
                        {status === "completed" ? "Replay" : status === "in-progress" ? "Back to Studio" : "Play"}
                      </Link>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
