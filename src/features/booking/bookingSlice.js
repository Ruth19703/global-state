import { createSlice } from "@reduxjs/toolkit";
import { sessionEnded } from "../../app/sessionActions";
import { submitBooking } from "./bookingThunks";

const initialState = {
  traveller: {
    fullName: "",
    email: "",
    phone: "",
  },
  status: "idle",
  bookingReference: null,
  bookingDetails: null,
  error: null,
};

const bookingSlice = createSlice({
  name: "booking",
  initialState,

  reducers: {
    travellerDetailsUpdated(state, action) {
      state.traveller = {
        ...state.traveller,
        ...action.payload,
      };
    },

    bookingReset() {
      return initialState;
    },

    bookingErrorCleared(state) {
      state.error = null;
      state.status = "idle";
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(submitBooking.pending, (state) => {
        state.status = "submitting";
        state.error = null;
        state.bookingReference = null;
        state.bookingDetails = null;
      })

      .addCase(submitBooking.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.bookingReference = action.payload.bookingReference;
        state.bookingDetails = action.payload;
        state.error = null;
      })

      .addCase(submitBooking.rejected, (state, action) => {
        state.status = "failed";
        state.error =
          action.payload || "Unable to complete your booking.";
      })

      .addCase(sessionEnded, () => initialState);
  },
});

export const {
  travellerDetailsUpdated,
  bookingReset,
  bookingErrorCleared,
} = bookingSlice.actions;

export default bookingSlice.reducer;