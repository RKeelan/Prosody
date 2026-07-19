/**
 * Activity 7 (broad devices): the model answers for speaker, addressee, and
 * point of view, revealed side by side on commit.
 *
 * Vision.md requires these: the activity reveals model answers on commit, and
 * checks the learner's addressee against any apostrophe found in Activity 6. The
 * validator (`../validate`) reports a pack that has such an apostrophe, with
 * Activity 7 enabled, but lacks this section.
 */

import { z } from "zod";
import { nonEmptyString } from "./common";

export const BroadDevices = z.object({
  /** Model answer: who speaks. */
  speaker: nonEmptyString,
  /**
   * Model answer: to whom the poem is addressed. The validator doesn't compare it
   * with an Activity 6 apostrophe, because that takes a reading of the poem.
   */
  addressee: nonEmptyString,
  /** Model answer: what the point of view does for the poem. */
  pointOfView: nonEmptyString,
});
export type BroadDevices = z.infer<typeof BroadDevices>;
