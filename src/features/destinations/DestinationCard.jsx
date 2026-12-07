
import { useDispatch, useSelector } from "react-redux";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLocationDot,
  faPlus,
  faMoneyBillWave,
  faCheck,
} from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";

import { activityAdded } from "../itinerary/itinerarySlice";
import { selectItineraryDays } from "../itinerary/itinerarySelectors";

export default function DestinationCard({ destination }) {
  const dispatch = useDispatch();
  const days = useSelector(selectItineraryDays);
  const [added, setAdded] = useState(false);

  const {
    name,
    region,
    description,
    type,
    cost,
    image,
  } = destination;

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-RW").format(Number(amount) || 0);

  const handleAddToItinerary = () => {
    const firstDay = days[0];

    if (!firstDay) {
      window.alert("Please create a travel day in your itinerary first.");
      return;
    }

    dispatch(activityAdded(firstDay.id, destination));
    setAdded(true);

    window.setTimeout(() => {
      setAdded(false);
    }, 1500);
  };

  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-[#E9DFCE] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-[#34483D] dark:bg-[#202E26]">
      <div className="relative h-48 overflow-hidden bg-[#E9DFCE] sm:h-52 dark:bg-[#34483D]">
        {image ? (
          <img
            src={image}
            alt={name}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-[#164B36] dark:text-[#D6B98C]">
            <FontAwesomeIcon icon={faLocationDot} size="3x" />
          </div>
        )}

        <span className="absolute left-3 top-3 max-w-[85%] truncate rounded-full bg-[#164B36]/90 px-3 py-1 text-xs font-semibold text-white dark:bg-[#17211D]/90">
          {type || "Destination"}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-center gap-2 text-sm text-[#A17B3E] dark:text-[#D6B98C]">
          <FontAwesomeIcon icon={faLocationDot} />
          <span>{region || "Rwanda"}</span>
        </div>

        <h3 className="mt-2 break-words text-lg font-bold text-[#164B36] sm:text-xl dark:text-[#E8D4AD]">
          {name}
        </h3>

        <p className="mt-2 flex-1 text-sm leading-6 text-[#778078] dark:text-[#B8C5BB]">
          {description || "Discover this beautiful destination in Rwanda."}
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#F0EBE2] pt-4 dark:border-[#34483D]">
          <div className="min-w-0">
            <p className="text-xs text-[#899189] dark:text-[#AAB7AD]">
              Estimated cost
            </p>

            <p className="mt-1 flex flex-wrap items-center gap-2 font-bold text-[#164B36] dark:text-[#F1E9DA]">
              <FontAwesomeIcon
                icon={faMoneyBillWave}
                className="text-[#A17B3E] dark:text-[#D6B98C]"
              />
              {formatCurrency(cost)} RWF
            </p>
          </div>

          <button
            type="button"
            onClick={handleAddToItinerary}
            disabled={days.length === 0}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#164B36] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#176B45] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B36] disabled:cursor-not-allowed disabled:opacity-50 dark:bg-[#176B45] dark:hover:bg-[#23875B]"
            aria-label={`Add ${name} to your itinerary`}
          >
            <FontAwesomeIcon icon={added ? faCheck : faPlus} />
            {added ? "Added" : "Add trip"}
          </button>
        </div>
      </div>
    </article>
  );
}
