
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMountainSun,
  faCompass,
} from "@fortawesome/free-solid-svg-icons";

import DestinationList from "../features/destinations/DestinationList";

export default function Destinations() {
  return (
    <main className="min-h-screen bg-[#F7F4ED] px-4 py-6 text-[#26382E] transition-colors duration-300 dark:bg-[#17211D] dark:text-[#F1E9DA] sm:px-6 sm:py-8 lg:px-8">
      <div className="mx-auto w-full max-w-7xl">
        <section className="relative mb-7 overflow-hidden rounded-2xl bg-[#164B36] p-6 text-white transition-colors duration-300 dark:bg-[#202E26] sm:p-8 lg:p-10">
          <div className="relative z-10 max-w-2xl">
            <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-[#D6B98C]">
              <FontAwesomeIcon icon={faCompass} />
              <span>DISCOVER THE LAND OF A THOUSAND HILLS</span>
            </div>

            <h1 className="text-3xl font-bold sm:text-4xl lg:text-5xl">
              Explore Rwanda
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
              From beautiful mountain landscapes to peaceful lakes
              and unforgettable wildlife experiences, discover the
              places that make Rwanda special.
            </p>
          </div>

          <FontAwesomeIcon
            icon={faMountainSun}
            className="absolute -bottom-8 -right-4 text-[150px] text-white/10 sm:right-8 sm:text-[190px]"
          />
        </section>

        <DestinationList />
      </div>
    </main>
  );
}
