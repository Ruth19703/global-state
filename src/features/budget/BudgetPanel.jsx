
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faWallet,
  faMoneyBillWave,
  faChartPie,
  faTriangleExclamation,
  faCoins,
} from "@fortawesome/free-solid-svg-icons";

import { budgetUpdated } from "./budgetSlice";
import { selectBudgetSummary } from "./budgetSelectors";

export default function BudgetPanel() {
  const dispatch = useDispatch();

  const {
    budget,
    spent,
    remaining,
    percentage,
    isOverBudget,
  } = useSelector(selectBudgetSummary);

  const [budgetInput, setBudgetInput] = useState(String(budget));

  useEffect(() => {
    setBudgetInput(String(budget));
  }, [budget]);

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-RW").format(amount);

  const handleBudgetUpdate = (event) => {
    event.preventDefault();

    const amount = Number(budgetInput);

    if (!Number.isFinite(amount) || amount < 0) {
      return;
    }

    dispatch(budgetUpdated(amount));
  };

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <section className="rounded-2xl bg-[#164B36] p-5 text-white transition-colors duration-300 dark:bg-[#202E26] dark:ring-1 dark:ring-[#465B4E] sm:p-7">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#D6B98C]">
            <FontAwesomeIcon icon={faWallet} size="xl" />
          </div>

          <div>
            <p className="text-sm text-white/65">
              Manage your travel expenses
            </p>

            <h1 className="text-2xl font-bold sm:text-3xl">
              Trip Budget
            </h1>
          </div>
        </div>

        <p className="mt-4 max-w-xl text-sm leading-6 text-white/75 dark:text-[#C3C9C1]">
          Keep your Rwanda adventure within budget by tracking
          your planned activities and estimated expenses.
        </p>
      </section>

      {/* Over-budget warning */}
      {isOverBudget && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-800 transition-colors duration-300 dark:border-red-900/60 dark:bg-[#2B2222] dark:text-red-300"
        >
          <FontAwesomeIcon
            icon={faTriangleExclamation}
            className="mt-1"
          />

          <div>
            <p className="font-semibold">
              You are over your budget!
            </p>

            <p className="mt-1 text-sm text-red-700 dark:text-red-200/80">
              You have exceeded your budget by{" "}
              {formatCurrency(Math.abs(remaining))} RWF.
              Consider adjusting your travel activities.
            </p>
          </div>
        </div>
      )}

      {/* Budget summary cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <div className="rounded-2xl border border-[#E9DFCE] bg-white p-5 transition-colors duration-300 dark:border-[#465B4E] dark:bg-[#202E26]">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-[#778078] dark:text-[#B8C5BB]">
              Total budget
            </p>

            <FontAwesomeIcon
              icon={faWallet}
              className="text-[#164B36] dark:text-[#D6B98C]"
            />
          </div>

          <p className="mt-3 text-2xl font-bold text-[#164B36] dark:text-[#E8D4AD]">
            {formatCurrency(budget)}
          </p>

          <p className="mt-1 text-xs text-[#8A918A] dark:text-[#AAB7AD]">
            Rwandan francs
          </p>
        </div>

        <div className="rounded-2xl border border-[#E9DFCE] bg-white p-5 transition-colors duration-300 dark:border-[#465B4E] dark:bg-[#202E26]">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-[#778078] dark:text-[#B8C5BB]">
              Estimated spending
            </p>

            <FontAwesomeIcon
              icon={faMoneyBillWave}
              className="text-[#A17B3E] dark:text-[#D6B98C]"
            />
          </div>

          <p className="mt-3 text-2xl font-bold text-[#A17B3E] dark:text-[#D6B98C]">
            {formatCurrency(spent)}
          </p>

          <p className="mt-1 text-xs text-[#8A918A] dark:text-[#AAB7AD]">
            Rwandan francs
          </p>
        </div>

        <div className="rounded-2xl border border-[#E9DFCE] bg-white p-5 transition-colors duration-300 dark:border-[#465B4E] dark:bg-[#202E26] sm:col-span-2 xl:col-span-1">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-[#778078] dark:text-[#B8C5BB]">
              Remaining balance
            </p>

            <FontAwesomeIcon
              icon={faCoins}
              className={
                isOverBudget
                  ? "text-red-600 dark:text-red-400"
                  : "text-[#164B36] dark:text-[#D6B98C]"
              }
            />
          </div>

          <p
            className={`mt-3 text-2xl font-bold ${
              isOverBudget
                ? "text-red-700 dark:text-red-400"
                : "text-[#164B36] dark:text-[#E8D4AD]"
            }`}
          >
            {formatCurrency(remaining)}
          </p>

          <p className="mt-1 text-xs text-[#8A918A] dark:text-[#AAB7AD]">
            Rwandan francs
          </p>
        </div>
      </section>

      {/* Budget progress */}
      <section className="rounded-2xl border border-[#E9DFCE] bg-white p-5 transition-colors duration-300 dark:border-[#465B4E] dark:bg-[#202E26] sm:p-6">
        <div className="flex items-center gap-2">
          <FontAwesomeIcon
            icon={faChartPie}
            className="text-[#A17B3E] dark:text-[#D6B98C]"
          />

          <h2 className="text-lg font-bold text-[#164B36] dark:text-[#E8D4AD]">
            Budget overview
          </h2>
        </div>

        <div className="mt-6 flex items-center justify-between gap-3">
          <p className="text-sm text-[#69756C] dark:text-[#C3C9C1]">
            Budget used
          </p>

          <p className="font-bold text-[#164B36] dark:text-[#D6B98C]">
            {percentage.toFixed(1)}%
          </p>
        </div>

        <div
          className="mt-3 h-4 overflow-hidden rounded-full bg-[#F0EBE2] dark:bg-[#34483D]"
          role="progressbar"
          aria-label="Budget used"
          aria-valuenow={percentage}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              isOverBudget
                ? "bg-red-600 dark:bg-red-500"
                : "bg-[#176B45] dark:bg-[#23875B]"
            }`}
            style={{ width: `${percentage}%` }}
          />
        </div>

        <p className="mt-3 text-sm text-[#778078] dark:text-[#B8C5BB]">
          {isOverBudget
            ? "Your planned expenses exceed your available budget."
            : "Your planned activities are within your budget."}
        </p>
      </section>

      {/* Update budget form */}
      <section className="rounded-2xl border border-[#E9DFCE] bg-[#FFFCF7] p-5 transition-colors duration-300 dark:border-[#465B4E] dark:bg-[#202E26] sm:p-6">
        <h2 className="text-lg font-bold text-[#164B36] dark:text-[#E8D4AD]">
          Set your travel budget
        </h2>

        <p className="mt-1 text-sm text-[#778078] dark:text-[#B8C5BB]">
          Enter the maximum amount you want to spend on your trip.
        </p>

        <form
          onSubmit={handleBudgetUpdate}
          className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-end"
        >
          <div className="flex-1">
            <label
              htmlFor="travel-budget"
              className="mb-2 block text-sm font-medium text-[#526158] dark:text-[#C3C9C1]"
            >
              Total budget (RWF)
            </label>

            <input
              id="travel-budget"
              type="number"
              min="0"
              step="1000"
              required
              value={budgetInput}
              onChange={(event) =>
                setBudgetInput(event.target.value)
              }
              className="w-full rounded-xl border border-[#E9DFCE] bg-white px-4 py-3 text-[#26382E] outline-none transition-colors duration-300 placeholder:text-[#A3A79F] focus:border-[#164B36] focus:ring-2 focus:ring-[#164B36]/10 dark:border-[#465B4E] dark:bg-[#17211D] dark:text-[#F1E9DA] dark:placeholder:text-[#89968C] dark:focus:border-[#D6B98C] dark:focus:ring-[#D6B98C]/10"
              placeholder="Enter your budget"
            />
          </div>

          <button
            type="submit"
            className="rounded-xl bg-[#164B36] px-6 py-3 font-semibold text-white transition-colors duration-300 hover:bg-[#176B45] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B36] dark:bg-[#176B45] dark:hover:bg-[#23875B] dark:focus-visible:outline-[#D6B98C]"
          >
            Update budget
          </button>
        </form>
      </section>
    </div>
  );
}
