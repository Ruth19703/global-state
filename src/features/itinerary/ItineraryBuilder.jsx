
import { useDispatch, useSelector } from "react-redux";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faRoute } from "@fortawesome/free-solid-svg-icons";

import { dayAdded } from "./itinerarySlice";

import {
  selectItineraryDays,
  selectActivityCount,
  selectItineraryTotalCost,
} from "./itinerarySelectors";

import DayColumn from "./DayColumn";

export default function ItineraryBuilder() {
  const dispatch = useDispatch();

  const days = useSelector(selectItineraryDays);
  const activityCount = useSelector(selectActivityCount);
  const totalCost = useSelector(selectItineraryTotalCost);

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-RW").format(amount);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-[#164B36] p-5 text-white shadow-sm transition-colors duration-300 dark:bg-[#202E26] dark:ring-1 dark:ring-[#465B4E] sm:p-7">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2 text-[#D6B98C]">
              <FontAwesomeIcon icon={faRoute} />
              <span className="text-xs font-semibold uppercase tracking-widest">
                Your travel plan
              </span>
            </div>

            <h1 className="mt-2 text-2xl font-bold sm:text-3xl">
              My Itinerary
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-white/75 dark:text-[#C3C9C1]">
              Organize your Rwanda adventure, plan each day and
              keep track of the places you want to explore.
            </p>
          </div>

          <button
            type="button"
            onClick={() => dispatch(dayAdded())}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#D6B98C] px-5 py-3 text-sm font-bold text-[#26382E] transition-colors duration-300 hover:bg-[#E6CCA4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white dark:bg-[#B99A68] dark:hover:bg-[#D6B98C]"
          >
            <FontAwesomeIcon icon={faPlus} />
            Add a day
          </button>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
          <div className="rounded-xl bg-white/10 p-4">
            <p className="text-xs text-white/65">Travel days</p>
            <p className="mt-1 text-2xl font-bold">{days.length}</p>
          </div>

          <div className="rounded-xl bg-white/10 p-4">
            <p className="text-xs text-white/65">Activities</p>
            <p className="mt-1 text-2xl font-bold">
              {activityCount}
            </p>
          </div>

          <div className="col-span-2 rounded-xl bg-white/10 p-4 sm:col-span-1">
            <p className="text-xs text-white/65">
              Estimated activities cost
            </p>
            <p className="mt-1 text-xl font-bold">
              {formatCurrency(totalCost)} RWF
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-5">
        {days.map((day) => (
          <DayColumn
            key={day.id}
            day={day}
            totalDays={days.length}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={() => dispatch(dayAdded())}
        className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-[#CDBD9F] bg-[#FFFCF7] px-4 py-4 font-semibold text-[#164B36] transition-colors duration-300 hover:border-[#164B36] hover:bg-[#F5F0E5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B36] dark:border-[#526B5A] dark:bg-[#202E26] dark:text-[#D6B98C] dark:hover:border-[#D6B98C] dark:hover:bg-[#26382E] dark:focus-visible:outline-[#D6B98C]"
      >
        <FontAwesomeIcon icon={faPlus} />
        Add another travel day
      </button>
    </div>
  );
}
