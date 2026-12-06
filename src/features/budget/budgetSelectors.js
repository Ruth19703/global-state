
import { createSelector } from "@reduxjs/toolkit";
import { selectItineraryTotalCost } from "../itinerary/itinerarySelectors";

export const selectTotalBudget = (state) =>
  state.budget.totalBudget;

export const selectBudgetSpent = createSelector(
  [selectItineraryTotalCost],
  (spent) => spent
);

export const selectBudgetRemaining = createSelector(
  [selectTotalBudget, selectBudgetSpent],
  (budget, spent) => budget - spent
);

export const selectBudgetUsagePercentage = createSelector(
  [selectTotalBudget, selectBudgetSpent],
  (budget, spent) => {
    if (budget <= 0) {
      return spent > 0 ? 100 : 0;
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
  (budget, spent, remaining, percentage, isOverBudget) => ({
    budget,
    spent,
    remaining,
    percentage,
    isOverBudget,
  })
);
