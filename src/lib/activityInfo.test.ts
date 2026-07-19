import { describe, expect, test } from "bun:test";
import { ACTIVITIES, activityInfo } from "./activityInfo";
import { ACTIVITY_KEYS } from "./session";

describe("ACTIVITIES", () => {
  test("covers every activity key, in order, exactly once", () => {
    expect(ACTIVITIES.map((a) => a.key)).toEqual([...ACTIVITY_KEYS]);
  });

  test("numbers 1 through 9 in order", () => {
    expect(ACTIVITIES.map((a) => a.number)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  });

  test("every entry has a non-empty title", () => {
    for (const info of ACTIVITIES) {
      expect(info.title.length).toBeGreaterThan(0);
    }
  });
});

describe("activityInfo", () => {
  test("looks up every activity key", () => {
    for (const key of ACTIVITY_KEYS) {
      expect(activityInfo(key).key).toBe(key);
    }
  });
});
