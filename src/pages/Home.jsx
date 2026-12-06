
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCompass,
  faMountainSun,
  faBinoculars,
  faRoute,
  faArrowRight,
  faMapLocationDot,
} from "@fortawesome/free-solid-svg-icons";

import heroImage from "../assets/hero.png";

const highlights = [
  {
    icon: faMountainSun,
    title: "Beautiful landscapes",
    description:
      "Discover Rwanda's green hills, mountains, lakes, and natural scenery.",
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
      "Build your itinerary, manage your budget, and prepare your trip.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F7F4ED]">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {/* Hero section */}
        <section className="relative isolate flex min-h-[430px] items-center overflow-hidden rounded-3xl bg-[#164B36] sm:min-h-[500px]">
          <img
            src={heroImage}
            alt="Rwanda's beautiful green landscape"
            className="absolute inset-0 -z-20 h-full w-full object-cover"
          />

          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#102D21]/95 via-[#164B36]/75 to-[#164B36]/20" />

          <div className="max-w-2xl px-6 py-12 sm:px-10 lg:px-14">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wider text-[#E8D4AD] sm:text-sm">
              <FontAwesomeIcon icon={faCompass} />
              YOUR RWANDA TRAVEL COMPANION
            </span>

            <h1 className="mt-6 text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
              Discover Rwanda.
              <span className="block text-[#E2C899]">
                Plan Your Journey.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
              Explore amazing destinations, create your travel
              itinerary, and manage your budget in one place.
              Your next Rwanda adventure starts here.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/destinations"
                className="inline-flex items-center justify-center gap-3 rounded-xl bg-[#D6B98C] px-6 py-3.5 font-bold text-[#26382E] transition hover:bg-[#E6CAA0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Explore destinations
                <FontAwesomeIcon icon={faArrowRight} />
              </Link>

              <Link
                to="/itinerary"
                className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/50 bg-white/10 px-6 py-3.5 font-semibold text-white transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Plan a trip
                <FontAwesomeIcon icon={faMapLocationDot} />
              </Link>
            </div>
          </div>
        </section>

        {/* Highlights */}
        <section className="py-12 sm:py-16">
          <div className="mb-8 text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#A17B3E]">
              WHY TRAVEL WITH RWANDO?
            </p>

            <h2 className="mt-2 text-2xl font-bold text-[#164B36] sm:text-3xl">
              Everything you need for your trip
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-[#778078]">
              Make planning your Rwanda adventure easier with
              tools designed to help you discover and organize
              your journey.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {highlights.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-[#E9DFCE] bg-white p-6 transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E9DFCE] text-[#164B36]">
                  <FontAwesomeIcon icon={item.icon} size="lg" />
                </div>

                <h3 className="mt-5 text-lg font-bold text-[#164B36]">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-[#778078]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Call to action */}
        <section className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-[#E9DFCE] bg-[#EEE6D8] p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="text-xl font-bold text-[#164B36] sm:text-2xl">
              Ready to explore Rwanda?
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#69756C]">
              Start discovering destinations and build your
              own travel itinerary.
            </p>
          </div>

          <Link
            to="/destinations"
            className="inline-flex shrink-0 items-center gap-3 rounded-xl bg-[#164B36] px-6 py-3 font-semibold text-white transition hover:bg-[#176B45] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B36]"
          >
            Start exploring
            <FontAwesomeIcon icon={faArrowRight} />
          </Link>
        </section>
      </div>
    </main>
  );
}
