import { createAsyncThunk } from "@reduxjs/toolkit";
import { createBookingRequest } from "../../api/bookingApi";

export const submitBooking = createAsyncThunk(
  "booking/submitBooking",
  async (bookingDetails, { rejectWithValue }) => {
    try {
      const response = await createBookingRequest(bookingDetails);
      return response;
    } catch (error) {
      return rejectWithValue(
        error.message || "Unable to complete your booking."
      );
    }
  }
);