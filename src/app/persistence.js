
const STORAGE_KEY = "rwando-app-state";

export function loadPersistedState() {
  try {
    const savedState = localStorage.getItem(STORAGE_KEY);

    if (!savedState) {
      return undefined;
    }

    const parsedState = JSON.parse(savedState);

    return {
      itinerary: parsedState.itinerary,
      budget: parsedState.budget,
      preferences: parsedState.preferences,
    };
  } catch (error) {
    console.error("Unable to restore saved state:", error);
    return undefined;
  }
}

export function savePersistedState(state) {
  try {
    const stateToSave = {
      itinerary: state.itinerary,
      budget: state.budget,
      preferences: state.preferences,
    };

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(stateToSave)
    );
  } catch (error) {
    console.error("Unable to save application state:", error);
  }
}

export function createPersistenceSubscription(store, delay = 500) {
  let timeoutId;

  const unsubscribe = store.subscribe(() => {
    clearTimeout(timeoutId);

    timeoutId = setTimeout(() => {
      savePersistedState(store.getState());
    }, delay);
  });

  return () => {
    clearTimeout(timeoutId);
    unsubscribe();
  };
}
