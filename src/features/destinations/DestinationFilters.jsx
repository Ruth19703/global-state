
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMagnifyingGlass,
  faFilter,
} from "@fortawesome/free-solid-svg-icons";

export default function DestinationFilters({
  search,
  onSearchChange,
  region,
  onRegionChange,
  type,
  onTypeChange,
  destinations,
}) {
  const regions = [
    ...new Set(
      destinations
        .map((destination) => destination.region)
        .filter(Boolean),
    ),
  ].sort();

  const types = [
    ...new Set(
      destinations
        .map((destination) => destination.type)
        .filter(Boolean),
    ),
  ].sort();

  const labelClass =
    "mb-2 block text-sm font-medium text-[#526158] dark:text-[#C3C9C1]";

  const controlClass =
    "w-full rounded-xl border border-[#E9DFCE] bg-[#FFFCF7] px-4 py-3 text-sm text-[#26382E] outline-none transition placeholder:text-[#899189] focus:border-[#164B36] focus:ring-2 focus:ring-[#164B36]/10 dark:border-[#34483D] dark:bg-[#17211D] dark:text-[#F1E9DA] dark:placeholder:text-[#89978E] dark:focus:border-[#D6B98C] dark:focus:ring-[#D6B98C]/10";

  return (
    <section className="rounded-2xl border border-[#E9DFCE] bg-white p-4 transition-colors duration-300 dark:border-[#34483D] dark:bg-[#202E26] sm:p-5">
      <div className="mb-4 flex items-center gap-2">
        <FontAwesomeIcon
          icon={faFilter}
          className="text-[#A17B3E] dark:text-[#D6B98C]"
        />

        <h2 className="font-bold text-[#164B36] dark:text-[#E8D4AD]">
          Find your destination
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="md:col-span-1">
          <label
            htmlFor="destination-search"
            className={labelClass}
          >
            Search destinations
          </label>

          <div className="relative">
            <FontAwesomeIcon
              icon={faMagnifyingGlass}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A17B3E] dark:text-[#D6B98C]"
            />

            <input
              id="destination-search"
              type="search"
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search by destination name..."
              className={`${controlClass} pl-11`}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="destination-region"
            className={labelClass}
          >
            Filter by region
          </label>

          <select
            id="destination-region"
            value={region}
            onChange={(event) => onRegionChange(event.target.value)}
            className={controlClass}
          >
            <option value="all">All regions</option>

            {regions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="destination-type"
            className={labelClass}
          >
            Filter by destination type
          </label>

          <select
            id="destination-type"
            value={type}
            onChange={(event) => onTypeChange(event.target.value)}
            className={controlClass}
          >
            <option value="all">All destination types</option>

            {types.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>
    </section>
  );
}
