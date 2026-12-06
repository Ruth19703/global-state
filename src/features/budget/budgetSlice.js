
import { createSlice } from "@reduxjs/toolkit";
import { sessionEnded } from "../../app/sessionActions";

const initialState = {
  totalBudget: 500000,
};

const budgetSlice = createSlice({
  name: "budget",
  initialState,

  reducers: {
    budgetUpdated(state, action) {
      const amount = Number(action.payload);

      if (Number.isFinite(amount) && amount >= 0) {
        state.totalBudget = amount;
      }
    },

    budgetReset(state) {
      state.totalBudget = initialState.totalBudget;
    },
  },

  extraReducers: (builder) => {
    builder.addCase(sessionEnded, () => initialState);
  },
});

export const {
  budgetUpdated,
  budgetReset,
} = budgetSlice.actions;

export default budgetSlice.reducer;
