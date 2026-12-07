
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
      {/* Review heading */}
      <div className="rounded-2xl border border-[#E9DFCE] bg-white p-5 transition-colors duration-300 dark:border-[#465B4E] dark:bg-[#202E26] sm:p-7">
        <p className="text-sm font-medium text-[#A17B3E] dark:text-[#D6B98C]">
          Final step
        </p>

        <h2 className="mt-1 text-xl font-bold text-[#164B36] dark:text-[#E8D4AD] sm:text-2xl">
          Review your booking
        </h2>

        <p className="mt-2 text-sm text-[#778078] dark:text-[#B8C5BB]">
          Check your details and itinerary before confirming.
        </p>
      </div>

      {/* Traveller information */}
      <div className="rounded-2xl border border-[#E9DFCE] bg-white p-5 transition-colors duration-300 dark:border-[#465B4E] dark:bg-[#202E26] sm:p-6">
        <h3 className="font-bold text-[#164B36] dark:text-[#E8D4AD]">
          Traveller information
        </h3>

        <div className="mt-4 space-y-4">
          <div className="flex items-center gap-3 text-sm text-[#526158] dark:text-[#C3C9C1]">
            <FontAwesomeIcon
              icon={faUser}
              className="w-4 text-[#A17B3E] dark:text-[#D6B98C]"
            />
            <span>{traveller.fullName}</span>
          </div>

          <div className="flex items-center gap-3 text-sm text-[#526158] dark:text-[#C3C9C1]">
            <FontAwesomeIcon
              icon={faEnvelope}
              className="w-4 text-[#A17B3E] dark:text-[#D6B98C]"
            />
            <span className="break-all">{traveller.email}</span>
          </div>

          <div className="flex items-center gap-3 text-sm text-[#526158] dark:text-[#C3C9C1]">
            <FontAwesomeIcon
              icon={faPhone}
              className="w-4 text-[#A17B3E] dark:text-[#D6B98C]"
            />
            <span>{traveller.phone}</span>
          </div>
        </div>
      </div>

      {/* Trip summary */}
      <div className="rounded-2xl border border-[#E9DFCE] bg-white p-5 transition-colors duration-300 dark:border-[#465B4E] dark:bg-[#202E26] sm:p-6">
        <h3 className="font-bold text-[#164B36] dark:text-[#E8D4AD]">
          Trip summary
        </h3>

        <div className="mt-4 space-y-3">
          {activities.length > 0 ? (
            activities.map((activity, index) => (
              <div
                key={activity.id}
                className="flex items-start justify-between gap-4 border-b border-[#F0EBE2] pb-3 last:border-0 dark:border-[#465B4E]"
              >
                <div className="flex min-w-0 gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E9DFCE] text-xs font-bold text-[#164B36] dark:bg-[#34483D] dark:text-[#D6B98C]">
                    {index + 1}
                  </span>

                  <div className="min-w-0">
                    <p className="break-words text-sm font-semibold text-[#35483B] dark:text-[#E1E6DF]">
                      {activity.name}
                    </p>

                    <p className="mt-1 text-xs text-[#899189] dark:text-[#AAB7AD]">
                      {activity.type || "Activity"}
                    </p>
                  </div>
                </div>

                <p className="shrink-0 text-sm font-semibold text-[#164B36] dark:text-[#D6B98C]">
                  {formatCurrency(Number(activity.cost) || 0)} RWF
                </p>
              </div>
            ))
          ) : (
            <p className="rounded-xl bg-[#FFFCF7] p-4 text-sm text-[#778078] transition-colors duration-300 dark:bg-[#26382E] dark:text-[#B8C5BB]">
              No activities have been added to your itinerary yet.
            </p>
          )}
        </div>

        {/* Estimated cost */}
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#E9DFCE] pt-4 dark:border-[#465B4E]">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#526158] dark:text-[#C3C9C1]">
            <FontAwesomeIcon
              icon={faWallet}
              className="text-[#A17B3E] dark:text-[#D6B98C]"
            />
            Estimated trip cost
          </div>

          <p className="text-lg font-bold text-[#164B36] dark:text-[#E8D4AD]">
            {formatCurrency(budgetSummary.spent)} RWF
          </p>
        </div>

        <p className="mt-2 text-xs text-[#899189] dark:text-[#AAB7AD]">
          Your budget limit is {formatCurrency(budgetSummary.budget)} RWF.
        </p>
      </div>

      {/* Navigation buttons */}
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
        <button
          type="button"
          onClick={onBack}
          disabled={isSubmitting}
          className="flex items-center justify-center gap-2 rounded-xl border border-[#D9D1C2] px-5 py-3 font-semibold text-[#526158] transition-colors duration-300 hover:bg-[#F7F4ED] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B36] disabled:cursor-not-allowed disabled:opacity-50 dark:border-[#465B4E] dark:text-[#C3C9C1] dark:hover:bg-[#26382E] dark:focus-visible:outline-[#D6B98C]"
        >
          <FontAwesomeIcon icon={faArrowLeft} />
          Back to details
        </button>

        <button
          type="button"
          onClick={onConfirm}
          disabled={isSubmitting}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#164B36] px-6 py-3 font-semibold text-white transition-colors duration-300 hover:bg-[#176B45] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B36] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#176B45] dark:hover:bg-[#23875B] dark:focus-visible:outline-[#D6B98C]"
        >
          <FontAwesomeIcon icon={faCheckCircle} />
          {isSubmitting ? "Confirming booking..." : "Confirm booking"}
        </button>
      </div>
    </section>
  );
}
