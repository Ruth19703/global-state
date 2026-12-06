
import { configureStore } from "@reduxjs/toolkit";

import itineraryReducer from "../features/itinerary/itinerarySlice";
import budgetReducer from "../features/budget/budgetSlice";
import bookingReducer from "../features/booking/bookingSlice";
import preferencesReducer from "../features/preferences/preferencesSlice";

import { loadPersistedState } from "./persistence";

export const store = configureStore({
  reducer: {
    itinerary: itineraryReducer,
    budget: budgetReducer,
    booking: bookingReducer,
    preferences: preferencesReducer,
  },

  preloadedState: loadPersistedState(),

  devTools: import.meta.env.DEV,
});

