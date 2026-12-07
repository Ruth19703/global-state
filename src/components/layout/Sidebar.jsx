
import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHouse,
  faMapLocationDot,
  faRoute,
  faWallet,
  faCreditCard,
  faGear,
} from "@fortawesome/free-solid-svg-icons";

const navigation = [
  { name: "Home", path: "/", icon: faHouse, end: true },
  { name: "Destinations", path: "/destinations", icon: faMapLocationDot },
  { name: "My Itinerary", path: "/itinerary", icon: faRoute },
  { name: "Budget", path: "/budget", icon: faWallet },
  { name: "Checkout", path: "/checkout", icon: faCreditCard },
  { name: "Preferences", path: "/preferences", icon: faGear },
];

export default function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {isOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={onClose}
          className="fixed inset-x-0 bottom-0 top-16 z-30 bg-black/40 transition-opacity duration-300"
        />
      )}

      <aside
        aria-label="Main navigation"
        className={`fixed bottom-0 left-0 top-16 z-40 w-72 max-w-[85vw] overflow-y-auto border-r border-[#E5DDCE] bg-[#FFFCF8] p-5 shadow-xl transition-all duration-300 dark:border-[#34483D] dark:bg-[#202E26] ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9A886B] dark:text-[#D6B98C]">
            Main menu
          </p>
        </div>

        <nav className="space-y-2">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176B45] dark:focus-visible:outline-[#D6B98C] ${
                  isActive
                    ? "bg-[#176B45] text-white shadow-sm dark:bg-[#23875B] dark:text-white"
                    : "text-[#526057] hover:bg-[#E9DFCE] hover:text-[#176B45] dark:text-[#E1E6DF] dark:hover:bg-[#34483D] dark:hover:text-[#D6B98C]"
                }`
              }
            >
              <FontAwesomeIcon icon={item.icon} className="w-5" />
              <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>

        <div className="mt-10 rounded-xl bg-[#E9DFCE] p-4 transition-colors duration-300 dark:bg-[#34483D]">
          <p className="font-semibold text-[#176B45] dark:text-[#D6B98C]">
            Explore Rwanda
          </p>

          <p className="mt-2 text-sm leading-relaxed text-[#526057] dark:text-[#E1E6DF]">
            Discover beautiful destinations and plan your next adventure.
          </p>
        </div>
      </aside>
    </>
  );
}
