
import { useSelector } from "react-redux";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faEnvelope,
  faPhone,
  faWallet,
  faArrowLeft,
  faCheckCircle,
} from "@fortawesome/free-solid-svg-icons";

import { selectTravellerDetails } from "./bookingSelectors";
import { selectBudgetSummary } from "../budget/budgetSelectors";
import { selectAllActivities } from "../itinerary/itinerarySelectors";

export default function BookingReview({ onBack, onConfirm, isSubmitting }) {
  const traveller = useSelector(selectTravellerDetails);
  const budgetSummary = useSelector(selectBudgetSummary);
  const activities = useSelector(selectAllActivities);

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-RW").format(amount);

  return (
    <section className="space-y-5">
      <div className="rounded-2xl border border-[#E9DFCE] bg-white p-5 sm:p-7">
        <p className="text-sm font-medium text-[#A17B3E]">
          Final step
        </p>

        <h2 className="mt-1 text-xl font-bold text-[#164B36] sm:text-2xl">
          Review your booking
        </h2>

        <p className="mt-2 text-sm text-[#778078]">
          Check your details and itinerary before confirming.
        </p>
      </div>

      <div className="rounded-2xl border border-[#E9DFCE] bg-white p-5 sm:p-6">
        <h3 className="font-bold text-[#164B36]">
          Traveller information
        </h3>

        <div className="mt-4 space-y-4">
          <div className="flex items-center gap-3 text-sm text-[#526158]">
            <FontAwesomeIcon icon={faUser} className="w-4 text-[#A17B3E]" />
            <span>{traveller.fullName}</span>
          </div>

          <div className="flex items-center gap-3 text-sm text-[#526158]">
            <FontAwesomeIcon icon={faEnvelope} className="w-4 text-[#A17B3E]" />
            <span className="break-all">{traveller.email}</span>
          </div>

          <div className="flex items-center gap-3 text-sm text-[#526158]">
            <FontAwesomeIcon icon={faPhone} className="w-4 text-[#A17B3E]" />
            <span>{traveller.phone}</span>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-[#E9DFCE] bg-white p-5 sm:p-6">
        <h3 className="font-bold text-[#164B36]">
          Trip summary
        </h3>

        <div className="mt-4 space-y-3">
          {activities.length > 0 ? (
            activities.map((activity, index) => (
              <div
                key={activity.id}
                className="flex items-start justify-between gap-4 border-b border-[#F0EBE2] pb-3 last:border-0"
              >
                <div className="flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E9DFCE] text-xs font-bold text-[#164B36]">
                    {index + 1}
                  </span>

                  <div>
                    <p className="text-sm font-semibold text-[#35483B]">
                      {activity.name}
                    </p>

                    <p className="mt-1 text-xs text-[#899189]">
                      {activity.type || "Activity"}
                    </p>
                  </div>
                </div>

                <p className="shrink-0 text-sm font-semibold text-[#164B36]">
                  {formatCurrency(Number(activity.cost) || 0)} RWF
                </p>
              </div>
            ))
          ) : (
            <p className="rounded-xl bg-[#FFFCF7] p-4 text-sm text-[#778078]">
              No activities have been added to your itinerary yet.
            </p>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-[#E9DFCE] pt-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#526158]">
            <FontAwesomeIcon icon={faWallet} className="text-[#A17B3E]" />
            Estimated trip cost
          </div>

          <p className="text-lg font-bold text-[#164B36]">
            {formatCurrency(budgetSummary.spent)} RWF
          </p>
        </div>

        <p className="mt-2 text-xs text-[#899189]">
          Your budget limit is {formatCurrency(budgetSummary.budget)} RWF.
        </p>
      </div>

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
        <button
          type="button"
          onClick={onBack}
          disabled={isSubmitting}
          className="flex items-center justify-center gap-2 rounded-xl border border-[#D9D1C2] px-5 py-3 font-semibold text-[#526158] transition hover:bg-[#F7F4ED] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <FontAwesomeIcon icon={faArrowLeft} />
          Back to details
        </button>

        <button
          type="button"
          onClick={onConfirm}
          disabled={isSubmitting}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#164B36] px-6 py-3 font-semibold text-white transition hover:bg-[#176B45] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B36] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <FontAwesomeIcon icon={faCheckCircle} />
          {isSubmitting ? "Confirming booking..." : "Confirm booking"}
        </button>
      </div>
    </section>
  );
}
