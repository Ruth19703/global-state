
import { useDispatch } from "react-redux";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faArrowUp,
  faArrowDown,
  faTrash,
  faMapMarkerAlt,
} from "@fortawesome/free-solid-svg-icons";

import {
  activityRemoved,
  activityReordered,
} from "./itinerarySlice";

export default function ActivityCard({
  activity,
  dayId,
  index,
  totalActivities,
}) {
  const dispatch = useDispatch();

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-RW").format(amount);

  return (
    <article className="rounded-2xl border border-[#E9DFCE] bg-white p-4 shadow-sm transition-colors duration-300 hover:shadow-md dark:border-[#465B4E] dark:bg-[#26382E]">
      <div className="flex items-start gap-3">
        {activity.image ? (
          <img
            src={activity.image}
            alt={activity.name}
            className="h-20 w-20 shrink-0 rounded-xl object-cover"
          />
        ) : (
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-[#F5F0E5] text-[#164B36] transition-colors duration-300 dark:bg-[#34483D] dark:text-[#D6B98C]">
            <FontAwesomeIcon icon={faMapMarkerAlt} size="xl" />
          </div>
        )}

        <div className="min-w-0 flex-1">
          <h3 className="break-words font-semibold text-[#164B36] dark:text-[#E8D4AD]">
            {activity.name}
          </h3>

          <p className="mt-1 text-xs text-[#8A918A] dark:text-[#B8C5BB]">
            {activity.region || "Rwanda"} · {activity.type}
          </p>

          <p className="mt-2 text-sm font-semibold text-[#A17B3E] dark:text-[#D6B98C]">
            {formatCurrency(activity.cost)} RWF
          </p>
        </div>
      </div>

      {activity.description && (
        <p className="mt-3 text-sm leading-6 text-[#69756C] dark:text-[#C3C9C1]">
          {activity.description}
        </p>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#F0EBE2] pt-3 dark:border-[#465B4E]">
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label={`Move ${activity.name} up`}
            disabled={index === 0}
            onClick={() =>
              dispatch(
                activityReordered({
                  dayId,
                  activityId: activity.id,
                  direction: "up",
                })
              )
            }
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F5F0E5] text-[#164B36] transition-colors duration-300 hover:bg-[#E9DFCE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B36] disabled:cursor-not-allowed disabled:opacity-30 dark:bg-[#34483D] dark:text-[#D6B98C] dark:hover:bg-[#465B4E] dark:focus-visible:outline-[#D6B98C]"
          >
            <FontAwesomeIcon icon={faArrowUp} />
          </button>

          <button
            type="button"
            aria-label={`Move ${activity.name} down`}
            disabled={index === totalActivities - 1}
            onClick={() =>
              dispatch(
                activityReordered({
                  dayId,
                  activityId: activity.id,
                  direction: "down",
                })
              )
            }
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F5F0E5] text-[#164B36] transition-colors duration-300 hover:bg-[#E9DFCE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B36] disabled:cursor-not-allowed disabled:opacity-30 dark:bg-[#34483D] dark:text-[#D6B98C] dark:hover:bg-[#465B4E] dark:focus-visible:outline-[#D6B98C]"
          >
            <FontAwesomeIcon icon={faArrowDown} />
          </button>
        </div>

        <button
          type="button"
          aria-label={`Remove ${activity.name}`}
          onClick={() =>
            dispatch(
              activityRemoved({
                dayId,
                activityId: activity.id,
              })
            )
          }
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-red-700 transition-colors duration-300 hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 dark:text-red-300 dark:hover:bg-red-950/40 dark:focus-visible:outline-red-400"
        >
          <FontAwesomeIcon icon={faTrash} />
          Remove
        </button>
      </div>
    </article>
  );
}
