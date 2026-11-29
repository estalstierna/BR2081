// Patrol jobs on the duty board at Lambeth Station.
// Each job is an Ink knot in src/story/jobs.ink.
import type { GameState, Phase } from "../engine/types";

export interface Job {
  id: string; // Ink knot
  title: string;
  phases: Phase[];
  minRank?: number;
  /** Extra condition, e.g. story flags. */
  when?: (s: GameState) => boolean;
}

export const JOBS: Job[] = [
  { id: "job_pickpocket", title: "Theft at the Arches Market", phases: [0, 1] },
  { id: "job_domestic", title: "Disturbance in the Lower Marsh Stacks", phases: [0, 1, 2] },
  { id: "job_missing", title: "Missing person: Dev Kaur, 19", phases: [0, 1, 2] },
  { id: "job_eviction", title: "Escort duty: Meridian Housing", phases: [0, 1] },
  { id: "job_guild", title: "Assault in progress under the arches", phases: [1, 2] },
  { id: "job_knife", title: "Armed robbery, Arches Market", phases: [2, 3] },
  { id: "job_contraband", title: "Tip-off: smuggling at the River Steps", phases: [2, 3] },
  { id: "job_curfew", title: "Curfew patrol", phases: [3] },
];

/** Max jobs per day. */
export const JOBS_PER_DAY = 2;
/** Days before the same job can come up again. */
export const JOB_COOLDOWN = 4;

export function jobsToday(s: GameState) {
  return Object.keys(s.daily).filter((k) => k.startsWith("job.")).length;
}

export function availableJobs(s: GameState) {
  const log = s.jobs ?? {};
  return JOBS.filter(
    (j) =>
      j.phases.includes(s.phase) &&
      (j.minRank ?? 0) <= s.player.rank &&
      (!j.when || j.when(s)) &&
      (log[j.id] === undefined || s.day - log[j.id] >= JOB_COOLDOWN),
  );
}

/** Picks a job and records it. Returns the Ink knot, or undefined. */
export function takeJob(s: GameState, rand: () => number = Math.random): string | undefined {
  if (jobsToday(s) >= JOBS_PER_DAY) return undefined;
  const list = availableJobs(s);
  if (!list.length) return undefined;
  const job = list[Math.floor(rand() * list.length)];
  s.jobs = { ...(s.jobs ?? {}), [job.id]: s.day };
  s.daily[`job.${job.id}`] = true;
  return job.id;
}
