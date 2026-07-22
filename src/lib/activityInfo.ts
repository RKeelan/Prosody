/**
 * Display metadata for the nine activities: their canonical number and title
 * (Vision.md's activity headings), which the activity nav shows.
 */

import type { ActiveActivities } from "./pack";
import { ACTIVITY_KEYS, type ActivityKey } from "./session";

/** One activity's nav metadata. */
export interface ActivityInfo {
  readonly key: ActivityKey;
  /** 1-based activity number, matching Vision.md's "Activity N" headings. */
  readonly number: number;
  /** Short title for the nav. */
  readonly title: string;
}

/**
 * Every activity, in {@link ACTIVITY_KEYS} order. Spelled out rather than
 * generated so each title reads naturally; a test guards that the keys and
 * numbering stay in step with {@link ACTIVITY_KEYS} as the pack schema grows.
 */
export const ACTIVITIES: readonly ActivityInfo[] = [
  { key: "readSilently", number: 1, title: "Read silently" },
  { key: "scansion", number: 2, title: "Read aloud" },
  { key: "pronouns", number: 3, title: "Pronouns and demonstratives" },
  { key: "sentences", number: 4, title: "Subject, verb, object" },
  { key: "glossary", number: 5, title: "Gloss the diction" },
  { key: "devices", number: 6, title: "Sentence-level devices" },
  { key: "broadDevices", number: 7, title: "Broad devices" },
  { key: "allusions", number: 8, title: "Chase the allusions" },
  { key: "argument", number: 9, title: "State the argument" },
];

// A Record, not a Map: ActivityKey is a closed union, so every key has an
// entry by construction and lookup needs no runtime undefined check.
const BY_KEY = Object.fromEntries(ACTIVITIES.map((info) => [info.key, info])) as Record<
  ActivityKey,
  ActivityInfo
>;

/** Look up one activity's display metadata by key. Every {@link ActivityKey} has an entry. */
export function activityInfo(key: ActivityKey): ActivityInfo {
  return BY_KEY[key];
}

/**
 * The enabled activities, in canonical order: the sequence the nav stepper walks.
 * A pack may switch activities off through its {@link ActiveActivities} flags, and
 * those drop out here so the stepper never offers one.
 */
export function enabledActivities(active: ActiveActivities): ActivityInfo[] {
  return ACTIVITIES.filter((info) => active[info.key]);
}

/**
 * The enabled activity one step from `current` in `direction` (−1 back, +1
 * forward), or null when there is none—`current` is the first or last enabled
 * activity. Disabled activities are stepped over, so the stepper lands only on
 * activities the pack has switched on.
 */
export function adjacentActivity(
  active: ActiveActivities,
  current: ActivityKey,
  direction: 1 | -1,
): ActivityKey | null {
  const enabled = enabledActivities(active);
  const index = enabled.findIndex((info) => info.key === current);
  if (index === -1) return null;
  return enabled[index + direction]?.key ?? null;
}
