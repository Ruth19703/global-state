
import { describe, it, expect } from "vitest";
import reducer, {
  dayAdded,
  dayTitleUpdated,
  dayRemoved,
  dayNotesUpdated,
  activityAdded,
  activityRemoved,
  activityNotesUpdated,
  activityMovedToDay,
  activityReordered,
} from "../features/itinerary/itinerarySlice";
import { sessionEnded } from "../app/sessionActions";
import { submitBooking } from "../features/booking/bookingThunks";

const sampleDestination = {
  id: "destination-1",
  name: "Volcanoes National Park",
  description: "Explore Rwanda's mountain gorillas.",
  type: "Nature",
  region: "Musanze",
  cost: 50000,
  image: "/images/volcanoes.jpg",
};

describe("itinerary reducer", () => {
  it("starts with one empty day", () => {
    const state = reducer(undefined, { type: "unknown" });

    expect(state.days).toHaveLength(1);
    expect(state.days[0].title).toBe("Day 1");
    expect(state.days[0].activities).toEqual([]);
  });

  it("adds a new day with a generated ID", () => {
    const state = reducer(undefined, dayAdded());

    expect(state.days).toHaveLength(2);
    expect(state.days[1].title).toBe("New day");
    expect(state.days[1].id).toBeTruthy();
    expect(state.days[1].activities).toEqual([]);
  });

  it("updates a day title", () => {
    const currentState = reducer(undefined, { type: "unknown" });

    const state = reducer(
      currentState,
      dayTitleUpdated({
        dayId: "day-1",
        title: "Arrival in Kigali",
      })
    );

    expect(state.days[0].title).toBe("Arrival in Kigali");
  });

  it("removes a day when more than one day exists", () => {
    let state = reducer(undefined, dayAdded());
    const secondDayId = state.days[1].id;

    state = reducer(state, dayRemoved(secondDayId));

    expect(state.days).toHaveLength(1);
  });

  it("does not remove the last remaining day", () => {
    const state = reducer(undefined, dayRemoved("day-1"));

    expect(state.days).toHaveLength(1);
  });

  it("adds an activity using its prepare callback", () => {
    const action = activityAdded("day-1", sampleDestination);
    const state = reducer(undefined, action);

    expect(state.days[0].activities).toHaveLength(1);
    expect(state.days[0].activities[0]).toMatchObject({
      destinationId: "destination-1",
      name: "Volcanoes National Park",
      type: "Nature",
      region: "Musanze",
      cost: 50000,
      notes: "",
    });
    expect(state.days[0].activities[0].id).toBeTruthy();
  });

  it("updates day and activity notes", () => {
    let state = reducer(
      undefined,
      activityAdded("day-1", sampleDestination)
    );

    const activityId = state.days[0].activities[0].id;

    state = reducer(
      state,
      dayNotesUpdated({
        dayId: "day-1",
        notes: "Arrive early",
      })
    );

    state = reducer(
      state,
      activityNotesUpdated({
        dayId: "day-1",
        activityId,
        notes: "Bring a camera",
      })
    );

    expect(state.days[0].notes).toBe("Arrive early");
    expect(state.days[0].activities[0].notes).toBe(
      "Bring a camera"
    );
  });

  it("removes an activity", () => {
    let state = reducer(
      undefined,
      activityAdded("day-1", sampleDestination)
    );

    const activityId = state.days[0].activities[0].id;

    state = reducer(
      state,
      activityRemoved({
        dayId: "day-1",
        activityId,
      })
    );

    expect(state.days[0].activities).toHaveLength(0);
  });

  it("reorders activities within a day", () => {
    let state = reducer(
      undefined,
      activityAdded("day-1", sampleDestination)
    );

    state = reducer(
      state,
      activityAdded("day-1", {
        ...sampleDestination,
        id: "destination-2",
        name: "Lake Kivu",
      })
    );

    const firstActivityId = state.days[0].activities[0].id;

    state = reducer(
      state,
      activityReordered({
        dayId: "day-1",
        activityId: firstActivityId,
        direction: "down",
      })
    );

    expect(state.days[0].activities[0].name).toBe("Lake Kivu");
    expect(state.days[0].activities[1].name).toBe(
      "Volcanoes National Park"
    );
  });

  it("moves an activity to another day", () => {
    let state = reducer(
      undefined,
      activityAdded("day-1", sampleDestination)
    );

    state = reducer(state, dayAdded());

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
    expect(state.days[1].activities[0].id).toBe(activityId);
  });

  it("clears the itinerary after a successful booking or session end", () => {
    let state = reducer(
      undefined,
      activityAdded("day-1", sampleDestination)
    );

    state = reducer(
      state,
      submitBooking.fulfilled(
        { bookingReference: "RWN-ABC123" },
        "request-1",
        {}
      )
    );

    expect(state.days).toHaveLength(1);
    expect(state.days[0].activities).toHaveLength(0);

    state = reducer(
      state,
      activityAdded("day-1", sampleDestination)
    );

    state = reducer(state, sessionEnded());

    expect(state.days).toHaveLength(1);
    expect(state.days[0].activities).toHaveLength(0);
  });
});
