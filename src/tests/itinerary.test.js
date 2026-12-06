
import { describe, it, expect } from "vitest";

import reducer, {
  dayAdded,
  dayRemoved,
  activityAdded,
  activityRemoved,
  activityReordered,
  activityMovedToDay,
  activityNotesUpdated,
} from "../features/itinerary/itinerarySlice";

import {
  selectActivityCount,
  selectItineraryTotalCost,
} from "../features/itinerary/itinerarySelectors";

import { sessionEnded } from "../app/sessionActions";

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

const destinationA = {
  id: "a",
  name: "Kigali",
  description: "Explore the city",
  type: "City",
  region: "Kigali",
  cost: 10000,
};

const destinationB = {
  id: "b",
  name: "Musanze",
  description: "Explore the mountains",
  type: "Nature",
  region: "Northern Province",
  cost: 20000,
};

describe("itinerary reducer", () => {
  it("starts with one itinerary day", () => {
    expect(reducer(undefined, { type: "unknown" })).toEqual(
      initialState
    );
  });

  it("adds a new day", () => {
    const state = reducer(initialState, dayAdded());

    expect(state.days).toHaveLength(2);
  });

  it("adds an activity to a day", () => {
    const state = reducer(
      initialState,
      activityAdded("day-1", destinationA)
    );

    expect(state.days[0].activities).toHaveLength(1);
    expect(state.days[0].activities[0].name).toBe("Kigali");
  });

  it("removes an activity", () => {
    const added = reducer(
      initialState,
      activityAdded("day-1", destinationA)
    );

    const activityId = added.days[0].activities[0].id;

    const state = reducer(
      added,
      activityRemoved({
        dayId: "day-1",
        activityId,
      })
    );

    expect(state.days[0].activities).toHaveLength(0);
  });

  it("reorders activities", () => {
    let state = reducer(
      initialState,
      activityAdded("day-1", destinationA)
    );

    state = reducer(
      state,
      activityAdded("day-1", destinationB)
    );

    const secondActivity = state.days[0].activities[1];

    state = reducer(
      state,
      activityReordered({
        dayId: "day-1",
        activityId: secondActivity.id,
        direction: "up",
      })
    );

    expect(state.days[0].activities[0].name).toBe("Musanze");
  });

  it("moves an activity to another day", () => {
    let state = reducer(initialState, dayAdded());

    state = reducer(
      state,
      activityAdded("day-1", destinationA)
    );

    const activityId = state.days[0].activities[0].id;
    const secondDayId = state.days[1].id;

    state = reducer(
      state,
      activityMovedToDay({
        fromDayId: "day-1",
        toDayId: secondDayId,
        activityId,
      })
    );

    expect(state.days[0].activities).toHaveLength(0);
    expect(state.days[1].activities).toHaveLength(1);
  });

  it("updates activity notes", () => {
    let state = reducer(
      initialState,
      activityAdded("day-1", destinationA)
    );

    const activityId = state.days[0].activities[0].id;

    state = reducer(
      state,
      activityNotesUpdated({
        dayId: "day-1",
        activityId,
        notes: "Visit in the morning",
      })
    );

    expect(state.days[0].activities[0].notes).toBe(
      "Visit in the morning"
    );
  });

  it("does not remove the last itinerary day", () => {
    const state = reducer(initialState, dayRemoved("day-1"));

    expect(state.days).toHaveLength(1);
  });

  it("resets itinerary when the session ends", () => {
    const state = reducer(
      {
        days: [
          {
            id: "day-1",
            title: "Day 1",
            notes: "",
            activities: [{ id: "activity-1" }],
          },
        ],
      },
      sessionEnded()
    );

    expect(state).toEqual(initialState);
  });

  it("calculates the number of activities", () => {
    let state = reducer(
      initialState,
      activityAdded("day-1", destinationA)
    );

    state = reducer(
      state,
      activityAdded("day-1", destinationB)
    );

    expect(
      selectActivityCount({ itinerary: state })
    ).toBe(2);
  });

  it("calculates total activity cost", () => {
    let state = reducer(
      initialState,
      activityAdded("day-1", destinationA)
    );

    state = reducer(
      state,
      activityAdded("day-1", destinationB)
    );

    expect(
      selectItineraryTotalCost({ itinerary: state })
    ).toBe(30000);
  });
});
