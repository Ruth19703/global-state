
import { createSelector } from "@reduxjs/toolkit";

export const selectItineraryDays = (state) =>
  state.itinerary.days;

export const selectItineraryDayCount = createSelector(
  [selectItineraryDays],
  (days) => days.length
);

export const selectAllActivities = createSelector(
  [selectItineraryDays],
  (days) => days.flatMap((day) =>
    day.activities.map((activity) => ({
      ...activity,
      dayId: day.id,
      dayTitle: day.title,
    }))
  )
);

export const selectActivityCount = createSelector(
  [selectAllActivities],
  (activities) => activities.length
);

export const selectItineraryTotalCost = createSelector(
  [selectAllActivities],
  (activities) =>
    activities.reduce(
      (total, activity) => total + activity.cost,
      0
    )
);

export const selectActivitiesByDay = (dayId) =>
  createSelector(
    [selectItineraryDays],
    (days) =>
      days.find((day) => day.id === dayId)?.activities || []
  );
