
import axios from "axios";

const DESTINATIONS_URL = "/data/destinations.json";

export async function fetchDestinations() {
  const response = await axios.get(DESTINATIONS_URL);

  if (!Array.isArray(response.data)) {
    throw new Error("Destinations data has an invalid format.");
  }

  return response.data;
}

export async function fetchDestinationById(destinationId) {
  const destinations = await fetchDestinations();

  return destinations.find(
    (destination) => String(destination.id) === String(destinationId),
  );
}
