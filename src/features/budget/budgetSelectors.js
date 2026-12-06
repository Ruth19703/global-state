import { createSelector } from "@reduxjs/toolkit";
import { selectItineraryTotalCost } from "../itinerary/itinerarySelectors";

export const selectTotalBudget = (state) =>
  state.budget.totalBudget;

export const selectBudgetSpent = (state) =>
  selectItineraryTotalCost(state);

export const selectBudgetRemaining = createSelector(
  [selectTotalBudget, selectBudgetSpent],
  (budget, spent) => budget - spent
);

export const selectBudgetUsagePercentage = createSelector(
  [selectTotalBudget, selectBudgetSpent],
  (budget, spent) => {
    if (budget === 0) {
      return spent === 0 ? 0 : 100;
    }

    return Math.min((spent / budget) * 100, 100);
  }
);

export const selectIsOverBudget = createSelector(
  [selectTotalBudget, selectBudgetSpent],
  (budget, spent) => spent > budget
);

export const selectBudgetSummary = createSelector(
  [
    selectTotalBudget,
    selectBudgetSpent,
    selectBudgetRemaining,
    selectBudgetUsagePercentage,
    selectIsOverBudget,
  ],
  (totalBudget, spent, remaining, usagePercentage, isOverBudget) => ({
    totalBudget,
    spent,
    remaining,
    usagePercentage,
    isOverBudget,
  })
);