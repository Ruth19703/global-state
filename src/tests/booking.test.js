
import { describe, it, expect } from "vitest";
import reducer, {
  travellerDetailsUpdated,
  bookingReset,
} from "../features/booking/bookingSlice";
import { submitBooking } from "../features/booking/bookingThunks";
import { sessionEnded } from "../app/sessionActions";

describe("booking reducer", () => {
  it("starts with an idle booking status", () => {
    const state = reducer(undefined, { type: "unknown" });

    expect(state.status).toBe("idle");
    expect(state.bookingReference).toBeNull();
    expect(state.error).toBeNull();
  });

  it("updates traveller details", () => {
    const state = reducer(
      undefined,
      travellerDetailsUpdated({
        fullName: "Alex Example",
        email: "alex@example.com",
        phone: "0780000000",
      })
    );

    expect(state.traveller).toEqual({
      fullName: "Alex Example",
      email: "alex@example.com",
      phone: "0780000000",
    });
  });

  it("sets status to submitting when booking starts", () => {
    const state = reducer(
      undefined,
      submitBooking.pending("request-1", {})
    );

    expect(state.status).toBe("submitting");
    expect(state.error).toBeNull();
  });

  it("stores booking details after a successful booking", () => {
    const bookingResult = {
      bookingReference: "RWN-ABC123",
      traveller: {
        fullName: "Alex Example",
        email: "alex@example.com",
        phone: "0780000000",
      },
      totalAmount: 150000,
      bookedAt: "2026-12-06T10:00:00.000Z",
      status: "confirmed",
    };

    const state = reducer(
      undefined,
      submitBooking.fulfilled(bookingResult, "request-1", {})
    );

    expect(state.status).toBe("succeeded");
    expect(state.bookingReference).toBe("RWN-ABC123");
    expect(state.bookingDetails).toEqual(bookingResult);
    expect(state.error).toBeNull();
  });

  it("stores an error when booking fails", () => {
    const state = reducer(
      undefined,
      submitBooking.rejected(
        new Error("Booking failed"),
        "request-1",
        {}
      )
    );

    expect(state.status).toBe("failed");
    expect(state.error).toBe("Unable to complete your booking.");
  });

  it("resets booking information", () => {
    const currentState = {
      traveller: {
        fullName: "Alex Example",
        email: "alex@example.com",
        phone: "0780000000",
      },
      status: "succeeded",
      bookingReference: "RWN-ABC123",
      bookingDetails: { totalAmount: 150000 },
      error: null,
    };

    const state = reducer(currentState, bookingReset());

    expect(state.status).toBe("idle");
    expect(state.bookingReference).toBeNull();
    expect(state.bookingDetails).toBeNull();
    expect(state.traveller.fullName).toBe("");
  });

  it("resets booking information when the session ends", () => {
    const currentState = {
      traveller: {
        fullName: "Alex Example",
        email: "alex@example.com",
        phone: "0780000000",
      },
      status: "failed",
      bookingReference: null,
      bookingDetails: null,
      error: "Booking failed",
    };

    const state = reducer(currentState, sessionEnded());

    expect(state.status).toBe("idle");
    expect(state.traveller.fullName).toBe("");
    expect(state.error).toBeNull();
  });
});
