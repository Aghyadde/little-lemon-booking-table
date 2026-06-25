import { describe, expect, it } from "vitest";
import { initializeTimes, updateTimes } from "../bookingReducer.js";

describe("bookingReducer", () => {
  it("initializeTimes returns available times", () => {
    const times = initializeTimes();
    expect(Array.isArray(times)).toBe(true);
    expect(times.length).toBeGreaterThan(0);
  });

  it("updateTimes returns times for a selected date", () => {
    const times = updateTimes([], { type: "dateChanged", date: "2026-07-10" });
    expect(Array.isArray(times)).toBe(true);
    expect(times.length).toBeGreaterThan(0);
  });
});
