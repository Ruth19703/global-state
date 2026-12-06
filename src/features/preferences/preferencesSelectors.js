
import { createSelector } from "@reduxjs/toolkit";

export const selectPreferencesState = (state) => state.preferences;

export const selectTheme = createSelector(
  [selectPreferencesState],
  (preferences) => preferences.theme
);

export const selectCurrency = createSelector(
  [selectPreferencesState],
  (preferences) => preferences.currency
);

export const selectPreferences = createSelector(
  [selectTheme, selectCurrency],
  (theme, currency) => ({
    theme,
    currency,
  })
);
