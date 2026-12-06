
import { useDispatch } from "react-redux";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faCalendarDays,
  faTrash,
} from "@fortawesome/free-solid-svg-icons";

import {
  dayRemoved,
  dayNotesUpdated,
} from "./itinerarySlice";

import ActivityCard from "./ActivityCard";

export default function DayColumn({ day, totalDays }) {
  const dispatch = useDispatch();

  return (
    <section className="min-w-0 rounded-2xl border border-[#E9DFCE] bg-[#FFFCF7] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-[#A17B3E]">
            <FontAwesomeIcon icon={faCalendarDays} />
            <span className="text-xs font-semibold uppercase tracking-wider">
              Travel plan
            </span>
          </div>

          <h2 className="mt-1 text-xl font-bold text-[#164B36]">
            {day.title}
          </h2>
        </div>

        <button
          type="button"
          disabled={totalDays <= 1}
          onClick={() => dispatch(dayRemoved(day.id))}
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-red-700 transition hover:bg-red-50 disabled:opacity-30"
        >
          <FontAwesomeIcon icon={faTrash} />
          Remove day
        </button>
      </div>

      <label
        htmlFor={`notes-${day.id}`}
        className="mt-5 block text-sm font-medium text-[#526158]"
      >
        Day notes
      </label>

      <textarea
        id={`notes-${day.id}`}
        value={day.notes}
        onChange={(event) =>
          dispatch(
            dayNotesUpdated({
              dayId: day.id,
              notes: event.target.value,
            })
          )
        }
        placeholder="Add your plans, reminders or travel notes..."
        rows={2}
        className="mt-2 w-full resize-y rounded-xl border border-[#E9DFCE] bg-white px-3 py-3 text-sm text-[#26382E] placeholder:text-[#A3A79F] focus:border-[#164B36] focus:outline-none focus:ring-2 focus:ring-[#164B36]/10"
      />

      <div className="mt-5 space-y-3">
        {day.activities.length > 0 ? (
          day.activities.map((activity, index) => (
            <ActivityCard
              key={activity.id}
              activity={activity}
              dayId={day.id}
              index={index}
              totalActivities={day.activities.length}
            />
          ))
        ) : (
          <div className="rounded-xl border border-dashed border-[#D6C8AF] bg-[#F8F6EF] px-4 py-8 text-center">
            <p className="font-medium text-[#164B36]">
              No activities yet
            </p>

            <p className="mt-1 text-sm text-[#7B857D]">
              Browse destinations and add activities to this day.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
