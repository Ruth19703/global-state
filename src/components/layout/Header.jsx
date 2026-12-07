
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faXmark,
  faCompass,
} from "@fortawesome/free-solid-svg-icons";

export default function Header({ sidebarOpen, onToggleSidebar }) {
  return (
    <header className="sticky top-0 z-50 flex h-16 items-center justify-between border-b border-[#E5DDCE] bg-[#FFFCF8] px-4 shadow-sm transition-colors duration-300 dark:border-[#34483D] dark:bg-[#202E26] sm:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label={
            sidebarOpen
              ? "Close navigation menu"
              : "Open navigation menu"
          }
          aria-expanded={sidebarOpen}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-[#176B45] transition-colors duration-300 hover:bg-[#E9DFCE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176B45] dark:text-[#D6B98C] dark:hover:bg-[#34483D] dark:focus-visible:outline-[#D6B98C]"
        >
          <FontAwesomeIcon
            icon={sidebarOpen ? faXmark : faBars}
            className="text-xl"
          />
        </button>

        <Link
          to="/"
          aria-label="Rwando home"
          className="flex items-center gap-2 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#176B45] dark:focus-visible:outline-[#D6B98C]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#176B45] text-white transition-colors duration-300 dark:bg-[#23875B]">
            <FontAwesomeIcon icon={faCompass} />
          </span>

          <span className="text-xl font-bold tracking-wide text-[#176B45] transition-colors duration-300 dark:text-[#D6B98C]">
            Rwando
          </span>
        </Link>
      </div>

      <span className="hidden text-sm font-medium text-[#7A817A] transition-colors duration-300 dark:text-[#C3C9C1] sm:block">
        Discover Rwanda. Plan Your Journey.
      </span>
    </header>
  );
}
