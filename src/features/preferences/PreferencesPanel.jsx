
import { useDispatch, useSelector } from "react-redux";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faMoon,
  faSun,
  faCoins,
  faCheck,
} from "@fortawesome/free-solid-svg-icons";

import {
  themeChanged,
  currencyChanged,
} from "./preferencesSlice";

import {
  selectTheme,
  selectCurrency,
} from "./preferencesSelectors";

export default function PreferencesPanel() {
  const dispatch = useDispatch();

  const theme = useSelector(selectTheme);
  const currency = useSelector(selectCurrency);

  const isDark = theme === "dark";

  const cardClass =
    "rounded-2xl border border-[#E9DFCE] bg-white p-6 shadow-sm transition-colors duration-300 dark:border-[#465B4E] dark:bg-[#202E26]";

  const headingClass =
    "font-bold text-[#164B36] dark:text-[#E8D4AD]";

  const descriptionClass =
    "text-sm leading-6 text-[#778078] dark:text-[#B8C5BB]";

  const optionClass = (active) =>
    `flex min-w-0 flex-1 items-center gap-3 rounded-xl border p-4 text-left transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B18B52] ${
      active
        ? "border-[#164B36] bg-[#F0E8D9] text-[#164B36] dark:border-[#D6B98C] dark:bg-[#34483D] dark:text-[#F1E9DA]"
        : "border-[#E9DFCE] bg-white text-[#164B36] hover:bg-[#F7F4ED] dark:border-[#465B4E] dark:bg-[#17211D] dark:text-[#E8D4AD] dark:hover:bg-[#293B31]"
    }`;

  return (
    <div className="space-y-6">
      {/* Appearance */}
      <section className={cardClass}>
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F0E8D9] text-[#164B36] transition-colors duration-300 dark:bg-[#34483D] dark:text-[#E8D4AD]">
            <FontAwesomeIcon icon={isDark ? faMoon : faSun} />
          </div>

          <div>
            <h2 className={`text-xl ${headingClass}`}>
              Appearance
            </h2>

            <p className={descriptionClass}>
              Choose how Rwando looks on your device.
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => dispatch(themeChanged("light"))}
            aria-pressed={!isDark}
            className={optionClass(!isDark)}
          >
            <FontAwesomeIcon icon={faSun} size="lg" />

            <span className="min-w-0 flex-1">
              <span className="block font-bold">Light mode</span>
              <span className="mt-1 block text-xs opacity-70">
                Bright and comfortable
              </span>
            </span>

            {!isDark && (
              <FontAwesomeIcon
                icon={faCheck}
                className="shrink-0 text-[#176B45] dark:text-[#D6B98C]"
              />
            )}
          </button>

          <button
            type="button"
            onClick={() => dispatch(themeChanged("dark"))}
            aria-pressed={isDark}
            className={optionClass(isDark)}
          >
            <FontAwesomeIcon icon={faMoon} size="lg" />

            <span className="min-w-0 flex-1">
              <span className="block font-bold">Dark mode</span>
              <span className="mt-1 block text-xs opacity-70">
                Comfortable in low light
              </span>
            </span>

            {isDark && (
              <FontAwesomeIcon
                icon={faCheck}
                className="shrink-0 text-[#176B45] dark:text-[#D6B98C]"
              />
            )}
          </button>
        </div>
      </section>

      {/* Currency */}
      <section className={cardClass}>
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F0E8D9] text-[#164B36] transition-colors duration-300 dark:bg-[#34483D] dark:text-[#E8D4AD]">
            <FontAwesomeIcon icon={faCoins} />
          </div>

          <div>
            <h2 className={`text-xl ${headingClass}`}>
              Currency
            </h2>

            <p className={descriptionClass}>
              Choose your preferred display currency.
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => dispatch(currencyChanged("RWF"))}
            aria-pressed={currency === "RWF"}
            className={optionClass(currency === "RWF")}
          >
            <span className="text-lg font-extrabold">RWF</span>

            <span className="min-w-0 flex-1">
              <span className="block font-bold">Rwandan Franc</span>
              <span className="text-xs opacity-70">Rwanda</span>
            </span>

            {currency === "RWF" && (
              <FontAwesomeIcon
                icon={faCheck}
                className="shrink-0 text-[#176B45] dark:text-[#D6B98C]"
              />
            )}
          </button>

          <button
            type="button"
            onClick={() => dispatch(currencyChanged("USD"))}
            aria-pressed={currency === "USD"}
            className={optionClass(currency === "USD")}
          >
            <span className="text-lg font-extrabold">$</span>

            <span className="min-w-0 flex-1">
              <span className="block font-bold">US Dollar</span>
              <span className="text-xs opacity-70">United States</span>
            </span>

            {currency === "USD" && (
              <FontAwesomeIcon
                icon={faCheck}
                className="shrink-0 text-[#176B45] dark:text-[#D6B98C]"
              />
            )}
          </button>
        </div>

        <p className={`mt-4 ${descriptionClass}`}>
          Demo exchange rate: 1 USD = 1,400 RWF.
        </p>
      </section>
    </div>
  );
}
