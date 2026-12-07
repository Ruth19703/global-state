
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faWallet,
  faMoneyBillWave,
  faChartPie,
  faTriangleExclamation,
  faCoins,
  faArrowTrendUp,
  faCheckCircle,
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
  const [message, setMessage] = useState("");

  useEffect(() => {
    setBudgetInput(String(budget));
  }, [budget]);

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-RW", {
      maximumFractionDigits: 0,
    }).format(amount);

  const handleBudgetUpdate = (event) => {
    event.preventDefault();

    const amount = Number(budgetInput);

    if (!Number.isFinite(amount) || amount <= 0) {
      setMessage("Please enter a budget greater than zero.");
      return;
    }

    dispatch(budgetUpdated(amount));
    setMessage("Your travel budget has been updated successfully.");
  };

  const safePercentage = Math.min(percentage, 100);
  const spentPercentage = budget > 0
    ? Math.min((spent / budget) * 100, 100)
    : spent > 0 ? 100 : 0;

  const remainingPercentage = Math.max(100 - spentPercentage, 0);

  return (
    <div className="space-y-6 sm:space-y-8">

      {/* Page heading */}
      <section className="relative overflow-hidden rounded-3xl bg-[#164B36] p-6 text-white shadow-lg dark:bg-[#202E26] dark:ring-1 dark:ring-[#465B4E] sm:p-9">
        <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/5" />
        <div className="absolute -bottom-16 right-24 h-48 w-48 rounded-full bg-[#D6B98C]/10" />

        <div className="relative">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-[#D6B98C]">
            <FontAwesomeIcon icon={faWallet} size="xl" />
          </div>

          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#D6B98C]">
            Manage your travel expenses
          </p>

          <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">
            Trip Budget
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
            Track your planned expenses, update your travel budget,
            and stay in control of your Rwanda adventure.
          </p>
        </div>
      </section>

      {/* Over-budget warning */}
      {isOverBudget && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-red-800 dark:border-red-900/60 dark:bg-[#2B2222] dark:text-red-300"
        >
          <FontAwesomeIcon
            icon={faTriangleExclamation}
            className="mt-1 shrink-0"
          />

          <div>
            <p className="font-bold">Budget exceeded!</p>
            <p className="mt-1 text-sm leading-6">
              Your planned expenses exceed your budget by{" "}
              {formatCurrency(Math.abs(remaining))} RWF.
              Consider adjusting your activities or increasing your budget.
            </p>
          </div>
        </div>
      )}

      {/* Financial summary */}
      <section>
        <div className="mb-5">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A17B3E] dark:text-[#D6B98C]">
            Financial summary
          </p>
          <h2 className="mt-2 text-2xl font-extrabold text-[#164B36] dark:text-[#F1E9DA]">
            Know where your money goes
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

          {/* Total budget */}
          <article className="rounded-2xl border border-[#E9DFCE] bg-white p-5 shadow-sm dark:border-[#465B4E] dark:bg-[#202E26] sm:p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-[#778078] dark:text-[#B8C5BB]">
                Total budget
              </p>
              <FontAwesomeIcon icon={faWallet} className="text-[#164B36] dark:text-[#D6B98C]" />
            </div>

            <p className="mt-4 break-words text-2xl font-extrabold text-[#164B36] dark:text-[#E8D4AD] sm:text-3xl">
              {formatCurrency(budget)}
            </p>

            <p className="mt-2 text-xs text-[#8A918A] dark:text-[#AAB7AD]">
              Your planned travel budget · RWF
            </p>
          </article>

          {/* Spent */}
          <article className="rounded-2xl border border-[#E9DFCE] bg-white p-5 shadow-sm dark:border-[#465B4E] dark:bg-[#202E26] sm:p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-[#778078] dark:text-[#B8C5BB]">
                Planned expenses
              </p>
              <FontAwesomeIcon icon={faMoneyBillWave} className="text-[#A17B3E] dark:text-[#D6B98C]" />
            </div>

            <p className="mt-4 break-words text-2xl font-extrabold text-[#A17B3E] dark:text-[#D6B98C] sm:text-3xl">
              {formatCurrency(spent)}
            </p>

            <p className="mt-2 text-xs text-[#8A918A] dark:text-[#AAB7AD]">
              Costs from your itinerary · RWF
            </p>
          </article>

          {/* Remaining */}
          <article className="rounded-2xl border border-[#E9DFCE] bg-white p-5 shadow-sm dark:border-[#465B4E] dark:bg-[#202E26] sm:col-span-2 xl:col-span-1 sm:p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-[#778078] dark:text-[#B8C5BB]">
                Remaining balance
              </p>
              <FontAwesomeIcon
                icon={faCoins}
                className={isOverBudget ? "text-red-600" : "text-[#164B36] dark:text-[#D6B98C]"}
              />
            </div>

            <p className={`mt-4 break-words text-2xl font-extrabold sm:text-3xl ${
              isOverBudget
                ? "text-red-700 dark:text-red-400"
                : "text-[#164B36] dark:text-[#E8D4AD]"
            }`}>
              {formatCurrency(remaining)}
            </p>

            <p className="mt-2 text-xs text-[#8A918A] dark:text-[#AAB7AD]">
              {isOverBudget ? "Amount above budget · RWF" : "Available amount · RWF"}
            </p>
          </article>
        </div>
      </section>

      {/* Percentage overview */}
      <section className="rounded-3xl border border-[#E9DFCE] bg-white p-5 shadow-sm dark:border-[#465B4E] dark:bg-[#202E26] sm:p-7">

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-[#A17B3E] dark:text-[#D6B98C]">
              <FontAwesomeIcon icon={faChartPie} />
              <p className="text-xs font-bold uppercase tracking-widest">
                Percentage overview
              </p>
            </div>

            <h2 className="mt-2 text-xl font-extrabold text-[#164B36] dark:text-[#F1E9DA] sm:text-2xl">
              Your budget usage
            </h2>
          </div>

          <div className="flex items-center gap-2 rounded-xl bg-[#F0E8D9] px-4 py-2 dark:bg-[#34483D]">
            <FontAwesomeIcon icon={faArrowTrendUp} className="text-[#A17B3E] dark:text-[#D6B98C]" />
            <span className="text-sm font-bold text-[#164B36] dark:text-[#D6B98C]">
              {percentage.toFixed(1)}% used
            </span>
          </div>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-7 lg:grid-cols-[1fr_auto] lg:items-center">

          {/* Progress */}
          <div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-semibold text-[#526158] dark:text-[#C3C9C1]">
                Spending progress
              </span>
              <span className={`text-sm font-bold ${
                isOverBudget ? "text-red-600 dark:text-red-400" : "text-[#176B45] dark:text-[#D6B98C]"
              }`}>
                {percentage.toFixed(1)}%
              </span>
            </div>

            <div
              className="mt-3 h-5 overflow-hidden rounded-full bg-[#F0EBE2] dark:bg-[#34483D]"
              role="progressbar"
              aria-label="Budget used"
              aria-valuenow={Math.min(percentage, 100)}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className={`h-full rounded-full transition-all duration-700 ${
                  isOverBudget ? "bg-red-600" : "bg-[#176B45] dark:bg-[#23875B]"
                }`}
                style={{ width: `${safePercentage}%` }}
              />
            </div>

            <p className="mt-3 text-sm leading-6 text-[#778078] dark:text-[#C3C9C1]">
              {isOverBudget
                ? "You have used more than your planned travel budget."
                : "This shows how much of your total travel budget is allocated to planned activities."}
            </p>
          </div>

          {/* Percentage details */}
          <div className="grid grid-cols-2 gap-3 lg:w-64 lg:grid-cols-1">
            <div className="rounded-xl bg-[#F7F4ED] p-4 dark:bg-[#17211D]">
              <p className="text-xs text-[#778078] dark:text-[#C3C9C1]">
                Budget used
              </p>
              <p className="mt-1 text-xl font-extrabold text-[#164B36] dark:text-[#D6B98C]">
                {percentage.toFixed(1)}%
              </p>
            </div>

            <div className="rounded-xl bg-[#F7F4ED] p-4 dark:bg-[#17211D]">
              <p className="text-xs text-[#778078] dark:text-[#C3C9C1]">
                Budget remaining
              </p>
              <p className="mt-1 text-xl font-extrabold text-[#164B36] dark:text-[#D6B98C]">
                {isOverBudget
                  ? "0%"
                  : `${remainingPercentage.toFixed(1)}%`}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 border-t border-[#E9DFCE] pt-5 dark:border-[#465B4E]">
          <div className="flex items-center gap-2 text-sm text-[#69756C] dark:text-[#C3C9C1]">
            <span className="h-3 w-3 rounded-full bg-[#176B45]" />
            Planned expenses
          </div>

          <div className="flex items-center gap-2 text-sm text-[#69756C] dark:text-[#C3C9C1]">
            <span className="h-3 w-3 rounded-full bg-[#E9DFCE] dark:bg-[#465B4E]" />
            Remaining budget
          </div>
        </div>
      </section>

      {/* Update budget */}
      <section className="rounded-3xl border border-[#E9DFCE] bg-[#FFFCF7] p-5 dark:border-[#465B4E] dark:bg-[#202E26] sm:p-7">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F0E8D9] text-[#164B36] dark:bg-[#34483D] dark:text-[#D6B98C]">
            <FontAwesomeIcon icon={faWallet} />
          </div>

          <div>
            <h2 className="text-lg font-extrabold text-[#164B36] dark:text-[#E8D4AD]">
              Update your travel budget
            </h2>
            <p className="mt-1 text-sm text-[#778078] dark:text-[#B8C5BB]">
              Set a new spending limit for your trip.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleBudgetUpdate}
          className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end"
        >
          <div className="min-w-0 flex-1">
            <label
              htmlFor="travel-budget"
              className="mb-2 block text-sm font-semibold text-[#526158] dark:text-[#C3C9C1]"
            >
              Total budget (RWF)
            </label>

            <input
              id="travel-budget"
              type="number"
              min="1"
              step="1000"
              required
              value={budgetInput}
              onChange={(event) => {
                setBudgetInput(event.target.value);
                setMessage("");
              }}
              className="w-full rounded-xl border border-[#E9DFCE] bg-white px-4 py-3 text-[#26382E] outline-none transition focus:border-[#164B36] focus:ring-2 focus:ring-[#164B36]/10 dark:border-[#465B4E] dark:bg-[#17211D] dark:text-[#F1E9DA] dark:focus:border-[#D6B98C]"
              placeholder="Enter your budget in RWF"
            />
          </div>

          <button
            type="submit"
            className="rounded-xl bg-[#164B36] px-7 py-3.5 font-bold text-white transition hover:bg-[#176B45] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B36] dark:bg-[#176B45] dark:hover:bg-[#23875B] dark:focus-visible:outline-[#D6B98C]"
          >
            Update budget
          </button>
        </form>

        {message && (
          <p
            role="status"
            aria-live="polite"
            className={`mt-4 text-sm font-medium ${
              message.startsWith("Please")
                ? "text-red-700 dark:text-red-400"
                : "text-[#176B45] dark:text-[#8DD6A8]"
            }`}
          >
            {message}
          </p>
        )}
      </section>
    </div>
  );
}
