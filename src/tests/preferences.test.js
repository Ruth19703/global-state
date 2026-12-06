import { describe, it, expect } from "vitest";

cat > src/tests/preferences.test.js <<'EOF'
import { describe, it, expect } from "vitest";
import reducer, {
  themeChanged,
  currencyChanged,
  preferencesReset,
} from "../features/preferences/preferencesSlice";
import { sessionEnded } from "../app/sessionActions";

describe("preferences reducer", () => {
  it("starts with light theme and RWF currency", () => {
    expect(reducer(undefined, { type: "unknown" })).toEqual({
      theme: "light",
      currency: "RWF",
    });
  });

  it("changes the theme to dark", () => {
    const state = reducer(undefined, themeChanged("dark"));
    expect(state.theme).toBe("dark");
  });

  it("changes the currency to USD", () => {
    const state = reducer(undefined, currencyChanged("USD"));
    expect(state.currency).toBe("USD");
  });

  it("does not accept an unsupported theme", () => {
    const state = reducer(undefined, themeChanged("blue"));
    expect(state.theme).toBe("light");
  });

  it("does not accept an unsupported currency", () => {
    const state = reducer(undefined, currencyChanged("EUR"));
    expect(state.currency).toBe("RWF");
  });

  it("resets preferences", () => {
    const currentState = { theme: "dark", currency: "USD" };

    expect(reducer(currentState, preferencesReset())).toEqual({
      theme: "light",
      currency: "RWF",
    });
  });

  it("resets preferences when the session ends", () => {
    const currentState = { theme: "dark", currency: "USD" };

    expect(reducer(currentState, sessionEnded())).toEqual({
      theme: "light",
      currency: "RWF",
    });
  });
});
EOF