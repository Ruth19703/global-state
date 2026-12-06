import { createSlice } from "@reduxjs/toolkit";
import { sessionEnded } from "../../app/sessionActions";

const initialState = {
  theme: "light",
  currency: "RWF",
};

const preferencesSlice = createSlice({
  name: "preferences",
  initialState,
  reducers: {
    themeChanged(state, action) {
      if (["light", "dark"].includes(action.payload)) {
        state.theme = action.payload;
      }
    },

    currencyChanged(state, action) {
      if (["RWF", "USD"].includes(action.payload)) {
        state.currency = action.payload;
      }
    },

    preferencesReset() {
      return initialState;
    },
  },

  extraReducers: (builder) => {
    builder.addCase(sessionEnded, () => initialState);
  },
});

export const {
  themeChanged,
  currencyChanged,
  preferencesReset,
} = preferencesSlice.actions;

export default preferencesSlice.reducer;