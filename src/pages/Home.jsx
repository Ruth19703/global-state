
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import akageraImage from "../images/akagera.png";
import musanzeImage from "../images/Musanze.png";
import rubavuImage from "../images/rubavu.png";
import {
  faCompass,
  faMountainSun,
  faBinoculars,
  faRoute,
  faArrowRight,
  faMapLocationDot,
  faLeaf,
} from "@fortawesome/free-solid-svg-icons";

import heroImage from "../assets/hero.png";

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
  return (
    <main className="min-h-screen bg-[#F7F4ED]">
      <div className="mx-auto max-w-7xl space-y-16 px-4 py-6 sm:px-6 sm:py-10 lg:space-y-20 lg:px-8">

        {/* Hero section */}
        <section className="grid overflow-hidden rounded-3xl bg-[#164B36] shadow-sm lg:min-h-[490px] lg:grid-cols-2">
          <div className="flex flex-col justify-center px-6 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-14">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wider text-[#E8D4AD]">
              <FontAwesomeIcon icon={faCompass} />
              YOUR RWANDA TRAVEL COMPANION
            </span>

            <h1 className="mt-7 text-4xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Discover Rwanda.
              <span className="mt-2 block text-[#E2C899]">
                Plan Your Journey.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-sm leading-7 text-white/80 sm:text-base">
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
                className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/40 bg-white/10 px-6 py-3.5 font-semibold text-white transition duration-200 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Plan a trip
                <FontAwesomeIcon icon={faMapLocationDot} />
              </Link>
            </div>

            <div className="mt-9 flex items-center gap-3 text-sm text-white/70">
              <FontAwesomeIcon
                icon={faLeaf}
                className="text-[#E2C899]"
              />
              Discover the beauty of the Land of a Thousand Hills.
            </div>
          </div>

          <div className="relative min-h-[280px] overflow-hidden sm:min-h-[360px] lg:min-h-full">
            <img
              src={heroImage}
              alt="Beautiful green landscape in Rwanda"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#102D21]/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#164B36]/20 lg:to-transparent" />

            <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/30 bg-[#102D21]/60 p-4 text-white shadow-lg backdrop-blur-sm sm:bottom-8 sm:left-8 sm:right-8">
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
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A17B3E] sm:text-sm">
              WHY TRAVEL WITH RWANDO?
            </p>

            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#164B36] sm:text-3xl">
              Everything you need for your trip
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#778078] sm:text-base">
              Make planning your Rwanda adventure easier with
              tools designed to help you discover and organize
              your journey.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {highlights.map((item, index) => (
              <article
                key={item.title}
                className="group rounded-2xl border border-[#E9DFCE] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#D6B98C] hover:shadow-lg sm:p-7"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F0E8D9] text-[#164B36] transition duration-300 group-hover:bg-[#164B36] group-hover:text-white">
                  <FontAwesomeIcon icon={item.icon} size="lg" />
                </div>

                <p className="mt-6 text-xs font-bold tracking-widest text-[#B18B52]">
                  0{index + 1}
                </p>

                <h3 className="mt-2 text-lg font-bold text-[#164B36]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#778078]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Destinations preview */}
        <section>
         <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
  {destinations.map((destination) => (
    <Link
      key={destination.name}
      to="/destinations"
      className="group overflow-hidden rounded-2xl border border-[#E9DFCE] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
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
        <h3 className="text-xl font-bold text-[#164B36]">
          {destination.name}
        </h3>

        <p className="mt-2 text-sm leading-6 text-[#778078]">
          {destination.description}
        </p>

        <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#A17B3E]">
          Explore destination
          <FontAwesomeIcon icon={faArrowRight} />
        </span>
      </div>
    </Link>
  ))}
</div>
        </section>

        {/* Final call to action */}
        <section className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#E9DFCE] bg-[#EEE6D8] p-7 sm:p-10 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A17B3E]">
              YOUR JOURNEY STARTS HERE
            </p>

            <h2 className="mt-3 text-2xl font-extrabold text-[#164B36] sm:text-3xl">
              Ready to explore Rwanda?
            </h2>

            <p className="mt-3 text-sm leading-7 text-[#69756C]">
              Start discovering destinations and build your own
              travel itinerary with Rwando.
            </p>
          </div>

          <Link
            to="/destinations"
            className="inline-flex shrink-0 items-center justify-center gap-3 rounded-xl bg-[#164B36] px-6 py-3.5 font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#176B45] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B36]"
          >
            Start exploring
            <FontAwesomeIcon icon={faArrowRight} />
          </Link>
        </section>
      </div>
    </main>
  );
}
