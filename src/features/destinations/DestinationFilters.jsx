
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

  return (
    <section className="rounded-2xl border border-[#E9DFCE] bg-white p-4 sm:p-5">
      <div className="mb-4 flex items-center gap-2">
        <FontAwesomeIcon
          icon={faFilter}
          className="text-[#A17B3E]"
        />

        <h2 className="font-bold text-[#164B36]">
          Find your destination
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="md:col-span-1">
          <label
            htmlFor="destination-search"
            className="mb-2 block text-sm font-medium text-[#526158]"
          >
            Search destinations
          </label>

          <div className="relative">
            <FontAwesomeIcon
              icon={faMagnifyingGlass}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A17B3E]"
            />

            <input
              id="destination-search"
              type="search"
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search by destination name..."
              className="w-full rounded-xl border border-[#E9DFCE] bg-[#FFFCF7] py-3 pl-11 pr-4 text-sm text-[#26382E] outline-none transition focus:border-[#164B36] focus:ring-2 focus:ring-[#164B36]/10"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="destination-region"
            className="mb-2 block text-sm font-medium text-[#526158]"
          >
            Filter by region
          </label>

          <select
            id="destination-region"
            value={region}
            onChange={(event) => onRegionChange(event.target.value)}
            className="w-full rounded-xl border border-[#E9DFCE] bg-[#FFFCF7] px-4 py-3 text-sm text-[#26382E] outline-none transition focus:border-[#164B36] focus:ring-2 focus:ring-[#164B36]/10"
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
            className="mb-2 block text-sm font-medium text-[#526158]"
          >
            Filter by activity
          </label>

          <select
            id="destination-type"
            value={type}
            onChange={(event) => onTypeChange(event.target.value)}
            className="w-full rounded-xl border border-[#E9DFCE] bg-[#FFFCF7] px-4 py-3 text-sm text-[#26382E] outline-none transition focus:border-[#164B36] focus:ring-2 focus:ring-[#164B36]/10"
          >
            <option value="all">All activities</option>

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
