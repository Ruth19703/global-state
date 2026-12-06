
import { createSlice, nanoid } from "@reduxjs/toolkit";
import { sessionEnded } from "../../app/sessionActions";

const initialState = {
  days: [
    {
      id: "day-1",
      title: "Day 1",
      notes: "",
      activities: [],
    },
  ],
};

const itinerarySlice = createSlice({
  name: "itinerary",
  initialState,

  reducers: {
    dayAdded: {
      reducer(state, action) {
        state.days.push(action.payload);
      },

      prepare() {
        return {
          payload: {
            id: nanoid(),
            title: "New day",
            notes: "",
            activities: [],
          },
        };
      },
    },

    dayTitleUpdated(state, action) {
      const { dayId, title } = action.payload;

      const day = state.days.find((item) => item.id === dayId);

      if (day) {
        day.title = title;
      }
    },

    dayRemoved(state, action) {
      if (state.days.length <= 1) return;

      state.days = state.days.filter(
        (day) => day.id !== action.payload
      );
    },

    dayNotesUpdated(state, action) {
      const day = state.days.find(
        (item) => item.id === action.payload.dayId
      );

      if (day) {
        day.notes = action.payload.notes;
      }
    },

    activityAdded: {
      reducer(state, action) {
        const { dayId, activity } = action.payload;

        const day = state.days.find(
          (item) => item.id === dayId
        );

        if (!day) return;

        day.activities.push(activity);
      },

      prepare(dayId, destination) {
        return {
          payload: {
            dayId,
            activity: {
              id: nanoid(),
              destinationId: destination.id,
              name: destination.name,
              description: destination.description || "",
              type: destination.type || "Activity",
              region: destination.region || "",
              cost: Number(destination.cost) || 0,
              image: destination.image || "",
              notes: "",
            },
          },
        };
      },
    },

    activityRemoved(state, action) {
      const { dayId, activityId } = action.payload;

      const day = state.days.find(
        (item) => item.id === dayId
      );

      if (!day) return;

      day.activities = day.activities.filter(
        (activity) => activity.id !== activityId
      );
    },

    activityNotesUpdated(state, action) {
      const { dayId, activityId, notes } = action.payload;

      const day = state.days.find(
        (item) => item.id === dayId
      );

      if (!day) return;

      const activity = day.activities.find(
        (item) => item.id === activityId
      );

      if (activity) {
        activity.notes = notes;
      }
    },

    activityMovedToDay(state, action) {
      const { fromDayId, toDayId, activityId } = action.payload;

      if (fromDayId === toDayId) return;

      const sourceDay = state.days.find(
        (day) => day.id === fromDayId
      );

      const targetDay = state.days.find(
        (day) => day.id === toDayId
      );

      if (!sourceDay || !targetDay) return;

      const activityIndex = sourceDay.activities.findIndex(
        (activity) => activity.id === activityId
      );

      if (activityIndex === -1) return;

      const [activity] = sourceDay.activities.splice(
        activityIndex,
        1
      );

      targetDay.activities.push(activity);
    },

    activityReordered(state, action) {
      const { dayId, activityId, direction } = action.payload;

      const day = state.days.find(
        (item) => item.id === dayId
      );

      if (!day) return;

      const currentIndex = day.activities.findIndex(
        (activity) => activity.id === activityId
      );

      if (currentIndex === -1) return;

      const nextIndex =
        direction === "up"
          ? currentIndex - 1
          : currentIndex + 1;

      if (
        nextIndex < 0 ||
        nextIndex >= day.activities.length
      ) {
        return;
      }

      const [activity] = day.activities.splice(
        currentIndex,
        1
      );

      day.activities.splice(nextIndex, 0, activity);
    },
  },

  extraReducers: (builder) => {
    builder.addCase(sessionEnded, () => initialState);
  },
});

export const {
  dayAdded,
  dayTitleUpdated,
  dayRemoved,
  dayNotesUpdated,
  activityAdded,
  activityRemoved,
  activityNotesUpdated,
  activityMovedToDay,
  activityReordered,
} = itinerarySlice.actions;

export default itinerarySlice.reducer;
