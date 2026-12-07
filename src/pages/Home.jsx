
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faCompass,
  faMountainSun,
  faBinoculars,
  faRoute,
  faArrowRight,
  faMapLocationDot,
  faLeaf,
  faCalendarDays,
  faListCheck,
  faWallet,
  faLocationDot,
  faArrowTrendUp,
} from "@fortawesome/free-solid-svg-icons";

import { useAuth } from "../context/AuthContext";
import useDestinations from "../hooks/useDestinations";

import {
  selectItineraryDayCount,
  selectActivityCount,
  selectItineraryTotalCost,
} from "../features/itinerary/itinerarySelectors";

import { selectBudgetSummary } from "../features/budget/budgetSelectors";

import heroImage from "../images/Rainfall.png";

const highlights = [
  {
    icon: faMountainSun,
    title: "Beautiful landscapes",
    description:
      "Discover Rwanda's green hills, mountains, lakes, and breathtaking natural scenery.",
  },
  {
    icon: faBinoculars,
    title: "Unique experiences",
    description:
      "Explore wildlife, cultural attractions, and unforgettable adventures.",
  },
  {
    icon: faRoute,
    title: "Plan your journey",
    description:
      "Build your itinerary, manage your budget, and organize your next adventure.",
  },
];

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-RW", {
    maximumFractionDigits: 0,
  }).format(amount || 0);

export default function Home() {
  const [zoomed, setZoomed] = useState(false);

  const { user } = useAuth();

  const { data: destinations = [], isLoading, isError } =
    useDestinations();

  const dayCount = useSelector(selectItineraryDayCount);
  const activityCount = useSelector(selectActivityCount);
  const itineraryTotal = useSelector(selectItineraryTotalCost);
  const budget = useSelector(selectBudgetSummary);

  const firstName =
    user?.name?.trim().split(" ")[0] ||
    user?.email?.split("@")[0] ||
    "Traveller";

  useEffect(() => {
    setZoomed(true);

    const interval = setInterval(() => {
      setZoomed((current) => !current);
    }, 9000);

    return () => clearInterval(interval);
  }, []);

  const stats = [
    {
      title: "Destinations",
      value: destinations.length,
      description: "Places to explore",
      icon: faLocationDot,
    },
    {
      title: "Travel days",
      value: dayCount,
      description: "Days in your itinerary",
      icon: faCalendarDays,
    },
    {
      title: "Planned activities",
      value: activityCount,
      description: "Experiences organized",
      icon: faListCheck,
    },
    {
      title: "Estimated cost",
      value: `${formatCurrency(itineraryTotal)} RWF`,
      description: "Your planned trip cost",
      icon: faWallet,
    },
  ];

  const featuredDestinations = destinations.slice(0, 3);

  return (
    <main className="min-h-screen min-w-0 overflow-x-hidden bg-[#F7F4ED] text-[#26382E] transition-colors duration-300 dark:bg-[#17211D] dark:text-[#F1E9DA]">
      <div className="mx-auto max-w-7xl space-y-12 px-4 py-5 sm:space-y-16 sm:px-6 sm:py-8 lg:space-y-20 lg:px-8">

        {/* Welcome section */}
        <section className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-[#A17B3E] dark:text-[#D6B98C]">
              YOUR RWANDO DASHBOARD
            </p>

            <h1 className="mt-2 break-words text-2xl font-extrabold tracking-tight text-[#164B36] dark:text-[#F1E9DA] sm:text-3xl lg:text-4xl">
              Welcome back, {firstName}!
            </h1>

            <p className="mt-2 text-sm leading-6 text-[#778078] dark:text-[#C3C9C1] sm:text-base">
              Ready to discover more of Rwanda? Let's plan your next adventure.
            </p>
          </div>

          <Link
            to="/destinations"
            className="mt-3 inline-flex w-fit shrink-0 items-center gap-2 rounded-xl bg-[#164B36] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#176B45] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B36] dark:bg-[#176B45] dark:hover:bg-[#23875B] sm:mt-0"
          >
            Explore Rwanda
            <FontAwesomeIcon icon={faArrowRight} />
          </Link>
        </section>

        {/* Hero section */}
        <section className="relative isolate flex min-h-[460px] items-center overflow-hidden rounded-3xl bg-[#164B36] shadow-lg sm:min-h-[520px] lg:min-h-[580px] dark:bg-[#202E26]">
          <img
            src={heroImage}
            alt="Beautiful green scenery in Rwanda"
            className={`absolute inset-0 -z-20 h-full w-full object-cover object-center transition-transform duration-[9000ms] ease-in-out motion-reduce:transition-none ${
              zoomed ? "scale-[1.12]" : "scale-100"
            }`}
          />

          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#102D21]/95 via-[#102D21]/70 to-[#102D21]/25" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#102D21]/50 to-transparent" />

          <div className="relative z-10 max-w-3xl px-5 py-14 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
            <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-2 text-[10px] font-semibold tracking-wider text-[#E8D4AD] backdrop-blur-sm sm:px-4 sm:text-xs">
              <FontAwesomeIcon icon={faCompass} />
              YOUR RWANDA TRAVEL COMPANION
            </span>

            <h2 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Discover Rwanda.
              <span className="mt-2 block text-[#E2C899]">
                Plan Your Journey.
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-white/90 sm:text-base sm:leading-8">
              Explore amazing destinations, create your travel itinerary,
              and manage your budget in one place. Your next Rwanda
              adventure starts here.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/destinations"
                className="inline-flex items-center justify-center gap-3 rounded-xl bg-[#D6B98C] px-6 py-3.5 text-sm font-bold text-[#26382E] transition hover:-translate-y-0.5 hover:bg-[#E6CAA0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Explore destinations
                <FontAwesomeIcon icon={faArrowRight} />
              </Link>

              <Link
                to="/itinerary"
                className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/50 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Plan a trip
                <FontAwesomeIcon icon={faMapLocationDot} />
              </Link>
            </div>

            <div className="mt-8 flex items-center gap-3 text-xs leading-6 text-white/80 sm:text-sm">
              <FontAwesomeIcon icon={faLeaf} className="shrink-0 text-[#E2C899]" />
              Discover the beauty of the Land of a Thousand Hills.
            </div>
          </div>
        </section>

        {/* Trip overview */}
        <section>
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A17B3E] dark:text-[#D6B98C]">
              YOUR TRAVEL OVERVIEW
            </p>

            <h2 className="mt-2 text-2xl font-extrabold text-[#164B36] dark:text-[#F1E9DA] sm:text-3xl">
              Your trip at a glance
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <article
                key={stat.title}
                className="min-w-0 rounded-2xl border border-[#E9DFCE] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-[#34483D] dark:bg-[#26382E] sm:p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-semibold text-[#778078] dark:text-[#C3C9C1]">
                    {stat.title}
                  </span>

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F0E8D9] text-[#164B36] dark:bg-[#34483D] dark:text-[#D6B98C]">
                    <FontAwesomeIcon icon={stat.icon} />
                  </div>
                </div>

                <p className="mt-5 break-words text-2xl font-extrabold text-[#164B36] dark:text-[#F1E9DA] sm:text-3xl">
                  {stat.value}
                </p>

                <p className="mt-2 text-xs text-[#778078] dark:text-[#C3C9C1]">
                  {stat.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Budget overview */}
        <section className="rounded-2xl border border-[#E9DFCE] bg-[#EEE6D8] p-5 dark:border-[#34483D] dark:bg-[#202E26] sm:p-7">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2 text-[#A17B3E] dark:text-[#D6B98C]">
                <FontAwesomeIcon icon={faWallet} />
                <p className="text-xs font-bold uppercase tracking-widest">
                  Budget overview
                </p>
              </div>

              <h2 className="mt-3 text-xl font-extrabold text-[#164B36] dark:text-[#F1E9DA] sm:text-2xl">
                Manage your travel expenses
              </h2>

              <p className="mt-2 text-sm text-[#69756C] dark:text-[#C3C9C1]">
                Planned spending: {formatCurrency(budget.spent)} RWF
              </p>
            </div>

            <div className="sm:text-right">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#778078] dark:text-[#C3C9C1]">
                Remaining budget
              </p>

              <p className={`mt-2 break-words text-2xl font-extrabold sm:text-3xl ${
                budget.remaining < 0
                  ? "text-red-700 dark:text-red-400"
                  : "text-[#164B36] dark:text-[#D6B98C]"
              }`}>
                {formatCurrency(budget.remaining)} RWF
              </p>

              {budget.isOverBudget && (
                <p className="mt-2 text-xs font-semibold text-red-700 dark:text-red-400">
                  Your planned costs exceed your budget.
                </p>
              )}
            </div>
          </div>

          <div className="mt-6 h-3 overflow-hidden rounded-full bg-white/80 dark:bg-[#34483D]">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                budget.isOverBudget ? "bg-red-600" : "bg-[#176B45]"
              }`}
              style={{ width: `${budget.percentage}%` }}
            />
          </div>

          <div className="mt-3 flex justify-between gap-3 text-xs text-[#69756C] dark:text-[#C3C9C1]">
            <span>Budget used: {Math.round(budget.percentage)}%</span>
            <Link
              to="/budget"
              className="font-bold text-[#164B36] hover:underline dark:text-[#D6B98C]"
            >
              View budget
            </Link>
          </div>
        </section>

        {/* Quick actions */}
        <section>
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A17B3E] dark:text-[#D6B98C]">
              KEEP ORGANIZING
            </p>

            <h2 className="mt-2 text-2xl font-extrabold text-[#164B36] dark:text-[#F1E9DA] sm:text-3xl">
              What would you like to do?
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <Link
              to="/destinations"
              className="group flex min-w-0 items-center gap-4 rounded-2xl border border-[#E9DFCE] bg-white p-5 transition hover:-translate-y-1 hover:shadow-md dark:border-[#34483D] dark:bg-[#26382E] sm:p-6"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F0E8D9] text-[#164B36] dark:bg-[#34483D] dark:text-[#D6B98C]">
                <FontAwesomeIcon icon={faCompass} size="lg" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-bold text-[#164B36] dark:text-[#F1E9DA]">
                  Explore destinations
                </h3>
                <p className="mt-1 text-xs leading-5 text-[#778078] dark:text-[#C3C9C1]">
                  Find your next place to visit.
                </p>
              </div>
              <FontAwesomeIcon icon={faArrowRight} className="shrink-0 text-[#A17B3E] transition group-hover:translate-x-1 dark:text-[#D6B98C]" />
            </Link>

            <Link
              to="/itinerary"
              className="group flex min-w-0 items-center gap-4 rounded-2xl border border-[#E9DFCE] bg-white p-5 transition hover:-translate-y-1 hover:shadow-md dark:border-[#34483D] dark:bg-[#26382E] sm:p-6"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F0E8D9] text-[#164B36] dark:bg-[#34483D] dark:text-[#D6B98C]">
                <FontAwesomeIcon icon={faRoute} size="lg" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-bold text-[#164B36] dark:text-[#F1E9DA]">
                  Build itinerary
                </h3>
                <p className="mt-1 text-xs leading-5 text-[#778078] dark:text-[#C3C9C1]">
                  Organize your travel activities.
                </p>
              </div>
              <FontAwesomeIcon icon={faArrowRight} className="shrink-0 text-[#A17B3E] transition group-hover:translate-x-1 dark:text-[#D6B98C]" />
            </Link>

            <Link
              to="/budget"
              className="group flex min-w-0 items-center gap-4 rounded-2xl border border-[#E9DFCE] bg-white p-5 transition hover:-translate-y-1 hover:shadow-md dark:border-[#34483D] dark:bg-[#26382E] sm:p-6"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F0E8D9] text-[#164B36] dark:bg-[#34483D] dark:text-[#D6B98C]">
                <FontAwesomeIcon icon={faWallet} size="lg" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-bold text-[#164B36] dark:text-[#F1E9DA]">
                  Manage budget
                </h3>
                <p className="mt-1 text-xs leading-5 text-[#778078] dark:text-[#C3C9C1]">
                  Keep track of your travel costs.
                </p>
              </div>
              <FontAwesomeIcon icon={faArrowRight} className="shrink-0 text-[#A17B3E] transition group-hover:translate-x-1 dark:text-[#D6B98C]" />
            </Link>
          </div>
        </section>

        {/* Featured destinations */}
        <section>
          <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A17B3E] dark:text-[#D6B98C]">
                EXPLORE RWANDA
              </p>

              <h2 className="mt-2 text-2xl font-extrabold text-[#164B36] dark:text-[#F1E9DA] sm:text-3xl">
                Discover beautiful destinations
              </h2>
            </div>

            <Link
              to="/destinations"
              className="inline-flex w-fit items-center gap-2 text-sm font-bold text-[#A17B3E] hover:underline dark:text-[#D6B98C]"
            >
              View all destinations
              <FontAwesomeIcon icon={faArrowRight} />
            </Link>
          </div>

          {isLoading && (
            <div className="rounded-2xl border border-[#E9DFCE] bg-white p-8 text-center text-sm text-[#778078] dark:border-[#34483D] dark:bg-[#26382E] dark:text-[#C3C9C1]">
              Loading destinations...
            </div>
          )}

          {isError && (
            <div className="rounded-2xl border border-red-200 bg-white p-6 text-center text-sm text-red-700 dark:border-red-900 dark:bg-[#26382E] dark:text-red-300">
              We couldn't load destinations. Please visit the Destinations page to try again.
            </div>
          )}

          {!isLoading && !isError && featuredDestinations.length === 0 && (
            <div className="rounded-2xl border border-[#E9DFCE] bg-white p-8 text-center text-sm text-[#778078] dark:border-[#34483D] dark:bg-[#26382E] dark:text-[#C3C9C1]">
              No destinations are available right now.
            </div>
          )}

          {!isLoading && !isError && featuredDestinations.length > 0 && (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {featuredDestinations.map((destination, index) => (
                <Link
                  key={destination.id}
                  to="/destinations"
                  className="group min-w-0 overflow-hidden rounded-2xl border border-[#E9DFCE] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#164B36] dark:border-[#34483D] dark:bg-[#26382E] dark:focus-visible:outline-[#D6B98C]"
                >
                  <div className="relative h-52 overflow-hidden sm:h-56">
                    <img
                      src={destination.image}
                      alt={`${destination.name}, Rwanda`}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      loading="lazy"
                    />

                    <span className="absolute left-4 top-4 rounded-full bg-[#164B36]/90 px-3 py-1 text-xs font-bold text-white">
                      0{index + 1}
                    </span>
                  </div>

                  <div className="p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-xl font-bold text-[#164B36] dark:text-[#F1E9DA]">
                        {destination.name}
                      </h3>

                      <span className="rounded-full bg-[#F0E8D9] px-3 py-1 text-xs font-semibold text-[#765A31] dark:bg-[#34483D] dark:text-[#D6B98C]">
                        {destination.type}
                      </span>
                    </div>

                    <p className="mt-3 line-clamp-3 text-sm leading-6 text-[#778078] dark:text-[#C3C9C1]">
                      {destination.description}
                    </p>

                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#A17B3E] dark:text-[#D6B98C]">
                      Explore destination
                      <FontAwesomeIcon icon={faArrowRight} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* Final call to action */}
        <section className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#E9DFCE] bg-[#EEE6D8] p-6 dark:border-[#34483D] dark:bg-[#202E26] sm:p-10 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A17B3E] dark:text-[#D6B98C]">
              YOUR JOURNEY STARTS HERE
            </p>

            <h2 className="mt-3 text-2xl font-extrabold text-[#164B36] dark:text-[#F1E9DA] sm:text-3xl">
              Ready to explore Rwanda?
            </h2>

            <p className="mt-3 text-sm leading-7 text-[#69756C] dark:text-[#C3C9C1]">
              Start discovering destinations and build your own
              travel itinerary with Rwando.
            </p>
          </div>

          <Link
            to="/destinations"
            className="inline-flex w-full shrink-0 items-center justify-center gap-3 rounded-xl bg-[#164B36] px-6 py-3.5 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#176B45] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B36] dark:bg-[#176B45] dark:hover:bg-[#23875B] sm:w-auto"
          >
            Start exploring
            <FontAwesomeIcon icon={faArrowRight} />
          </Link>
        </section>
      </div>
    </main>
  );
}
