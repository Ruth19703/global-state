
import { useQuery } from "@tanstack/react-query";
import { fetchDestinations } from "../api/destinationsApi";

export default function useDestinations() {
  return useQuery({
    queryKey: ["destinations"],
    queryFn: fetchDestinations,
    staleTime: 5 * 60 * 1000,
  });
}
