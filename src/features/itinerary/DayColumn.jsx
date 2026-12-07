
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
    <section className="min-w-0 rounded-2xl border border-[#E9DFCE] bg-[#FFFCF7] p-4 transition-colors duration-300 dark:border-[#465B4E] dark:bg-[#202E26] sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-[#A17B3E] dark:text-[#D6B98C]">
            <FontAwesomeIcon icon={faCalendarDays} />
            <span className="text-xs font-semibold uppercase tracking-wider">
              Travel plan
            </span>
          </div>

          <h2 className="mt-1 text-xl font-bold text-[#164B36] dark:text-[#E8D4AD]">
            {day.title}
          </h2>
        </div>

        <button
          type="button"
          disabled={totalDays <= 1}
          onClick={() => dispatch(dayRemoved(day.id))}
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-red-700 transition-colors duration-300 hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 disabled:cursor-not-allowed disabled:opacity-30 dark:text-red-300 dark:hover:bg-red-950/40 dark:focus-visible:outline-red-400"
        >
          <FontAwesomeIcon icon={faTrash} />
          Remove day
        </button>
      </div>

      <label
        htmlFor={`notes-${day.id}`}
        className="mt-5 block text-sm font-medium text-[#526158] dark:text-[#C3C9C1]"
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
        className="mt-2 w-full resize-y rounded-xl border border-[#E9DFCE] bg-white px-3 py-3 text-sm text-[#26382E] placeholder:text-[#A3A79F] transition-colors duration-300 focus:border-[#164B36] focus:outline-none focus:ring-2 focus:ring-[#164B36]/10 dark:border-[#465B4E] dark:bg-[#17211D] dark:text-[#F1E9DA] dark:placeholder:text-[#89968C] dark:focus:border-[#D6B98C] dark:focus:ring-[#D6B98C]/10"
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
          <div className="rounded-xl border border-dashed border-[#D6C8AF] bg-[#F8F6EF] px-4 py-8 text-center transition-colors duration-300 dark:border-[#526B5A] dark:bg-[#26382E]">
            <p className="font-medium text-[#164B36] dark:text-[#D6B98C]">
              No activities yet
            </p>

            <p className="mt-1 text-sm text-[#7B857D] dark:text-[#B8C5BB]">
              Browse destinations and add activities to this day.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
