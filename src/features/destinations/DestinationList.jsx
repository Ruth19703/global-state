
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import useDestinations from "../../hooks/useDestinations";
import DestinationCard from "./DestinationCard";
import DestinationFilters from "./DestinationFilters";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import ErrorMessage from "../../components/common/ErrorMessage";
import EmptyState from "../../components/common/EmptyState";

export default function DestinationList() {
  const {
    data: destinations = [],
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useDestinations();

  // Search stays in local component state.
  const [search, setSearch] = useState("");

  // Region and type filters are stored in the URL.
  const [searchParams, setSearchParams] = useSearchParams();

  const region = searchParams.get("region") || "all";
  const type = searchParams.get("type") || "all";

  const updateFilter = (filterName, value) => {
    const updatedParams = new URLSearchParams(searchParams);

    if (value === "all") {
      updatedParams.delete(filterName);
    } else {
      updatedParams.set(filterName, value);
    }

    setSearchParams(updatedParams);
  };

  const filteredDestinations = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return destinations.filter((destination) => {
      const matchesSearch =
        destination.name?.toLowerCase().includes(normalizedSearch) ||
        destination.description?.toLowerCase().includes(normalizedSearch);

      const matchesRegion =
        region === "all" ||
        destination.region?.toLowerCase() === region.toLowerCase();

      const matchesType =
        type === "all" ||
        destination.type?.toLowerCase() === type.toLowerCase();

      return matchesSearch && matchesRegion && matchesType;
    });
  }, [destinations, search, region, type]);

  if (isLoading) {
    return (
      <div className="flex min-h-64 items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (isError) {
    return (
      <ErrorMessage
        message={error?.message || "Unable to load destinations."}
        onRetry={refetch}
      />
    );
  }

  return (
    <div className="space-y-6">
      <DestinationFilters
        search={search}
        onSearchChange={setSearch}
        region={region}
        onRegionChange={(value) => updateFilter("region", value)}
        type={type}
        onTypeChange={(value) => updateFilter("type", value)}
        destinations={destinations}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#164B36] transition-colors duration-300 dark:text-[#E8D4AD]">
            Explore Rwanda
          </h2>

          <p className="mt-1 text-sm text-[#778078] dark:text-[#B8C5BB]">
            Find places and experiences for your next adventure.
          </p>
        </div>

        <p className="rounded-full bg-[#E9DFCE] px-4 py-2 text-sm font-semibold text-[#164B36] transition-colors duration-300 dark:bg-[#34483D] dark:text-[#E8D4AD]">
          {filteredDestinations.length}{" "}
          {filteredDestinations.length === 1
            ? "destination"
            : "destinations"}
        </p>
      </div>

      {isFetching && (
        <p
          className="text-xs text-[#899189] dark:text-[#B8C5BB]"
          role="status"
        >
          Refreshing destinations...
        </p>
      )}

      {filteredDestinations.length === 0 ? (
        <EmptyState
          title="No destinations found"
          message="Try changing your search or filters to find more places."
        />
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filteredDestinations.map((destination) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
            />
          ))}
        </div>
      )}
    </div>
  );
}
