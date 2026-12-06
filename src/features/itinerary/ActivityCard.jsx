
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
    <article className="rounded-2xl border border-[#E9DFCE] bg-white p-4 shadow-sm transition hover:shadow-md">
      <div className="flex items-start gap-3">
        {activity.image ? (
          <img
            src={activity.image}
            alt={activity.name}
            className="h-20 w-20 shrink-0 rounded-xl object-cover"
          />
        ) : (
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-[#F5F0E5] text-[#164B36]">
            <FontAwesomeIcon icon={faMapMarkerAlt} size="xl" />
          </div>
        )}

        <div className="min-w-0 flex-1">
          <h3 className="break-words font-semibold text-[#164B36]">
            {activity.name}
          </h3>

          <p className="mt-1 text-xs text-[#8A918A]">
            {activity.region || "Rwanda"} · {activity.type}
          </p>

          <p className="mt-2 text-sm font-semibold text-[#A17B3E]">
            {formatCurrency(activity.cost)} RWF
          </p>
        </div>
      </div>

      {activity.description && (
        <p className="mt-3 text-sm leading-6 text-[#69756C]">
          {activity.description}
        </p>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#F0EBE2] pt-3">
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
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F5F0E5] text-[#164B36] transition hover:bg-[#E9DFCE] disabled:cursor-not-allowed disabled:opacity-30"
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
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F5F0E5] text-[#164B36] transition hover:bg-[#E9DFCE] disabled:cursor-not-allowed disabled:opacity-30"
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
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-red-700 transition hover:bg-red-50"
        >
          <FontAwesomeIcon icon={faTrash} />
          Remove
        </button>
      </div>
    </article>
  );
}
