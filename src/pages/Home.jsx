
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faCompass,
  faMountainSun,
  faBinoculars,
  faRoute,
  faArrowRight,
  faMapLocationDot,
  faLeaf,
} from "@fortawesome/free-solid-svg-icons";

import heroImage from "../images/Rainfall.png";
import akageraImage from "../images/akagera.png";
import musanzeImage from "../images/Musanze.png";
import rubavuImage from "../images/rubavu.png";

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

const destinations = [
  {
    name: "Musanze",
    description: "Discover Rwanda's beautiful mountain scenery.",
    number: "01",
    image: musanzeImage,
  },
  {
    name: "Rubavu",
    description: "Enjoy relaxing moments around Lake Kivu.",
    number: "02",
    image: rubavuImage,
  },
  {
    name: "Akagera",
    description: "Experience nature and unforgettable wildlife.",
    number: "03",
    image: akageraImage,
  },
];

export default function Home() {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setZoomed(true);

    const interval = setInterval(() => {
      setZoomed((current) => !current);
    }, 9000);

    return () => clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen bg-[#F7F4ED] text-[#26382E] transition-colors duration-300 dark:bg-[#17211D] dark:text-[#F1E9DA]">
      <div className="mx-auto max-w-7xl space-y-16 px-4 py-6 sm:px-6 sm:py-10 lg:space-y-20 lg:px-8">

        {/* Hero section */}
        <section className="relative isolate flex min-h-[560px] items-center overflow-hidden rounded-3xl bg-[#164B36] shadow-lg transition-colors duration-300 dark:bg-[#202E26] dark:ring-1 dark:ring-[#465B4E] sm:min-h-[620px] lg:min-h-[650px]">
          <img
            src={heroImage}
            alt="Rainfall in Rwanda"
            className={`absolute inset-0 -z-20 h-full w-full object-cover object-center transition-transform duration-[9000ms] ease-in-out motion-reduce:transition-none ${
              zoomed ? "scale-[1.15]" : "scale-100"
            }`}
          />

          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#102D21]/95 via-[#102D21]/70 to-[#102D21]/25" />

          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#102D21]/50 via-transparent to-transparent" />

          <div className="relative z-10 max-w-3xl px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wider text-[#E8D4AD] backdrop-blur-sm">
              <FontAwesomeIcon icon={faCompass} />
              YOUR RWANDA TRAVEL COMPANION
            </span>

            <h1 className="mt-7 text-4xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-7xl">
              Discover Rwanda.
              <span className="mt-2 block text-[#E2C899]">
                Plan Your Journey.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-7 text-white/90 sm:text-base sm:leading-8">
              Explore amazing destinations, create your travel
              itinerary, and manage your budget in one place.
              Your next Rwanda adventure starts here.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/destinations"
                className="inline-flex items-center justify-center gap-3 rounded-xl bg-[#D6B98C] px-6 py-3.5 font-bold text-[#26382E] transition duration-200 hover:-translate-y-0.5 hover:bg-[#E6CAA0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Explore destinations
                <FontAwesomeIcon icon={faArrowRight} />
              </Link>

              <Link
                to="/itinerary"
                className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/50 bg-white/10 px-6 py-3.5 font-semibold text-white backdrop-blur-sm transition duration-200 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Plan a trip
                <FontAwesomeIcon icon={faMapLocationDot} />
              </Link>
            </div>

            <div className="mt-9 flex items-center gap-3 text-sm text-white/80">
              <FontAwesomeIcon
                icon={faLeaf}
                className="text-[#E2C899]"
              />
              Discover the beauty of the Land of a Thousand Hills.
            </div>

            <div className="mt-12 inline-block rounded-2xl border border-white/20 bg-[#102D21]/50 p-4 text-white shadow-lg backdrop-blur-md">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#E2C899]">
                Your next adventure
              </p>
              <p className="mt-1 text-lg font-bold">
                Experience Rwanda differently.
              </p>
            </div>
          </div>
        </section>

        {/* Highlights section */}
        <section>
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A17B3E] dark:text-[#D6B98C] sm:text-sm">
              WHY TRAVEL WITH RWANDO?
            </p>

            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#164B36] transition-colors duration-300 dark:text-[#F1E9DA] sm:text-3xl">
              Everything you need for your trip
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#778078] transition-colors duration-300 dark:text-[#C3C9C1] sm:text-base">
              Make planning your Rwanda adventure easier with
              tools designed to help you discover and organize
              your journey.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {highlights.map((item, index) => (
              <article
                key={item.title}
                className="group rounded-2xl border border-[#E9DFCE] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#D6B98C] hover:shadow-lg dark:border-[#34483D] dark:bg-[#26382E] dark:hover:border-[#D6B98C] sm:p-7"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F0E8D9] text-[#164B36] transition-colors duration-300 group-hover:bg-[#164B36] group-hover:text-white dark:bg-[#34483D] dark:text-[#D6B98C] dark:group-hover:bg-[#176B45] dark:group-hover:text-white">
                  <FontAwesomeIcon icon={item.icon} size="lg" />
                </div>

                <p className="mt-6 text-xs font-bold tracking-widest text-[#B18B52] dark:text-[#D6B98C]">
                  0{index + 1}
                </p>

                <h3 className="mt-2 text-lg font-bold text-[#164B36] transition-colors duration-300 dark:text-[#F1E9DA]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#778078] transition-colors duration-300 dark:text-[#C3C9C1]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Destinations preview */}
        <section>
          <div className="mb-8 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A17B3E] dark:text-[#D6B98C]">
              EXPLORE RWANDA
            </p>

            <h2 className="mt-3 text-2xl font-extrabold text-[#164B36] transition-colors duration-300 dark:text-[#F1E9DA] sm:text-3xl">
              Discover beautiful destinations
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {destinations.map((destination) => (
              <Link
                key={destination.name}
                to="/destinations"
                className="group overflow-hidden rounded-2xl border border-[#E9DFCE] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#164B36] dark:border-[#34483D] dark:bg-[#26382E] dark:focus-visible:outline-[#D6B98C]"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={destination.image}
                    alt={`${destination.name}, Rwanda`}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />

                  <span className="absolute left-4 top-4 rounded-full bg-[#164B36]/90 px-3 py-1 text-xs font-bold text-white">
                    {destination.number}
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="text-xl font-bold text-[#164B36] transition-colors duration-300 dark:text-[#F1E9DA]">
                    {destination.name}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[#778078] transition-colors duration-300 dark:text-[#C3C9C1]">
                    {destination.description}
                  </p>

                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#A17B3E] dark:text-[#D6B98C]">
                    Explore destination
                    <FontAwesomeIcon icon={faArrowRight} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Final call to action */}
        <section className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#E9DFCE] bg-[#EEE6D8] p-7 transition-colors duration-300 dark:border-[#34483D] dark:bg-[#202E26] sm:p-10 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A17B3E] dark:text-[#D6B98C]">
              YOUR JOURNEY STARTS HERE
            </p>

            <h2 className="mt-3 text-2xl font-extrabold text-[#164B36] transition-colors duration-300 dark:text-[#F1E9DA] sm:text-3xl">
              Ready to explore Rwanda?
            </h2>

            <p className="mt-3 text-sm leading-7 text-[#69756C] transition-colors duration-300 dark:text-[#C3C9C1]">
              Start discovering destinations and build your own
              travel itinerary with Rwando.
            </p>
          </div>

          <Link
            to="/destinations"
            className="inline-flex shrink-0 items-center justify-center gap-3 rounded-xl bg-[#164B36] px-6 py-3.5 font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#176B45] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B36] dark:bg-[#176B45] dark:hover:bg-[#23875B] dark:focus-visible:outline-[#D6B98C]"
          >
            Start exploring
            <FontAwesomeIcon icon={faArrowRight} />
          </Link>
        </section>
      </div>
    </main>
  );
}
