
import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faXmark,
  faHouse,
  faCompass,
  faRoute,
  faWallet,
  faCreditCard,
  faSliders,
  faMapLocationDot,
} from "@fortawesome/free-solid-svg-icons";

const navigationItems = [
  { label: "Home", path: "/", icon: faHouse },
  { label: "Destinations", path: "/destinations", icon: faCompass },
  { label: "My Itinerary", path: "/itinerary", icon: faRoute },
  { label: "My Budget", path: "/budget", icon: faWallet },
  { label: "Checkout", path: "/checkout", icon: faCreditCard },
];

export default function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {isOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/40"
        />
      )}

      <aside
        aria-label="Main navigation"
        aria-hidden={!isOpen}
        className={`fixed bottom-0 left-0 top-[72px] z-50 flex w-[min(290px,85vw)] flex-col border-r border-[#E9DFCE] bg-[#FFFCF8] shadow-xl transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#E9DFCE] px-5 py-5">
          <div>
            <p className="text-xs font-bold tracking-widest text-[#A17B3E]">
              RWANDO MENU
            </p>
            <h2 className="mt-1 text-lg font-bold text-[#164B36]">
              Explore Rwanda
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[#526158] transition hover:bg-[#E9DFCE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B36]"
          >
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>

        <nav className="flex-1 space-y-2 overflow-y-auto p-4">
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-[#9A9F97]">
            Your journey
          </p>

          {navigationItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B36] ${
                  isActive
                    ? "bg-[#164B36] text-white shadow-sm"
                    : "text-[#526158] hover:bg-[#F1EBDD] hover:text-[#164B36]"
                }`
              }
            >
              <FontAwesomeIcon icon={item.icon} className="w-5" />
              {item.label}
            </NavLink>
          ))}

          <div className="my-5 border-t border-[#E9DFCE]" />

          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-[#9A9F97]">
            Settings
          </p>

          <NavLink
            to="/preferences"
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B36] ${
                isActive
                  ? "bg-[#164B36] text-white"
                  : "text-[#526158] hover:bg-[#F1EBDD] hover:text-[#164B36]"
              }`
            }
          >
            <FontAwesomeIcon icon={faSliders} className="w-5" />
            Preferences
          </NavLink>
        </nav>

        <div className="m-4 rounded-2xl bg-[#164B36] p-4 text-white">
          <FontAwesomeIcon
            icon={faMapLocationDot}
            className="text-[#D6B98C]"
            size="lg"
          />
          <p className="mt-3 font-bold">Your Rwanda adventure</p>
          <p className="mt-1 text-xs leading-5 text-white/70">
            Discover beautiful places and create unforgettable memories.
          </p>
        </div>
      </aside>
    </>
  );
}
