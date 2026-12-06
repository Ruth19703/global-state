import { createSelector } from "@reduxjs/toolkit";

export const selectBookingState = (state) => state.booking;

export const selectTravellerDetails = createSelector(
  [selectBookingState],
  (booking) => booking.traveller
);

export const selectBookingStatus = createSelector(
  [selectBookingState],
  (booking) => booking.status
);

export const selectBookingReference = createSelector(
  [selectBookingState],
  (booking) => booking.bookingReference
);

export const selectBookingError = createSelector(
  [selectBookingState],
  (booking) => booking.error
);

export const selectBookingDetails = createSelector(
  [selectBookingState],
  (booking) => booking.bookingDetails
);

export const selectIsBookingSubmitting = createSelector(
  [selectBookingStatus],
  (status) => status === "submitting"
);

export const selectIsBookingSuccessful = createSelector(
  [selectBookingStatus],
  (status) => status === "succeeded"
);