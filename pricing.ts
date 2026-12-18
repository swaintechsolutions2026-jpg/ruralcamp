import type { PriceOption, Product } from "./catalog";

/** Advance for tours and packages. */
export const ADVANCE_RATE = 0.3;
/** Advance for camping and cottage stays (confirmed with the camp owner: 40%). */
export const STAY_ADVANCE_RATE = 0.4;

export const advanceRateFor = (product: Product): number =>
  product.type === "stay" ? STAY_ADVANCE_RATE : ADVANCE_RATE;

export const advanceLabel = (product: Product): string => `${Math.round(advanceRateFor(product) * 100)}%`;

export type Quote = {
  option: PriceOption;
  /** Billed units: persons, or camps. Never below the option's minimum billable units. */
  units: number;
  /** True when the guest booked for fewer persons than the minimum (e.g. cottage room of 7). */
  minApplied: boolean;
  advanceRate: number;
  totalPaise: number | null;
  advancePaise: number | null;
  balancePaise: number | null;
};

export type QuoteError = { error: string };

/** Options a group of this size may book (tiers never apply below their minimum). */
export function eligibleOptions(product: Product, travellers: number): PriceOption[] {
  return product.options.filter(
    (o) =>
      (o.minTravellers == null || travellers >= o.minTravellers) &&
      (o.maxTravellers == null || travellers <= o.maxTravellers),
  );
}

export function quote(product: Product, optionId: string, travellers: number): Quote | QuoteError {
  if (!Number.isInteger(travellers) || travellers < 1 || travellers > 100) {
    return { error: "Travellers must be between 1 and 100." };
  }
  const option = product.options.find((o) => o.id === optionId);
  if (!option) return { error: "Please choose a valid option." };
  if (!eligibleOptions(product, travellers).includes(option)) {
    return { error: "This rate isn't available for your group size." };
  }
  const advanceRate = advanceRateFor(product);
  const requested = option.unit === "camp" ? Math.ceil(travellers / (option.personsPerUnit ?? 1)) : travellers;
  const units = Math.max(requested, option.minBillableUnits ?? 0);
  const minApplied = units > requested;
  if (option.pricePaise == null) {
    return { option, units, minApplied, advanceRate, totalPaise: null, advancePaise: null, balancePaise: null };
  }
  const totalPaise = option.pricePaise * units;
  const advancePaise = Math.round(totalPaise * advanceRate);
  return { option, units, minApplied, advanceRate, totalPaise, advancePaise, balancePaise: totalPaise - advancePaise };
}
