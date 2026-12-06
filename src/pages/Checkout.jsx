
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faClipboardCheck,
  faUser,
  faCheck,
} from "@fortawesome/free-solid-svg-icons";

import BookingForm from "../features/booking/BookingForm";
import BookingReview from "../features/booking/BookingReview";
import BookingConfirmation from "../features/booking/BookingConfirmation";

import { submitBooking } from "../features/booking/bookingThunks";
import {
  selectBookingStatus,
  selectBookingReference,
  selectBookingError,
  selectBookingDetails,
} from "../features/booking/bookingSelectors";

import { selectBudgetSpent } from "../features/budget/budgetSelectors";
import { selectActivityCount } from "../features/itinerary/itinerarySelectors";
import { bookingErrorCleared } from "../features/booking/bookingSlice";

export default function Checkout() {
  const dispatch = useDispatch();

  const [step, setStep] = useState(1);

  const status = useSelector(selectBookingStatus);
  const bookingReference = useSelector(selectBookingReference);
  const bookingError = useSelector(selectBookingError);
  const bookingDetails = useSelector(selectBookingDetails);
  const totalAmount = useSelector(selectBudgetSpent);
  const activityCount = useSelector(selectActivityCount);

  const isSubmitting = status === "submitting";
  const isSuccessful = status === "succeeded";

  const handleContinue = () => {
    dispatch(bookingErrorCleared());
    setStep(2);
  };

  const handleBack = () => {
    if (!isSubmitting) {
      setStep(1);
      dispatch(bookingErrorCleared());
    }
  };

  const handleConfirm = () => {
    dispatch(
      submitBooking({
        totalAmount,
      }),
    );
  };

  const handleRetry = () => {
    dispatch(bookingErrorCleared());
  };

  return (
    <main className="min-h-screen bg-[#F7F4ED] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <div className="mx-auto w-full max-w-4xl">
        {!isSuccessful && (
          <>
            <header className="mb-7">
              <p className="text-sm font-semibold text-[#A17B3E]">
                COMPLETE YOUR JOURNEY
              </p>

              <h1 className="mt-1 text-2xl font-bold text-[#164B36] sm:text-3xl">
                Trip checkout
              </h1>

              <p className="mt-2 text-sm text-[#778078]">
                Review your travel details and confirm your simulated booking.
              </p>
            </header>

            {/* Checkout steps */}
            <div className="mb-7 grid grid-cols-2 gap-3">
              <div
                className={`flex items-center gap-3 rounded-xl border p-4 ${
                  step === 1
                    ? "border-[#164B36] bg-[#E8EFE9]"
                    : "border-[#E9DFCE] bg-white"
                }`}
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#164B36] text-white">
                  {step > 1 ? (
                    <FontAwesomeIcon icon={faCheck} />
                  ) : (
                    <FontAwesomeIcon icon={faUser} />
                  )}
                </span>

                <div>
                  <p className="text-xs text-[#899189]">Step 1</p>
                  <p className="text-sm font-semibold text-[#164B36]">
                    Traveller
                  </p>
                </div>
              </div>

              <div
                className={`flex items-center gap-3 rounded-xl border p-4 ${
                  step === 2
                    ? "border-[#164B36] bg-[#E8EFE9]"
                    : "border-[#E9DFCE] bg-white"
                }`}
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#D6B98C] text-[#164B36]">
                  <FontAwesomeIcon icon={faClipboardCheck} />
                </span>

                <div>
                  <p className="text-xs text-[#899189]">Step 2</p>
                  <p className="text-sm font-semibold text-[#164B36]">
                    Review
                  </p>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Booking summary */}
        {!isSuccessful && (
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E9DFCE] bg-white p-4">
            <div>
              <p className="text-sm text-[#778078]">
                Activities in your itinerary
              </p>

              <p className="text-lg font-bold text-[#164B36]">
                {activityCount} {activityCount === 1 ? "activity" : "activities"}
              </p>
            </div>

            <div className="text-right">
              <p className="text-sm text-[#778078]">
                Estimated total
              </p>

              <p className="text-lg font-bold text-[#164B36]">
                {new Intl.NumberFormat("en-RW").format(totalAmount)} RWF
              </p>
            </div>
          </div>
        )}

        {/* Booking errors */}
        {bookingError && (
          <div
            role="alert"
            className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-red-800"
          >
            <p className="font-semibold">
              Booking unsuccessful
            </p>

            <p className="mt-1 text-sm">
              {bookingError}
            </p>

            <button
              type="button"
              onClick={handleRetry}
              className="mt-3 rounded-lg border border-red-300 px-4 py-2 text-sm font-semibold transition hover:bg-red-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
            >
              Try again
            </button>
          </div>
        )}

        {/* Checkout content */}
        {isSuccessful ? (
          <BookingConfirmation
            bookingReference={bookingReference}
            bookingDetails={bookingDetails}
          />
        ) : step === 1 ? (
          <BookingForm onContinue={handleContinue} />
        ) : (
          <BookingReview
            onBack={handleBack}
            onConfirm={handleConfirm}
            isSubmitting={isSubmitting}
          />
        )}
      </div>
    </main>
  );
}
