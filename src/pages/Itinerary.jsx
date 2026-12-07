
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faRoute,
  faCompass,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";

import ItineraryBuilder from "../features/itinerary/ItineraryBuilder";

export default function Itinerary() {
  return (
    <main className="min-h-screen bg-[#F7F4ED] px-4 py-6 text-[#26382E] transition-colors duration-300 dark:bg-[#17211D] dark:text-[#F1E9DA] sm:px-6 sm:py-8 lg:px-8">
      <div className="mx-auto w-full max-w-7xl">
        <section className="mb-7 flex flex-col justify-between gap-5 rounded-2xl bg-[#164B36] p-6 text-white shadow-sm transition-colors duration-300 dark:bg-[#202E26] dark:ring-1 dark:ring-[#465B4E] sm:flex-row sm:items-center sm:p-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#D6B98C]">
              <FontAwesomeIcon icon={faRoute} />
              PLAN YOUR ADVENTURE
            </div>

            <h1 className="mt-3 text-2xl font-bold sm:text-3xl lg:text-4xl">
              My Travel Itinerary
            </h1>

            <p className="mt-3 text-sm leading-6 text-white/75 dark:text-[#C3C9C1]">
              Organize your Rwanda adventure day by day.
              Add destinations, arrange activities, and keep
              track of your travel plans.
            </p>
          </div>

          <Link
            to="/destinations"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#D6B98C] px-5 py-3 text-sm font-bold text-[#26382E] transition-colors duration-300 hover:bg-[#E6CAA0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white dark:bg-[#B99A68] dark:hover:bg-[#D6B98C]"
          >
            <FontAwesomeIcon icon={faCompass} />
            Explore destinations
            <FontAwesomeIcon icon={faArrowRight} />
          </Link>
        </section>

        <ItineraryBuilder />
      </div>
    </main>
  );
}
