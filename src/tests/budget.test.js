
import { describe, it, expect } from "vitest";

import budgetReducer, {
  budgetUpdated,
  budgetReset,
} from "../features/budget/budgetSlice";

import {
  selectBudgetSpent,
  selectBudgetRemaining,
  selectBudgetUsagePercentage,
  selectIsOverBudget,
  selectBudgetSummary,
} from "../features/budget/budgetSelectors";

const initialBudgetState = {
  totalBudget: 500000,
};

const createState = (budget, activities) => ({
  budget: {
    totalBudget: budget,
  },

  itinerary: {
    days: [
      {
        id: "day-1",
        title: "Day 1",
        notes: "",
        activities,
      },
    ],
  },
});

const activities = [
  { id: "1", name: "Kigali", cost: 100000 },
  { id: "2", name: "Musanze", cost: 50000 },
];

describe("budget reducer", () => {
  it("starts with a default budget of 500000 RWF", () => {
    expect(
      budgetReducer(undefined, { type: "unknown" })
    ).toEqual(initialBudgetState);
  });

  it("updates the total budget", () => {
    const state = budgetReducer(
      initialBudgetState,
      budgetUpdated(800000)
    );

    expect(state.totalBudget).toBe(800000);
  });

  it("does not accept a negative budget", () => {
    const state = budgetReducer(
      initialBudgetState,
      budgetUpdated(-1000)
    );

    expect(state.totalBudget).toBe(500000);
  });

  it("resets the budget", () => {
    const state = budgetReducer(
      { totalBudget: 900000 },
      budgetReset()
    );

    expect(state.totalBudget).toBe(500000);
  });
});

describe("budget selectors", () => {
  it("calculates total spending", () => {
    const state = createState(500000, activities);

    expect(selectBudgetSpent(state)).toBe(150000);
  });

  it("calculates remaining budget", () => {
    const state = createState(500000, activities);

    expect(selectBudgetRemaining(state)).toBe(350000);
  });

  it("calculates budget usage percentage", () => {
    const state = createState(500000, activities);

    expect(selectBudgetUsagePercentage(state)).toBe(30);
  });

  it("detects when the user is over budget", () => {
    const state = createState(100000, activities);

    expect(selectIsOverBudget(state)).toBe(true);
  });

  it("does not report over budget when expenses are within budget", () => {
    const state = createState(500000, activities);

    expect(selectIsOverBudget(state)).toBe(false);
  });

  it("returns a complete budget summary", () => {
    const state = createState(500000, activities);

    expect(selectBudgetSummary(state)).toEqual({
      budget: 500000,
      spent: 150000,
      remaining: 350000,
      percentage: 30,
      isOverBudget: false,
    });
  });

  it("handles a zero budget without dividing by zero", () => {
    const state = createState(0, []);

    expect(selectBudgetUsagePercentage(state)).toBe(0);
  });
});
