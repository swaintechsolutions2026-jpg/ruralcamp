import { describe, expect, it } from "vitest";
import { findProduct, isUpcoming, GROUP_TOURS } from "./catalog";
import { quote } from "./pricing";

const get = (s: string) => findProduct(s)!;

describe("booking rules", () => {
  it("tours: 30% advance — ₹6,500 → ₹1,950 advance, ₹4,550 balance", () => {
    const q = quote(get("koraput-deluxe-13-nov-2026"), "ex-bbsr", 1);
    expect(q).toMatchObject({ totalPaise: 650000, advancePaise: 195000, balancePaise: 455000 });
  });

  it("8-person private rate is not applied to a group of 5", () => {
    expect(quote(get("koraput-2-day-private"), "std-8", 5)).toHaveProperty("error");
    expect(quote(get("koraput-2-day-private"), "std-4", 5)).toMatchObject({ totalPaise: 5 * 350000 });
  });

  it("couple private tour is price on request", () => {
    expect(quote(get("koraput-2-day-private"), "couple", 2)).toMatchObject({ totalPaise: null });
  });

  it("Ramachandi is ₹600 per camp of 2 persons", () => {
    expect(quote(get("ramachandi-camping"), "per-camp", 3)).toMatchObject({ units: 2, totalPaise: 120000 });
  });

  it("stays: 40% advance — 4 campers at ₹500 → ₹2,000 total, ₹800 advance", () => {
    const q = quote(get("thuria-camp-ground-2"), "per-person", 4);
    expect(q).toMatchObject({ totalPaise: 200000, advancePaise: 80000, balancePaise: 120000, minApplied: false });
  });

  it("2-person and 3-person camps are ₹1,000 and ₹1,500 per camp", () => {
    expect(quote(get("rani-duduma-camping"), "camp-2", 4)).toMatchObject({ units: 2, totalPaise: 200000 });
    expect(quote(get("rani-duduma-camping"), "camp-3", 3)).toMatchObject({ units: 1, totalPaise: 150000 });
  });

  it("cottage is billed for a minimum of 7 persons (₹3,500 per room)", () => {
    const small = quote(get("thuria-rural-cottage-stay"), "cottage", 4);
    expect(small).toMatchObject({ units: 7, totalPaise: 350000, advancePaise: 140000, minApplied: true });
    const exact = quote(get("thuria-rural-cottage-stay"), "cottage", 7);
    expect(exact).toMatchObject({ units: 7, totalPaise: 350000, minApplied: false });
    const big = quote(get("thuria-rural-cottage-stay"), "cottage", 9);
    expect(big).toMatchObject({ units: 9, totalPaise: 450000, minApplied: false });
  });

  it("paused Talamali camping can no longer be booked", () => {
    expect(findProduct("talamali-valley-camping")).toBeUndefined();
  });

  it("completed or past departures are never upcoming", () => {
    const strangers = GROUP_TOURS.find((t) => t.slug === "strangers-tour-9-oct-2026")!;
    expect(isUpcoming(strangers, "2026-10-01")).toBe(false);
    expect(isUpcoming(get("koraput-deluxe-16-oct-2026"), "2026-10-17")).toBe(false);
    expect(isUpcoming(get("koraput-deluxe-16-oct-2026"), "2026-10-12")).toBe(true);
  });
});
