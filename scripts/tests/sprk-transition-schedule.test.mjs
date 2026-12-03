import assert from "node:assert/strict";
import { test } from "node:test";
import {
  getTransitionSchedule,
  nextTransitionRefresh,
} from "../../artifacts/skill-samurai/src/lib/sprk-transition-schedule.ts";

test("launch changes at Winnipeg midnight, not UTC midnight", () => {
  assert.equal(getTransitionSchedule(new Date("2026-12-04T05:59:59.999Z")).launched, false);
  assert.equal(getTransitionSchedule(new Date("2026-12-04T06:00:00.000Z")).launched, true);
});

test("East Kildonan notice remains through December 11 in Winnipeg", () => {
  assert.equal(
    getTransitionSchedule(new Date("2026-12-12T05:59:59.999Z")).showEastKildonanNotice,
    true,
  );
  assert.deepEqual(getTransitionSchedule(new Date("2026-12-12T06:00:00.000Z")), {
    launched: true,
    showEastKildonanNotice: false,
    showDecemberBreak: true,
  });
});

test("December break and credit panel disappears on January 4 in Winnipeg", () => {
  assert.equal(
    getTransitionSchedule(new Date("2027-01-04T05:59:59.999Z")).showDecemberBreak,
    true,
  );
  assert.deepEqual(getTransitionSchedule(new Date("2027-01-04T06:00:00.000Z")), {
    launched: true,
    showEastKildonanNotice: false,
    showDecemberBreak: false,
  });
});

test("prelaunch and future visits have the expected content", () => {
  assert.deepEqual(getTransitionSchedule(new Date("2026-12-02T12:00:00Z")), {
    launched: false,
    showEastKildonanNotice: true,
    showDecemberBreak: true,
  });
  assert.deepEqual(getTransitionSchedule(new Date("2028-07-01T12:00:00Z")), {
    launched: true,
    showEastKildonanNotice: false,
    showDecemberBreak: false,
  });
});

test("open pages refresh at each boundary without overflowing long timers", () => {
  assert.equal(nextTransitionRefresh(new Date("2026-12-04T05:59:59.000Z")), 1050);
  assert.equal(nextTransitionRefresh(new Date("2026-12-04T06:00:00.000Z")), 86_400_000);
  assert.equal(nextTransitionRefresh(new Date("2026-12-12T05:59:59.000Z")), 1050);
  assert.equal(nextTransitionRefresh(new Date("2027-01-04T05:59:59.000Z")), 1050);
  assert.equal(nextTransitionRefresh(new Date("2027-01-04T06:00:00.000Z")), null);
});
