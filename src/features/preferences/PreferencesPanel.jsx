import { useDispatch, useSelector } from "react-redux";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSun,
  faMoon,
  faMoneyBillWave,
} from "@fortawesome/free-solid-svg-icons";

import {
  themeChanged,
  currencyChanged,
} from "./preferencesSlice";

export default function PreferencesPanel() {
  const dispatch = useDispatch();

  const { theme, currency } = useSelector(
    (state) => state.preferences
  );

  return (
    <section className="rounded-2xl border border-[#e5dfd2] bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-[#234333]">
          Preferences
        </h2>
        <p className="mt-1 text-sm text-[#817d70]">
          Customize how you use Rwando.
        </p>
      </div>

      <div className="space-y-6">
        <div>
          <div className="mb-3">
            <h3 className="font-semibold text-[#234333]">
              Appearance
            </h3>
            <p className="text-sm text-[#817d70]">
              Choose your preferred application theme.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => dispatch(themeChanged("light"))}
              aria-pressed={theme === "light"}
              className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b18a45] ${
                theme === "light"
                  ? "border-[#315c43] bg-[#edf3ed] text-[#234333]"
                  : "border-[#e5dfd2] text-[#716d62] hover:bg-[#f8f6f0]"
              }`}
            >
              <FontAwesomeIcon icon={faSun} />
              Light
            </button>

            <button
              type="button"
              onClick={() => dispatch(themeChanged("dark"))}
              aria-pressed={theme === "dark"}
              className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b18a45] ${
                theme === "dark"
                  ? "border-[#315c43] bg-[#edf3ed] text-[#234333]"
                  : "border-[#e5dfd2] text-[#716d62] hover:bg-[#f8f6f0]"
              }`}
            >
              <FontAwesomeIcon icon={faMoon} />
              Dark
            </button>
          </div>
        </div>

        <div className="border-t border-[#eee9df] pt-5">
          <div className="mb-3">
            <h3 className="font-semibold text-[#234333]">
              Currency
            </h3>
            <p className="text-sm text-[#817d70]">
              Choose how trip costs are displayed.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => dispatch(currencyChanged("RWF"))}
              aria-pressed={currency === "RWF"}
              className={`rounded-xl border p-3 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b18a45] ${
                currency === "RWF"
                  ? "border-[#315c43] bg-[#edf3ed] text-[#234333]"
                  : "border-[#e5dfd2] text-[#716d62] hover:bg-[#f8f6f0]"
              }`}
            >
              RWF – Rwanda Franc
            </button>

            <button
              type="button"
              onClick={() => dispatch(currencyChanged("USD"))}
              aria-pressed={currency === "USD"}
              className={`rounded-xl border p-3 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b18a45] ${
                currency === "USD"
                  ? "border-[#315c43] bg-[#edf3ed] text-[#234333]"
                  : "border-[#e5dfd2] text-[#716d62] hover:bg-[#f8f6f0]"
              }`}
            >
              USD – US Dollar
            </button>
          </div>
        </div>

        <div className="flex items-start gap-3 rounded-xl bg-[#f7f4ec] p-4">
          <FontAwesomeIcon
            icon={faMoneyBillWave}
            className="mt-1 text-[#a27d3f]"
          />
          <div>
            <p className="text-sm font-semibold text-[#234333]">
              Demo exchange rate
            </p>
            <p className="mt-1 text-sm text-[#716d62]">
              For this project, USD conversion uses a fixed demo rate
              of 1 USD = 1,400 RWF.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}